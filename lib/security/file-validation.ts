import { fileTypeFromBuffer } from "file-type";

export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5MB

const OLE2_CFBF_SIGNATURE = [
  0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1,
] as const;

const ALLOWED_EXTENSION_TO_MIME: Record<string, readonly string[]> = {
  ".pdf": ["application/pdf"],
  ".doc": ["application/msword", "application/x-cfb"],
  ".docx": [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

const CANONICAL_MIME_BY_EXT: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx":
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export type ResumeValidationResult =
  | { success: true; mimeType: string; extension: ".pdf" | ".doc" | ".docx" }
  | { success: false; error: string };

function getLowercaseExtension(filename: string): string {
  const dotIndex = filename.lastIndexOf(".");
  if (dotIndex === -1) return "";
  return filename.slice(dotIndex).toLowerCase();
}

function hasOle2Signature(buffer: Buffer): boolean {
  if (buffer.length < OLE2_CFBF_SIGNATURE.length) return false;
  return OLE2_CFBF_SIGNATURE.every((byte, idx) => buffer[idx] === byte);
}

export async function validateResumeFile(
  buffer: Buffer,
  filename: string,
): Promise<ResumeValidationResult> {
  // 1. Validate size
  if (buffer.length === 0) {
    return { success: false, error: "File is empty." };
  }
  if (buffer.length > MAX_RESUME_BYTES) {
    return { success: false, error: "Resume must be 5MB or smaller." };
  }

  // 2. Validate extension allowlist
  const ext = getLowercaseExtension(filename.trim());
  const allowedMimes = ALLOWED_EXTENSION_TO_MIME[ext];
  if (!allowedMimes) {
    return {
      success: false,
      error: "File must have a .pdf, .doc, or .docx extension.",
    };
  }

  // 3. Validate actual file signature (never trust client-supplied MIME type)
  const detected = await fileTypeFromBuffer(buffer);

  if (ext === ".doc") {
    const validDoc =
      hasOle2Signature(buffer) ||
      (detected !== undefined && allowedMimes.includes(detected.mime));
    if (!validDoc) {
      return {
        success: false,
        error: "File does not appear to be a valid DOC document.",
      };
    }
    return {
      success: true,
      mimeType: CANONICAL_MIME_BY_EXT[".doc"],
      extension: ".doc",
    };
  }

  if (!detected || !allowedMimes.includes(detected.mime)) {
    return {
      success: false,
      error: "File contents do not match the selected PDF or DOCX format.",
    };
  }

  return {
    success: true,
    mimeType: CANONICAL_MIME_BY_EXT[ext],
    extension: ext as ".pdf" | ".docx",
  };
}
