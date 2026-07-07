import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomTable from "@/Components/CustomTable/CustomTable";
import SectionTitle from "@/Components/SectionTitle";
import { getNewsService } from "@/services/news";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import { Button, IconButton, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import NewsModal from "../Components/NewsModal";
import CreateNewsModal from "../Components/CreateNewsModal";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";

export default function News() {
  const [addNewsOpen, setAddNewsOpen] = useState(false);
  const [newsOpen, setNewsOpen] = useState<Record<string, unknown>>();
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const openNews = useCallback(
    (row: Record<string, unknown>) => setNewsOpen(row),
    [],
  );
  const closeNews = useCallback(() => setNewsOpen(undefined), []);

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getNewsService({
        page: currentPage,
        type: "emirate",
        filters: formatFilters(filters),
        q,
      }),
    queryKey: ["get-emirate-news", currentPage, q, filters],
  });

  return (
    <div>
      <CreateNewsModal
        type="emirate"
        open={addNewsOpen}
        onClose={() => setAddNewsOpen(false)}
      />

      <NewsModal open={newsOpen} onClose={closeNews} />

      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "يومية الإمارة و المحافظات" },
        ]}
      />

      <SectionTitle
        title="يومية الإمارة"
        description="الإطلاع على أالأخبار و اليوميات الخاصة بالإمارة"
        sx={{ my: 5 }}
        button={
          <AuthorizationBoundary
            isElement
            permissions={"news_articles.emirate.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={() => setAddNewsOpen(true)}
            >
              إضافة خبر
            </Button>
          </AuthorizationBoundary>
        }
      />

      <CustomTable
        isLoading={isLoading}
        title="يومية الإمارة و المحافظات"
        columns={[
          { key: "title", label: "اسم الخبر", nowrap: true },
          {
            key: "content",
            label: "محتوى الخبر",
            renderValue: (row) => (
              <Typography
                variant="body2"
                sx={{
                  WebkitLineClamp: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  wordBreak: "break-word",
                  whiteSpace: "pre-line",
                }}
              >
                {`${row?.content}`}
              </Typography>
            ),
          },
          { key: "published_at.human", label: "تاريخ النشر", nowrap: true },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row) => (
              <IconButton
                onClick={() => openNews(row)}
                sx={{
                  borderRadius: "16px",
                  width: "32px",
                  height: "32px",
                }}
              >
                <img src="/assets/images/icons/eye.svg" alt="" />
              </IconButton>
            ),
          },
        ]}
        rows={data?.data || []}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        hasSearch
        searchText={search}
        setSearchText={setSearch}
        filters={[
          {
            type: "date-range",
            label: "تاريخ النشر",
            children: [
              { name: "published_at_from", label: "من" },
              { name: "published_at_to", label: "إلى" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
      />
    </div>
  );
}
