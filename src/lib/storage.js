import {
  getEnvVar,
  supabaseAdmin,
  supabaseServiceKey,
  supabaseUrl,
} from "./supabase-admin.js";

/**
 * Bucket that backs Base44's Media Library / Assets. Create it once in the
 * Supabase dashboard or let `ensureMediaBucket()` create it as a public bucket.
 */
export const MEDIA_BUCKET = getEnvVar("VITE_STORAGE_BUCKET", "media");

/**
 * Public base URL for stored objects. Defaults to the Supabase project URL, but
 * can point at a CDN or a gateway that proxies only public objects.
 */
const publicBaseUrl = getEnvVar("VITE_STORAGE_PUBLIC_URL", supabaseUrl).replace(
  /\/+$/,
  ""
);

const encodePath = (objectPath) =>
  objectPath.split("/").map(encodeURIComponent).join("/");

/**
 * Strip anything a filesystem or URL does not like, keeping the extension.
 * @param {string} name - Original file name
 * @returns {string} Safe file name
 */
export function safeFileName(name) {
  const base = String(name || "file").split(/[\\/]/).pop();
  const cleaned = base
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(-120);
  return cleaned || "file";
}

/**
 * Build a unique, date-partitioned object path: uploads/2026/11/<ts>-<name>
 * @param {string} name - Original file name
 * @returns {string} Storage object path
 */
export function buildStoragePath(name) {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  return `uploads/${year}/${month}/${Date.now()}-${safeFileName(name)}`;
}

/**
 * Public URL for an object in the media bucket.
 * @param {string} objectPath - Storage object path
 * @param {string} [bucket] - Bucket name
 * @returns {string} Public URL
 */
export function publicUrlFor(objectPath, bucket = MEDIA_BUCKET) {
  return `${publicBaseUrl}/storage/v1/object/public/${bucket}/${encodePath(
    objectPath
  )}`;
}

/**
 * Create the public media bucket if it does not exist yet.
 * @param {string} [bucket] - Bucket name
 */
export async function ensureMediaBucket(bucket = MEDIA_BUCKET) {
  try {
    const { error } = await supabaseAdmin.storage.getBucket(bucket);
    if (!error) return;
    if (!/not found|does not exist|404/i.test(error.message || "")) {
      throw error;
    }
  } catch (error) {
    // storage-js rejects with a 404 error object when the bucket is missing.
    if (!/not found|does not exist|404/i.test(error?.message || "")) throw error;
  }

  const { error: createError } = await supabaseAdmin.storage.createBucket(
    bucket,
    { public: true }
  );
  if (createError && !/already exists/i.test(createError.message || "")) {
    throw createError;
  }
}

/**
 * Stream an upload straight into Supabase Storage (no full-file buffering), so
 * large videos work and progress can be reported per chunk.
 *
 * @param {Object} options
 * @param {ReadableStream<Uint8Array>} options.body - Byte stream of the file
 * @param {string} options.contentType - MIME type stored with the object
 * @param {string} options.path - Storage object path
 * @param {string} [options.bucket] - Bucket name
 * @param {number|null} [options.total] - Expected byte size, for progress
 * @param {(p: {phase: string, bytes: number, total: number|null, percent: number|null}) => void} [options.onProgress]
 * @returns {Promise<{url: string, path: string, bucket: string, size: number}>}
 */
export async function uploadStream({
  body,
  contentType,
  path,
  bucket = MEDIA_BUCKET,
  total = null,
  onProgress,
}) {
  if (!body) throw new Error("uploadStream requires a readable body");

  await ensureMediaBucket(bucket);

  let sent = 0;
  const counted = body.pipeThrough(
    new TransformStream({
      transform(chunk, controller) {
        sent += chunk.byteLength;
        onProgress?.({
          phase: "uploading",
          bytes: sent,
          total,
          percent: total ? Math.min(100, Math.round((sent / total) * 100)) : null,
        });
        controller.enqueue(chunk);
      },
    })
  );

  const response = await fetch(
    `${supabaseUrl}/storage/v1/object/${bucket}/${encodePath(path)}`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${supabaseServiceKey}`,
        apikey: supabaseServiceKey,
        "content-type": contentType || "application/octet-stream",
        "cache-control": "public, max-age=31536000",
        "x-upsert": "false",
      },
      body: counted,
      duplex: "half",
    }
  );

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Storage upload failed (HTTP ${response.status})${
        detail ? `: ${detail.slice(0, 300)}` : ""
      }`
    );
  }

  return {
    url: publicUrlFor(path, bucket),
    path,
    bucket,
    size: sent,
  };
}

/**
 * Implementation behind `base44.integrations.Core.UploadFile`: stores a browser
 * File/Blob in the media bucket and returns its public URL.
 *
 * @param {File|Blob & {name?: string}} file - File to store
 * @param {Object} [options]
 * @param {string} [options.bucket] - Bucket name
 * @param {(p: Object) => void} [options.onProgress] - Upload progress callback
 * @returns {Promise<{file_url: string}>}
 */
export async function uploadFileToStorage(
  file,
  { bucket = MEDIA_BUCKET, onProgress } = {}
) {
  if (!file || typeof file.stream !== "function") {
    throw new Error("UploadFile requires a File or Blob with a stream() method");
  }

  const objectPath = buildStoragePath(file.name || "upload");
  const { url } = await uploadStream({
    body: file.stream(),
    contentType: file.type || "application/octet-stream",
    path: objectPath,
    bucket,
    total: typeof file.size === "number" ? file.size : null,
    onProgress,
  });

  return { file_url: url };
}
