import {
  Box,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import CustomPagination from "./CustomPagination";
import { IFilter } from "./FilterButton/types/filter.type";
import TableTopBar from "./TableTopBar";

interface IColumn {
  key: string;
  label: string;
  hidden?: boolean;
  renderValue?: (row: Record<string, any>) => React.ReactNode;
  sortable?: boolean;
  nowrap?: boolean;
}

export interface ISort {
  column: string;
  direction: "asc" | "desc";
}

type Props = {
  rows: Record<string, any>[];
  columns: IColumn[];
  page?: number;
  perPage?: number;
  isLoading?: boolean;
  hasPagination?: boolean;
  totalPagesCount?: number;
  totalItems?: number;
  handlePageChange?:
    | ((event: ChangeEvent<unknown>, page: number) => void)
    | ((page: number) => void)
    | undefined;

  title?: string;
  hasSearch?: boolean;
  searchText?: string;
  setSearchText?: (value: string) => void;
  filters?: IFilter[];
  filtersValue?: Record<string, any>;
  setFiltersValue?: React.Dispatch<
    React.SetStateAction<Record<string, any> | undefined>
  >;
  handleClickRow?: (
    row: any
  ) =>
    | ((e: React.MouseEvent<HTMLTableRowElement, MouseEvent>) => void)
    | undefined;
  sort?: ISort;
  setSort?: Dispatch<SetStateAction<ISort | undefined>>;
  buttons?: React.ReactNode;
};

export default function CustomTable({
  rows,
  columns,
  page,
  perPage,
  isLoading = false,
  hasPagination,
  totalPagesCount = 0,
  totalItems = 0,
  handlePageChange,
  title,
  hasSearch = false,
  searchText = "",
  setSearchText,
  filters,
  filtersValue,
  setFiltersValue,
  handleClickRow,
  sort,
  setSort,
  buttons,
}: Props) {
  const emptyRows =
    page && perPage && page > 1 ? Math.max(0, page * perPage - rows.length) : 0;

  const createSortHandler = (property: string) => () => {
    setSort?.((prev) => ({
      column: property,
      direction: prev?.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <Box sx={{ my: 2 }}>
      {/* Top Bar */}
      <TableTopBar
        title={title}
        hasSearch={hasSearch}
        searchText={searchText}
        setSearchText={setSearchText}
        filters={filters}
        filtersValue={filtersValue}
        setFiltersValue={setFiltersValue}
        buttons={buttons}
      />
      <TableContainer
        sx={{
          border: "1px solid",
          borderColor: "border.main",
          borderRadius: "22px",
          mt: 2,
        }}
      >
        <Table sx={{ width: 1 }} aria-labelledby="tableTitle">
          <TableHead sx={{ backgroundColor: "bg.secondary" }}>
            <TableRow>
              {columns?.map((column, index) => (
                <TableCell
                  key={column?.key}
                  component="th"
                  sx={{
                    pt: 1.5,
                    display: column?.hidden ? "none" : "",
                    borderLeft:
                      columns?.length - 1 !== index ? "1px solid" : "",
                    borderColor: "border.main",
                    textAlign: "right",
                  }}
                >
                  {column?.sortable ? (
                    <TableSortLabel
                      active={sort?.column === column?.key}
                      direction={sort?.direction}
                      onClick={createSortHandler(column?.key)}
                    >
                      {column?.label}
                    </TableSortLabel>
                  ) : (
                    column?.label
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading
              ? Array.from({ length: 10 }, (_, index) => {
                  return (
                    <TableRow key={index}>
                      {columns?.map((column: IColumn) => (
                        <TableCell key={`${column?.key}${index}`}>
                          <Skeleton height={30} />
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })
              : rows.map((row, index) => {
                  const clickRow = handleClickRow?.(row);
                  return (
                    <TableRow
                      onClick={clickRow}
                      key={row.id}
                      sx={{ cursor: clickRow ? "pointer" : "default" }}
                    >
                      {columns?.map((column: IColumn) => (
                        <TableCell
                          key={`${column?.key}${row.id}`}
                          sx={{
                            py: 1.5,
                            display: column?.hidden ? "none" : "",
                            textAlign: "right",
                            borderBottom:
                              rows?.length - 1 !== index
                                ? ""
                                : "none !important",
                            whiteSpace: column.nowrap ? "nowrap" : "wrap",
                          }}
                        >
                          {column?.renderValue?.(row) ||
                            (column?.key
                              .replace(/\[(\d+)\]/g, ".$1")
                              .split(".")
                              .reduce(
                                (acc, key) => acc?.[key],
                                row
                              ) as React.ReactNode) ||
                            "-"}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
            {emptyRows > 0 && (
              <TableRow>
                <TableCell colSpan={6} />
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {hasPagination && totalPagesCount > 1 && (
        <CustomPagination
          page={page || 1}
          totalPages={totalPagesCount}
          totalItems={totalItems || rows.length}
          itemsPerPage={perPage || 10}
          onPageChange={(newPage) => {
            if (handlePageChange) {
              // Handle both function signatures
              if (handlePageChange.length === 1) {
                (handlePageChange as (page: number) => void)(newPage);
              } else {
                (
                  handlePageChange as (
                    event: ChangeEvent<unknown>,
                    page: number
                  ) => void
                )({} as ChangeEvent<unknown>, newPage);
              }
            }
          }}
          isLoading={isLoading}
        />
      )}
    </Box>
  );
}
