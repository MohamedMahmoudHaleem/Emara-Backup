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
  is_published: true,
  published_at: getTodayDate(),
});

export const mapStaticPageToFormValues = (
  staticPage: StaticPageDetailsResponse,
): StaticPageFormValues => ({
  title: staticPage?.title ?? "",
  content: staticPage?.content ?? "",
  is_published: Boolean(staticPage?.is_published),
  published_at:
    toLocalStartOfDay(staticPage?.published_at?.date) ?? getTodayDate(),
});

export const mapFormValuesToPayload = (
  values: StaticPageFormValues,
): StaticPagePayload => ({
  title: values.title.trim(),
  content: values.content.trim(),
  is_published: Boolean(values.is_published),
  published_at: format(new Date(values.published_at), "yyyy-MM-dd HH:mm:ss"),
});
