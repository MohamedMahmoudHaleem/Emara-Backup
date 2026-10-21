import { TObject } from "@/utils/connection/network";
import { format } from "date-fns";

/**
 * The API expects the publish date as a `Y-m-d H:i:s` string,
 * so the picker value is formatted before it is sent.
 */
export const buildFAQPayload = (data: TObject) => ({
  question: data?.question,
  answer: data?.answer,
  published_at: data?.published_at
    ? format(new Date(data?.published_at), "yyyy-MM-dd HH:mm:ss")
    : data?.published_at,
});
