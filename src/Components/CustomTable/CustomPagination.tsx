import React from 'react';
import { Box, Typography, Pagination } from '@mui/material';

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

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    onPageChange(value);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 0',
      }}
    >

      
      <Pagination
        count={totalPages}
        page={page}
        onChange={handlePageChange}
        disabled={isLoading}
        color="primary"
        size="medium"
        // showFirstButton
        // showLastButton
      />
            <Typography
        sx={{
          fontSize: '14px',
          color: '#666',
          fontWeight: 400,
        }}
      >
        عرض النتائج {startItem}-{endItem} من أصل {totalItems}
      </Typography>
    </Box>
  );
}
