import { createReadStream, createWriteStream } from "node:fs";
import { mkdtemp, open, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import {
  MEDIA_BUCKET,
  buildStoragePath,
  publicUrlFor,
  safeFileName,
  uploadStream,
} from "../lib/storage.js";

/**
 * Supabase Storage's default per-file limit is 50 MB (raised per project on
 * paid plans). Raise MAX_REMOTE_IMPORT_BYTES together with the project's
 * storage file size limit, otherwise the upload is rejected by Storage.
 */
export const DEFAULT_MAX_BYTES = Number(
  process.env.MAX_REMOTE_IMPORT_BYTES || 50 * 1024 * 1024
);

const formatBytes = (bytes) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(
    units.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024))
  );
  return `${(bytes / 1024 ** exponent).toFixed(exponent === 0 ? 0 : 1)} ${
    units[exponent]
  }`;
};

const fileNameFromUrl = (url) => {
  const last = url.pathname.split("/").filter(Boolean).pop() || "video.mp4";
  return safeFileName(decodeURIComponent(last));
};

/**
 * Byte-for-byte copy check: an MP4/ISO-BMFF file starts with a box whose type
 * is `ftyp` at offset 4.
 */
const assertMp4 = async (filePath) => {
  const handle = await open(filePath, "r");
  try {
    const header = Buffer.alloc(12);
    const { bytesRead } = await handle.read(header, 0, 12, 0);
    if (bytesRead < 12 || header.subarray(4, 8).toString("latin1") !== "ftyp") {
      throw new Error(
        "Downloaded file is not an MP4 (missing ISO-BMFF `ftyp` box); refusing to store it as video."
      );
    }
  } finally {
    await handle.close();
  }
};

/**
 * Download a remote video server-side and store it in the media bucket.
 *
 * The file is streamed to a temp file and then streamed into Supabase Storage,
 * so large videos never sit in memory and the bytes are copied unchanged
 * (no transcoding, original quality preserved).
 *
 * @param {Object} options
 * @param {string} options.videoUrl - Direct (signed or public) MP4 URL
 * @param {string} [options.fileName] - Override the stored file name
 * @param {string} [options.bucket] - Target bucket (defaults to the media bucket)
 * @param {number} [options.maxBytes] - Size limit in bytes
 * @param {(p: {phase: string, bytes: number, total: number|null, percent: number|null}) => void} [options.onProgress]
 * @param {AbortSignal} [options.signal] - Cancel the download/upload
 * @returns {Promise<{file_url: string, bucket: string, path: string, file_name: string, size: number, content_type: string, source_url: string}>}
 */
export async function importRemoteVideo({
  videoUrl,
  fileName,
  bucket = MEDIA_BUCKET,
  maxBytes = DEFAULT_MAX_BYTES,
  onProgress,
  signal,
} = {}) {
  if (!videoUrl) throw new Error("videoUrl is required");

  let url;
  try {
    url = new URL(videoUrl);
  } catch {
    throw new Error("videoUrl must be an absolute http(s) URL");
  }
  if (!/^https?:$/.test(url.protocol)) {
    throw new Error(`Unsupported URL protocol: ${url.protocol}`);
  }

  // Server-side fetch: the browser is never involved in the download.
  const response = await fetch(url, {
    redirect: "follow",
    signal,
    headers: { accept: "video/mp4,video/*,application/octet-stream,*/*" },
  });

  if (!response.ok) {
    throw new Error(
      `Remote download failed (HTTP ${response.status} ${
        response.statusText || ""
      }`.trim() +
        `). Signed URLs expire — generate a fresh one and retry.`
    );
  }
  if (!response.body) throw new Error("Remote response had no body");

  const contentType = (response.headers.get("content-type") || "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  if (
    contentType &&
    !contentType.startsWith("video/") &&
    !/octet-stream/.test(contentType)
  ) {
    throw new Error(
      `Remote URL returned ${contentType}, not an MP4 video. Check that the URL points at the video file itself.`
    );
  }

  const declaredLength = Number(response.headers.get("content-length") || 0);
  if (declaredLength && declaredLength > maxBytes) {
    throw new Error(
      `Remote file is ${formatBytes(
        declaredLength
      )}, above the ${formatBytes(maxBytes)} import limit.`
    );
  }

  const storedName = fileName ? safeFileName(fileName) : fileNameFromUrl(url);
  const tmpDir = await mkdtemp(path.join(os.tmpdir(), "b44-import-"));
  const tmpFile = path.join(tmpDir, storedName);
  const total = declaredLength || null;
  let downloaded = 0;

  try {
    await pipeline(
      Readable.fromWeb(response.body),
      new Transform({
        transform(chunk, _encoding, callback) {
          downloaded += chunk.length;
          if (downloaded > maxBytes) {
            callback(
              new Error(
                `Remote file exceeded the ${formatBytes(
                  maxBytes
                )} import limit during download.`
              )
            );
            return;
          }
          onProgress?.({
            phase: "downloading",
            bytes: downloaded,
            total,
            percent: total ? Math.min(100, Math.round((downloaded / total) * 100)) : null,
          });
          callback(null, chunk);
        },
      }),
      createWriteStream(tmpFile)
    );

    if (downloaded === 0) throw new Error("Remote file was empty");
    await assertMp4(tmpFile);

    // Signed R2/S3 links often report application/octet-stream; the file is a
    // verified MP4, so store it with a video type browsers can play directly.
    const storedContentType = contentType.startsWith("video/")
      ? contentType
      : "video/mp4";

    const objectPath = buildStoragePath(storedName);
    await uploadStream({
      body: Readable.toWeb(createReadStream(tmpFile)),
      contentType: storedContentType,
      path: objectPath,
      bucket,
      total: downloaded,
      onProgress,
    });

    onProgress?.({
      phase: "done",
      bytes: downloaded,
      total: downloaded,
      percent: 100,
    });

    return {
      file_url: publicUrlFor(objectPath, bucket),
      bucket,
      path: objectPath,
      file_name: storedName,
      size: downloaded,
      content_type: storedContentType,
      source_url: `${url.origin}${url.pathname}`,
    };
  } finally {
    await rm(tmpDir, { recursive: true, force: true });
  }
}

export default importRemoteVideo;
