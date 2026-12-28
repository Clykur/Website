import { createServerSupabaseClient } from "@/lib/supabase/server";

function getResumesBucket(): string {
  return process.env.RESUMES_BUCKET?.trim() || "Resumes";
}

export async function uploadResume(
  buffer: Buffer,
  extension: ".pdf" | ".doc" | ".docx",
  contentType: string,
  roleSlug: string,
  applicationId: string,
): Promise<{ path?: string; error?: string }> {
  try {
    const supabase = createServerSupabaseClient();
    const safeRoleSegment = roleSlug.replace(/[^a-zA-Z0-9_-]/g, "_");
    const resumeFileName = `resume${extension}`;
    const storagePath = `${safeRoleSegment}/${applicationId}/${resumeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from(getResumesBucket())
      .upload(storagePath, buffer, {
        contentType,
        upsert: false,
      });

    if (uploadError) {
      console.error("Resume upload error:", uploadError);
      return { error: uploadError.message };
    }

    return { path: storagePath };
  } catch (err) {
    console.error("Unexpected error in uploadResume:", err);
    return { error: "An unexpected error occurred during upload." };
  }
}

export async function deleteResume(path: string): Promise<void> {
  try {
    const supabase = createServerSupabaseClient();
    const { error } = await supabase.storage
      .from(getResumesBucket())
      .remove([path]);
    if (error) {
      console.error("Failed to clean up orphaned resume:", error);
    }
  } catch (err) {
    console.error("Unexpected error deleting resume:", err);
  }
}

export async function getResumeSignedUrl(path: string): Promise<string | null> {
  try {
    const supabase = createServerSupabaseClient();
    // Short-lived signed URL (15 minutes) for private bucket access only.
    const { data, error } = await supabase.storage
      .from(getResumesBucket())
      .createSignedUrl(path, 60 * 15);

    if (error || !data) {
      console.error("Failed to generate signed URL:", error);
      return null;
    }

    return data.signedUrl;
  } catch (err) {
    console.error("Unexpected error generating signed URL:", err);
    return null;
  }
}
