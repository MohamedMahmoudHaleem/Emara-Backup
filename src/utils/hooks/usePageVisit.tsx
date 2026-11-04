import { recordPageVisitService } from "@/services/pageVisits";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// the page key from its path, e.g. "/report-management/reports" -> "reports",
// a details page keeps its id, e.g. "/offerings/5" -> "offerings-5"
const getPageKey = (pathname: string) => {
  const segments = pathname.split("/").filter(Boolean);
  if (!segments.length) return "home";

  const last = segments.at(-1) as string;
  return Number(last) && segments.length > 1
    ? `${segments.at(-2)}-${last}`
    : last;
};

/** records a visit each time the user navigates to a page, once its name is known */
export default function usePageVisit(pageName?: string) {
  const { pathname } = useLocation();
  // the last recorded path, so a page is counted once per navigation
  const recordedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pageName || recordedPath.current === pathname) return;
    recordedPath.current = pathname;

    // a failed visit shouldn't bother the user
    recordPageVisitService({
      page_key: getPageKey(pathname),
      page_name: pageName,
    }).catch(() => {});
  }, [pathname, pageName]);
}
