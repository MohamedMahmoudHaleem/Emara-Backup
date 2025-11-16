import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import React from "react";
import FilterButton from "./FilterButton/FilterButton";

type Props = {
  title?: string;
  hasSearch?: boolean;
  searchText?: string;
  setSearchText?: (value: string) => void;
  filters?: React.ReactNode;
  isFiltered?: boolean;
  resetFilters?: () => void;
  buttons?: React.ReactNode;
};

export default function TableTopBar({
  title,
  hasSearch,
  searchText,
  setSearchText,
  isFiltered,
  resetFilters,
  filters,
  buttons = null,
}: Props) {
  return (
    <Box
      position={"relative"}
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.5rem",
        width: "100%",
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
            onChange={(e) => setSearchText?.(e.target.value)}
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
        {filters && <FilterButton {...{ isFiltered, resetFilters, filters }} />}
        {buttons}
      </Box>
    </Box>
  );
}
