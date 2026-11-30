/**
 * CAFE LEBAS — media library backend
 *
 * Downloads a remote file (video/image/…) on the server, stores it in the local
 * media library and serves it back from a stable public URL.
 *
 * Nothing here runs in the browser: the file is streamed from the source URL
 * straight to disk, so quality is preserved byte-for-byte and large files never
 * have to fit in memory or in a browser tab.
 *
 * Endpoints (all served by `createMediaHandler`)
 *   POST   /api/media/import          { url, filename? } -> { job }
 *   GET    /api/media/jobs/:id        -> { job }  (poll for progress)
 *   GET    /api/media/assets          -> { assets, limits }
 *   DELETE /api/media/assets/:id      -> { ok: true }
 *   GET    /api/media/limits          -> { limits }
 *   GET    /media/<file>              -> the stored file (Range requests supported)
 */

import { createReadStream, createWriteStream } from 'node:fs'
import { once } from 'node:events'
import { randomUUID, createHash } from 'node:crypto'
import path from 'node:path'
import { mkdir, stat, rename, readFile, writeFile, unlink, readdir } from 'node:fs/promises'
import { Readable } from 'node:stream'

const DEFAULT_MAX_BYTES = 1024 * 1024 * 1024 // 1 GB per file
const MAX_CONCURRENT_JOBS = 2
const JOB_TTL_MS = 30 * 60 * 1000

const MIME = {
  '.mp4': 'video/mp4',
  '.m4v': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.ogv': 'video/ogg',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
}

export class MediaError extends Error {
  constructor(message, status = 400) {
    super(message)
    this.status = status
  }
}

const contentLengthOf = (headers) => {
  const value = Number(headers.get('content-length'))
  return Number.isFinite(value) && value > 0 ? value : 0
}

const guessExtension = (name, contentType) => {
  const ext = path.extname(name || '').toLowerCase()
  if (MIME[ext]) return ext
  if (contentType?.includes('mp4')) return '.mp4'
  if (contentType?.includes('webm')) return '.webm'
  if (contentType?.includes('quicktime')) return '.mov'
  if (contentType?.startsWith('image/jpeg')) return '.jpg'
  if (contentType?.startsWith('image/png')) return '.png'
  return ext && ext.length <= 6 ? ext : ''
}

const safeBaseName = (name) => {
  const base = path
    .basename(name || '')
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return base || 'asset'
}

