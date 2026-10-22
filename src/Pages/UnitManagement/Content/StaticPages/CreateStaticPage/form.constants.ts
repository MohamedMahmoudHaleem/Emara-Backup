import { format } from "date-fns";

import { getTodayDate } from "@/utils/helpers/getTodayDate";
import { toLocalStartOfDay } from "@/utils/helpers/toLocalStartOfDay";

import type {
  StaticPageDetailsResponse,
  StaticPageFormValues,
  StaticPagePayload,
} from "../types/staticPages.type";

export const getStaticPageDefaultValues = (): StaticPageFormValues => ({
  title: "",
  content: "",
  published_at: getTodayDate(),
});

export const mapStaticPageToFormValues = (
  staticPage: StaticPageDetailsResponse,
): StaticPageFormValues => ({
  title: staticPage?.title ?? "",
  content: staticPage?.content ?? "",
  published_at:
    toLocalStartOfDay(staticPage?.published_at?.date) ?? getTodayDate(),
});

/**
 * The API derives the publish status from `published_at`, so the payload
 * only carries the title, the content and the publish date.
 */
export const mapFormValuesToPayload = (
  values: StaticPageFormValues,
): StaticPagePayload => ({
  title: values.title.trim(),
  content: values.content.trim(),
  published_at: format(new Date(values.published_at), "yyyy-MM-dd HH:mm:ss"),
});
