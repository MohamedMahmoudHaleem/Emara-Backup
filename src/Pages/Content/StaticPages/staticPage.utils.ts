/**
 * The page body is authored in a rich text editor, so it is stored as HTML.
 * These helpers turn that markup into plain text for previews and validation.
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

/** True when the rich text body holds no actual text (e.g. only `<p></p>`). */
export const hasContent = (value?: string | null) =>
  stripHtml(value).length > 0;

/** Plain text preview of the body, truncated for table cells. */
export const getContentPreview = (value?: string | null, length = 100) => {
  const text = stripHtml(value).replace(/\n/g, " ");

  if (!text) return "-";

  return text.length > length ? `${text.slice(0, length)}...` : text;
};
