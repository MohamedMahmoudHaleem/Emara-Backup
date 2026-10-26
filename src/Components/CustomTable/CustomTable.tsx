import {
  Box,
  Skeleton,
  SxProps,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import { type Dispatch, type SetStateAction } from "react";
import CustomPagination from "./CustomPagination";
import EmptyTable, { TableNoData, type TEmptyState } from "./EmptyTable";
import { IFilter } from "./FilterButton/types/filter.type";
import TableTopBar from "./TableTopBar";

// cleared filters are kept as "" by the filter modal, so they don't count
export const hasActiveFilters = (filters?: Record<string, any>) =>
  Object.values(filters ?? {}).some(
    (value) =>
      value !== undefined &&
      value !== null &&
      value !== "" &&
      !(Array.isArray(value) && !value.length),
  );

interface IColumn {
  key: string;
  label: string;
  hidden?: boolean;
  renderValue?: (row: Record<string, any>) => React.ReactNode;
  sortable?: boolean;
  nowrap?: boolean;
  sx?: SxProps;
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
  handlePageChange?: (page: number) => void;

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
    row: any,
  ) =>
    | ((e: React.MouseEvent<HTMLTableRowElement, MouseEvent>) => void)
    | undefined;
  sort?: ISort;
  setSort?: Dispatch<SetStateAction<ISort | undefined>>;
  buttons?: React.ReactNode;
  wrapperSx?: SxProps;
  /** content of the "nothing added yet" state; `action` defaults to `buttons` */
  emptyState?: TEmptyState;
  /** for pages that search or filter outside the table */
  isFiltered?: boolean;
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
  wrapperSx,
  emptyState,
  isFiltered,
}: Props) {
  const isSearchedOrFiltered =
    isFiltered || !!searchText?.trim() || hasActiveFilters(filtersValue);

  // nothing added yet: no rows on the first page without any search or filter
  const isNoData =
    !isLoading && !rows?.length && (page ?? 1) <= 1 && !isSearchedOrFiltered;

  const emptyRows =
    page && perPage && page > 1 ? Math.max(0, page * perPage - rows.length) : 0;

  const createSortHandler = (property: string) => () => {
    setSort?.((prev) => ({
      column: property,
      direction: prev?.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <Box
      sx={{
        my: 4,
        backgroundColor: "#fff",
        borderRadius: "16px",
        p: 2,
        ...wrapperSx,
      }}
    >
      {/* Top Bar */}
      <TableTopBar
        title={title}
        hasSearch={hasSearch && !isNoData}
        searchText={searchText}
        setSearchText={setSearchText}
        filters={isNoData ? undefined : filters}
        filtersValue={filtersValue}
        setFiltersValue={setFiltersValue}
        buttons={isNoData ? null : buttons}
        handlePageChange={handlePageChange}
      />
      {isNoData ? (
        <TableNoData
          {...emptyState}
          action={
            emptyState && "action" in emptyState ? emptyState.action : buttons
          }
        />
      ) : (
        <TableContainer
          sx={{
            // border: "1px solid",
            // borderColor: "border.main",
            borderRadius: "8px",
            mt: 2,
          }}
        >
          <Table sx={{ width: 1 }} aria-labelledby="tableTitle">
            <TableHead sx={{ backgroundColor: "#F3F4F6" }}>
              <TableRow>
                {columns?.map((column) => (
                  <TableCell
                    key={column?.key}
                    component="th"
                    sx={{
                      pt: 1.5,
                      display: column?.hidden ? "none" : "",
                      color: "#384250",
                      borderBottom: "1px solid #D2D6DB",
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
                : rows.map((row) => {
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

                              borderBottom: "1px solid #D2D6DB",

                              whiteSpace: column.nowrap ? "nowrap" : "wrap",
                              ...column?.sx,
                            }}
                          >
                            {column?.renderValue?.(row) || (
                              <Typography>
                                {(column?.key
                                  .replace(/\[(\d+)\]/g, ".$1")
                                  .split(".")
                                  .reduce(
                                    (acc, key) => acc?.[key],
                                    row,
                                  ) as React.ReactNode) || "-"}
                              </Typography>
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}

              {!rows?.length && <EmptyTable columnsNumber={columns?.length} />}
              {emptyRows > 0 && (
                <TableRow>
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {hasPagination && !!rows?.length && (
        <CustomPagination
          page={page || 1}
          totalPages={Math.max(totalPagesCount, 1)}
          totalItems={totalItems || rows.length}
          itemsPerPage={perPage || 10}
          onPageChange={(newPage) => {
            if (handlePageChange) {
              handlePageChange(newPage);
            }
          }}
          isLoading={isLoading}
        />
      )}
    </Box>
  );
}
