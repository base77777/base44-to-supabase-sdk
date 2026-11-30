import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const uploadStream = vi.fn(async ({ path, onProgress, total }) => {
  onProgress?.({ phase: 'uploading', bytes: total, total, percent: 100 })
  return { url: `https://storage.example/media/${path}`, path, size: total }
})

vi.mock('../storage.js', () => ({
  MEDIA_BUCKET: 'media',
  safeFileName: (name) => String(name).replace(/[^A-Za-z0-9._-]+/g, '-'),
  buildStoragePath: (name) => `uploads/2026/11/123-${name}`,
  publicUrlFor: (objectPath, bucket = 'media') =>
    `https://storage.example/media/${bucket}/${objectPath}`,
  uploadStream: (...args) => uploadStream(...args),
}))

import { importRemoteVideo, DEFAULT_MAX_BYTES } from '../../functions/importRemoteVideo.js'

const mp4Bytes = () => {
  const header = Buffer.alloc(12)
  header.writeUInt32BE(24, 0)
  header.write('ftypisom', 4, 'latin1')
  return Buffer.concat([header, Buffer.alloc(2048, 7)])
}

const okResponse = (bytes, headers = {}) =>
  new Response(bytes, {
    status: 200,
    headers: { 'content-type': 'application/octet-stream', ...headers },
  })

describe('importRemoteVideo', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('downloads the remote MP4 and stores it unchanged', async () => {
    const bytes = mp4Bytes()
    fetch.mockResolvedValue(okResponse(bytes))

    const progress = []
    const result = await importRemoteVideo({
      videoUrl: 'https://r2.example.com/path/clip.mp4?X-Amz-Signature=abc',
      onProgress: (p) => progress.push(p),
    })

    // Server-side fetch of the exact URL, no browser involvement
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(String(fetch.mock.calls[0][0])).toContain('X-Amz-Signature=abc')

    // Stored byte-for-byte: same size, same content type, original name
    const uploadArgs = uploadStream.mock.calls[0][0]
    // Signed R2/S3 links say octet-stream; a verified MP4 is stored as video/mp4
    expect(uploadArgs.contentType).toBe('video/mp4')
    expect(uploadArgs.total).toBe(bytes.length)
    expect(uploadArgs.path).toBe('uploads/2026/11/123-clip.mp4')

    expect(result).toMatchObject({
      bucket: 'media',
      path: 'uploads/2026/11/123-clip.mp4',
      file_name: 'clip.mp4',
      size: bytes.length,
      content_type: 'video/mp4',
    })
    expect(result.file_url).toBe(
      'https://storage.example/media/media/uploads/2026/11/123-clip.mp4'
    )
    // The signed query string never leaves the function in its result
    expect(result.source_url).toBe('https://r2.example.com/path/clip.mp4')

    const phases = progress.map((p) => p.phase)
    expect(phases).toContain('downloading')
    expect(phases).toContain('uploading')
    expect(phases[phases.length - 1]).toBe('done')
    const lastDownload = progress.filter((p) => p.phase === 'downloading').pop()
    expect(lastDownload.bytes).toBe(bytes.length)
  })

  it('rejects a non-MP4 payload instead of storing it', async () => {
    fetch.mockResolvedValue(
      okResponse(Buffer.from('<html>not a video</html>'), {
        'content-type': 'video/mp4',
      })
    )

    await expect(
      importRemoteVideo({ videoUrl: 'https://r2.example.com/clip.mp4' })
    ).rejects.toThrow(/not an MP4/)
    expect(uploadStream).not.toHaveBeenCalled()
  })

  it('refuses a remote file above the size limit before downloading', async () => {
    fetch.mockResolvedValue(
      okResponse(Buffer.alloc(0), { 'content-length': String(80 * 1024 * 1024) })
    )

    await expect(
      importRemoteVideo({ videoUrl: 'https://r2.example.com/big.mp4' })
    ).rejects.toThrow(/import limit/)
    expect(uploadStream).not.toHaveBeenCalled()
  })

  it('stops the download when the streamed size passes the limit', async () => {
    fetch.mockResolvedValue(okResponse(mp4Bytes()))

    await expect(
      importRemoteVideo({
        videoUrl: 'https://r2.example.com/clip.mp4',
        maxBytes: 1024,
      })
    ).rejects.toThrow(/import limit/)
  })

  it('explains an expired or rejected signed URL', async () => {
    fetch.mockResolvedValue(new Response('Forbidden', { status: 403 }))

    await expect(
      importRemoteVideo({ videoUrl: 'https://r2.example.com/clip.mp4' })
    ).rejects.toThrow(/expire/)
  })

  it('rejects non-http URLs and HTML responses', async () => {
    await expect(
      importRemoteVideo({ videoUrl: 'file:///etc/passwd' })
    ).rejects.toThrow(/protocol/)

    fetch.mockResolvedValue(
      okResponse(Buffer.from('nope'), { 'content-type': 'text/html' })
    )
    await expect(
      importRemoteVideo({ videoUrl: 'https://r2.example.com/clip.mp4' })
    ).rejects.toThrow(/not an MP4 video/)
  })

  it('defaults to a 50 MB limit, matching Supabase Storage', () => {
    expect(DEFAULT_MAX_BYTES).toBe(50 * 1024 * 1024)
  })
})
