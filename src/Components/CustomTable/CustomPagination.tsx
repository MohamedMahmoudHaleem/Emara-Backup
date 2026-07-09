import { Box, Pagination, PaginationItem, Typography } from "@mui/material";
import React from "react";

interface CustomPaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export default function CustomPagination({
  page,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  isLoading = false,
}: CustomPaginationProps) {
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number,
  ) => {
    onPageChange(value);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 0",
      }}
    >
      <Pagination
        count={totalPages}
        page={page}
        onChange={handlePageChange}
        disabled={isLoading}
        color="primary"
        size="medium"
        renderItem={(item) => (
          <PaginationItem
            {...item}
            slots={{
              next: (props) => (
                <Box
                  {...props}
                  sx={{ ...props?.sx, display: "grid", placeItems: "center" }}
                >
                  <img width={5} src="/assets/images/icons/arrow.svg" />
                </Box>
              ),
              previous: (props) => (
                <Box
                  {...props}
                  sx={{ ...props?.sx, display: "grid", placeItems: "center" }}
                >
                  <img
                    width={5}
                    style={{ rotate: "180deg" }}
                    src="/assets/images/icons/arrow.svg"
                  />
                </Box>
              ),
            }}
          />
        )}
      />
      <Typography
        sx={{
          fontSize: "14px",
          color: "#666",
          fontWeight: 400,
        }}
      >
        عرض النتائج {startItem}-{endItem} من أصل {totalItems}
      </Typography>
    </Box>
  );
}
