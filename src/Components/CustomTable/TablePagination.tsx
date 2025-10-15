import { TablePagination } from "@mui/material";
import type { Dispatch, SetStateAction } from "react";

type Props = {
  count: number;
  rowsPerPage: number;
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  setRowsPerPage: Dispatch<SetStateAction<number>>;
  rowsPerPageOptions?: number[];
};

export default function CustomTablePagination({
  count,
  rowsPerPage,
  page,
  setPage,
  setRowsPerPage,
  rowsPerPageOptions = [5, 10, 25],
}: Props) {
  return (
    <TablePagination
      component="div"
      rowsPerPageOptions={rowsPerPageOptions}
      count={count}
      rowsPerPage={rowsPerPage}
      page={page - 1}
      onPageChange={(_, page: number) => setPage(page + 1)}
      onRowsPerPageChange={(event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(1);
      }}
    />
  );
}
