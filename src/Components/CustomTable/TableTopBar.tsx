import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import React from "react";
import FilterButton from "./FilterButton/FilterButton";
import { IFilter } from "./FilterButton/types/filter.type";

type Props = {
  title?: string;
  hasSearch?: boolean;
  searchText?: string;
  setSearchText?: (value: string) => void;
  filters?: IFilter[];
  filtersValue?: Record<string, any>;
  setFiltersValue?: React.Dispatch<
    React.SetStateAction<Record<string, any> | undefined>
  >;
  buttons?: React.ReactNode;
  handlePageChange?: (page: number) => void;
};

export default function TableTopBar({
  title,
  hasSearch,
  searchText,
  setSearchText,
  filters,
  filtersValue,
  setFiltersValue,
  buttons = null,
  handlePageChange,
}: Props) {
  return (
    <Box
      position={"relative"}
      style={{
        display: "flex",
        gap: 8,
        justifyContent: "space-between",
        padding: "0.5rem 0",
        width: "100%",
      }}
      sx={{
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { sm: "center" },
      }}
    >
      {title && (
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
      )}

      <Box display="flex" gap={2}>
        {hasSearch && (
          <TextField
            size="small"
            placeholder={`بحث ...`}
            value={searchText}
            onChange={(e) => {
              setSearchText?.(e.target.value);
              handlePageChange?.(1);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <img src="/assets/images/icons/search.svg" alt="" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ width: 1, maxWidth: "320px" }}
          />
        )}
        {filters && (
          <FilterButton
            filters={filters}
            value={filtersValue}
            setValue={setFiltersValue}
            handlePageChange={handlePageChange}
          />
        )}
        <Box sx={{ minWidth: "fit-content" }}>{buttons}</Box>
      </Box>
    </Box>
  );
}
