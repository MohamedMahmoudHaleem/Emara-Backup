export const DEFAULT_ERROR_MESSAGE = "حدث خطأ غير متوقع";

// the backend error message, e.g. the 403 { success: false, code: 403, message }
export const getErrorMessage = (err: any, fallback = DEFAULT_ERROR_MESSAGE) =>
  err?.response?.data?.message || fallback;

// blob requests (downloads) receive the error body as a blob too
export const getBlobErrorMessage = async (
  err: any,
  fallback = DEFAULT_ERROR_MESSAGE,
) => {
  const body = err?.response?.data;
  if (!(body instanceof Blob)) return getErrorMessage(err, fallback);

  try {
    return JSON.parse(await body.text())?.message || fallback;
  } catch {
    return fallback;
  }
};
