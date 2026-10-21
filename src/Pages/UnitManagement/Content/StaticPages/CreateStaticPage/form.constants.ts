import {
  type StaticPageDetailsResponse,
  type StaticPageFormValues,
  type StaticPagePayload,
} from "../types/staticPages.type";

export const getStaticPageDefaultValues = (): StaticPageFormValues => ({
  title: "",
  content: "",
  is_published: true,
});

export const mapStaticPageToFormValues = (
  staticPage: StaticPageDetailsResponse,
): StaticPageFormValues => ({
  title: staticPage?.title ?? "",
  content: staticPage?.content ?? "",
  is_published: Boolean(staticPage?.is_published),
});

export const mapFormValuesToPayload = (
  values: StaticPageFormValues,
): StaticPagePayload => ({
  title: values.title.trim(),
  content: values.content.trim(),
  is_published: Boolean(values.is_published),
});