export function createMediaStore(options = {}) {
  const mediaDir = path.resolve(options.dir || process.env.MEDIA_DIR || 'media')
  const maxBytes = Number(options.maxBytes || process.env.MEDIA_MAX_BYTES || DEFAULT_MAX_BYTES)
  const jobs = new Map()
  const manifestPath = path.join(mediaDir, 'manifest.json')
  let manifestCache = null

  const ensureDir = async () => {
    await mkdir(mediaDir, { recursive: true })
  }

  const readManifest = async () => {
    if (manifestCache) return manifestCache
    try {
      const raw = await readFile(manifestPath, 'utf8')
      const parsed = JSON.parse(raw)
      manifestCache = Array.isArray(parsed) ? parsed : []
    } catch {
      manifestCache = []
    }
    return manifestCache
  }

  const writeManifest = async (assets) => {
    manifestCache = assets
    await ensureDir()
    await writeFile(manifestPath, JSON.stringify(assets, null, 2))
  }

  const limits = () => ({
    maxBytes,
    mediaDir,
    maxConcurrentJobs: MAX_CONCURRENT_JOBS,
  })

  const publicJob = (job) => ({
    id: job.id,
    status: job.status,
    phase: job.phase,
    sourceUrl: job.sourceUrl,
    filename: job.filename,
    download: { ...job.download },
    save: { ...job.save },
    size: job.size || 0,
    contentType: job.contentType || null,
    publicUrl: job.publicUrl || null,
    error: job.error || null,
    createdAt: job.createdAt,
    finishedAt: job.finishedAt || null,
  })

  const activeJobs = () => [...jobs.values()].filter((j) => j.status === 'downloading' || j.status === 'saving').length

  const touch = () => {
    const now = Date.now()
    for (const [id, job] of jobs) {
      if (job.finishedAt && now - job.finishedAt > JOB_TTL_MS) jobs.delete(id)
    }
  }

  const download = async (job) => {
    const controller = new AbortController()
    job.controller = controller

    const response = await fetch(job.sourceUrl, {
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'user-agent': 'CoffeeLebas-MediaLibrary/1.0', accept: '*/*' },
    })

    if (!response.ok || !response.body) {
      throw new MediaError(`مبدأ فایل با کد ${response.status} پاسخ داد`, 502)
    }

    const declared = contentLengthOf(response.headers)
    if (declared && declared > maxBytes) {
      throw new MediaError(
        `حجم فایل (${Math.round(declared / 1048576)} مگابایت) از سقف مجاز (${Math.round(maxBytes / 1048576)} مگابایت) بیشتر است`,
        413,
      )
    }

    const contentType = response.headers.get('content-type') || ''
    job.contentType = contentType.startsWith('application/octet-stream') ? null : contentType
    job.download.totalBytes = declared
    job.phase = 'download'

    const tmpPath = path.join(mediaDir, `.${job.id}.part`)
    const out = createWriteStream(tmpPath)
    const startedAt = Date.now()
    let received = 0

    try {
      for await (const chunk of Readable.fromWeb(response.body)) {
        received += chunk.length
        if (received > maxBytes) {
          throw new MediaError(`حجم فایل از سقف مجاز ${Math.round(maxBytes / 1048576)} مگابایت بیشتر است`, 413)
        }
        if (!out.write(chunk)) await once(out, 'drain')
        job.download.receivedBytes = received
        job.download.percent = declared ? Math.min(100, (received / declared) * 100) : null
        const seconds = (Date.now() - startedAt) / 1000
        job.download.bytesPerSecond = seconds > 0.4 ? received / seconds : 0
      }
      await new Promise((resolve, reject) => out.end((error) => (error ? reject(error) : resolve())))
    } catch (error) {
      out.destroy()
      await unlink(tmpPath).catch(() => {})
      throw error
    }

    if (received === 0) {
      await unlink(tmpPath).catch(() => {})
      throw new MediaError('مبدأ فایل خالی برگرداند', 502)
    }

    job.download.percent = 100
    job.tmpPath = tmpPath
    job.size = received
    return { tmpPath, size: received }
  }

  const save = async (job) => {
    job.phase = 'save'
    const extension = guessExtension(job.sourceName, job.contentType)
    const hash = createHash('sha1').update(job.sourceUrl).digest('hex').slice(0, 8)
    const storedName = `${safeBaseName(job.sourceName)}-${hash}${extension}`
    const target = path.join(mediaDir, storedName)

    job.save.totalBytes = job.size
    job.filename = storedName

    try {
      await rename(job.tmpPath, target)
      job.save.receivedBytes = job.size
      job.save.percent = 100
    } catch (error) {
      if (error.code !== 'EXDEV') throw error
      // Different device: stream-copy so the second phase reports real progress.
      const source = createReadStream(job.tmpPath)
      const destination = createWriteStream(target)
      let copied = 0
      for await (const chunk of source) {
        if (!destination.write(chunk)) await once(destination, 'drain')
        copied += chunk.length
        job.save.receivedBytes = copied
        job.save.percent = job.size ? (copied / job.size) * 100 : null
      }
      await new Promise((resolve, reject) => destination.end((err) => (err ? reject(err) : resolve())))
      await unlink(job.tmpPath).catch(() => {})
    }

    const stored = await stat(target)
    const assets = await readManifest()
    const asset = {
      id: hash,
      filename: storedName,
      size: stored.size,
      contentType: MIME[path.extname(storedName).toLowerCase()] || job.contentType || 'application/octet-stream',
      sourceUrl: job.sourceUrl,
      createdAt: new Date().toISOString(),
      publicPath: `/media/${storedName}`,
    }
    await writeManifest([asset, ...assets.filter((item) => item.filename !== storedName)])
    return asset
  }

  const runJob = async (job) => {
    try {
      job.status = 'downloading'
      await download(job)
      job.status = 'saving'
      const asset = await save(job)
      job.status = 'done'
      job.phase = 'done'
      job.contentType = asset.contentType
      job.publicUrl = asset.publicPath
      job.finishedAt = Date.now()
    } catch (error) {
      job.status = 'error'
      job.phase = 'error'
      job.error = error instanceof MediaError ? error.message : error?.message || 'خطای نامشخص در دریافت فایل'
      job.finishedAt = Date.now()
      if (job.tmpPath) await unlink(job.tmpPath).catch(() => {})
    }
  }

  const startImport = async ({ url, filename }) => {
    touch()
    if (typeof url !== 'string' || !/^https?:\/\//i.test(url.trim())) {
      throw new MediaError('آدرس باید یک URL معتبر با http یا https باشد', 400)
    }
    if (activeJobs() >= MAX_CONCURRENT_JOBS) {
      throw new MediaError('چند فایل دیگر در حال دریافت هستند؛ کمی بعد دوباره تلاش کنید', 429)
    }

    const sourceUrl = url.trim()
    const parsed = new URL(sourceUrl)
    const sourceName = filename || decodeURIComponent(parsed.pathname.split('/').pop() || 'asset')

    const job = {
      id: randomUUID(),
      status: 'queued',
      phase: 'queued',
      sourceUrl,
      sourceName,
      filename: null,
      contentType: null,
      size: 0,
      publicUrl: null,
      error: null,
      createdAt: Date.now(),
      finishedAt: null,
      download: { receivedBytes: 0, totalBytes: 0, percent: null, bytesPerSecond: 0 },
      save: { receivedBytes: 0, totalBytes: 0, percent: null },
    }

    jobs.set(job.id, job)
    runJob(job)
    return job
  }

  const serveAsset = async (req, res, rawName) => {
    const name = path.basename(decodeURIComponent(rawName || ''))
    if (!name || name.startsWith('.')) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    const filePath = path.join(mediaDir, name)
    let info
    try {
      info = await stat(filePath)
      if (!info.isFile()) throw new Error('not a file')
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }

    const type = MIME[path.extname(name).toLowerCase()] || 'application/octet-stream'
    const range = req.headers.range && /^bytes=\d*-\d*$/.test(req.headers.range.trim())
      ? req.headers.range.trim()
      : null

    if (!range) {
      res.writeHead(200, {
        'content-type': type,
        'content-length': info.size,
        'accept-ranges': 'bytes',
        'cache-control': 'public, max-age=31536000, immutable',
      })
      if (req.method === 'HEAD') return res.end()
      createReadStream(filePath).pipe(res)
      return
    }

    const [startRaw, endRaw] = range.replace('bytes=', '').split('-')
    let start = startRaw === '' ? null : Number(startRaw)
    let end = endRaw === '' ? null : Number(endRaw)
    if (start === null && end === null) {
      res.writeHead(416, { 'content-range': `bytes */${info.size}` })
      return res.end()
    }
    if (start === null) {
      start = Math.max(0, info.size - end)
      end = info.size - 1
    } else if (end === null || end >= info.size) {
      end = info.size - 1
    }
    if (start > end || start >= info.size) {
      res.writeHead(416, { 'content-range': `bytes */${info.size}` })
      return res.end()
    }

    res.writeHead(206, {
      'content-type': type,
      'content-length': end - start + 1,
      'content-range': `bytes ${start}-${end}/${info.size}`,
      'accept-ranges': 'bytes',
      'cache-control': 'public, max-age=31536000, immutable',
    })
    createReadStream(filePath, { start, end }).pipe(res)
  }

  const sendJson = (res, status, payload) => {
    const body = JSON.stringify(payload)
    res.writeHead(status, {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'content-length': Buffer.byteLength(body),
    })
    res.end(body)
  }

  const readJsonBody = async (req) => {
    const chunks = []
    let size = 0
    for await (const chunk of req) {
      size += chunk.length
      if (size > 64 * 1024) throw new MediaError('بدنه‌ی درخواست بیش از حد بزرگ است', 413)
      chunks.push(chunk)
    }
    if (!chunks.length) return {}
    try {
      return JSON.parse(Buffer.concat(chunks).toString('utf8'))
    } catch {
      throw new MediaError('بدنه‌ی درخواست JSON معتبر نیست', 400)
    }
  }

  const handler = async (req, res, next) => {
    const url = new URL(req.url || '/', 'http://localhost')
    const { pathname } = url

    if (pathname.startsWith('/media/')) {
      return serveAsset(req, res, pathname.slice('/media/'.length))
    }
    if (!pathname.startsWith('/api/media')) {
      return typeof next === 'function' ? next() : sendJson(res, 404, { error: 'not found' })
    }

    try {
      if (pathname === '/api/media/limits' && req.method === 'GET') {
        return sendJson(res, 200, { limits: limits() })
      }

      if (pathname === '/api/media/assets' && req.method === 'GET') {
        const assets = await readManifest()
        return sendJson(res, 200, { assets, limits: limits() })
      }

      if (pathname.startsWith('/api/media/assets/') && req.method === 'DELETE') {
        const id = decodeURIComponent(pathname.slice('/api/media/assets/'.length))
        const assets = await readManifest()
        const asset = assets.find((item) => item.id === id || item.filename === id)
        if (!asset) return sendJson(res, 404, { error: 'فایل پیدا نشد' })
        await unlink(path.join(mediaDir, path.basename(asset.filename))).catch(() => {})
        await writeManifest(assets.filter((item) => item.filename !== asset.filename))
        return sendJson(res, 200, { ok: true })
      }

      if (pathname === '/api/media/import' && req.method === 'POST') {
        const body = await readJsonBody(req)
        const job = await startImport({ url: body.url, filename: body.filename })
        return sendJson(res, 202, { job: publicJob(job) })
      }

      if (pathname.startsWith('/api/media/jobs/') && req.method === 'GET') {
        const id = pathname.slice('/api/media/jobs/'.length)
        const job = jobs.get(id)
        if (!job) return sendJson(res, 404, { error: 'کار دریافت پیدا نشد' })
        return sendJson(res, 200, { job: publicJob(job) })
      }

      return sendJson(res, 404, { error: 'not found' })
    } catch (error) {
      const status = error instanceof MediaError ? error.status : 500
      return sendJson(res, status, { error: error?.message || 'خطای سرور' })
    }
  }

  return {
    handler,
    limits,
    mediaDir,
    ensureDir,
    listAssets: async () => {
      await ensureDir()
      return readManifest()
    },
  }
}

export function createMediaHandler(options) {
  return createMediaStore(options).handler
}

export { readdir }
