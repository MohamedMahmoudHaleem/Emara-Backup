import { IconButton } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomTable from "../../Components/CustomTable/CustomTable";
import { getNewsService } from "../../services/news";
import NewsModal from "./NewsModal";

export default function News() {
  const [newsOpen, setNewsOpen] = useState<Record<string, unknown>>();
  const openNews = useCallback(
    (row: Record<string, unknown>) => setNewsOpen(row),
    []
  );
  const closeNews = useCallback(() => setNewsOpen(undefined), []);

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getNewsService({
        page: currentPage,
      }),
    queryKey: ["get-news", currentPage],
  });

  return (
    <div>
      <NewsModal open={newsOpen} onClose={closeNews} />

      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "يومية الإمارة و المحافظات" },
        ]}
      />

      <CustomTable
        isLoading={isLoading}
        title="يومية الإمارة و المحافظات"
        columns={[
          { key: "title", label: "اسم الخبر" },
          { key: "content", label: "محتوى الخبر" },
          { key: "published_at.human", label: "تاريخ النشر", nowrap: true },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row) => (
              <IconButton onClick={() => openNews(row)}>
                <img src="/assets/images/icons/eye.svg" alt="" />
              </IconButton>
            ),
          },
        ]}
        rows={data || []}
        hasPagination
        totalPagesCount={1}
        handlePageChange={setCurrentPage}
        page={currentPage}
        hasSearch
        filters={"filters"}
      />
    </div>
  );
}
