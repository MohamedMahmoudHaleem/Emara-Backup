/**
 * Descriptions used to be authored in a rich text editor, so saved records can
 * still hold markup. The field is plain text now, so strip it on the way in.
 */
export const stripHtml = (value?: string | null) =>
  (value ?? "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li)>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();