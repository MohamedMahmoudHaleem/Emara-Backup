import {
  Badge,
  Box,
  Button,
  InputAdornment,
  Popover,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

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
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const filterOpen = Boolean(filterAnchorEl);

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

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
        <Typography variant="subtitle1" fontWeight={700}>
          {title}
        </Typography>
      )}
      {/* Search Input */}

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
        {filters && (
          <Box sx={{ alignSelf: "end", display: "flex", gap: "10px" }}>
            {/* FilterList icon */}
            <Badge color="error" variant="dot" invisible={!isFiltered}>
              <Button
                sx={{
                  borderColor: "border.secondary",
                  width: "40px",
                  height: "40px",
                  minWidth: "unset",
                }}
                variant="outlined"
                onClick={handleFilterClick}
              >
                <img src="/assets/images/icons/table/filter.svg" alt="" />
              </Button>
            </Badge>

            {/* filter menu */}
            <Popover
              open={filterOpen}
              anchorEl={filterAnchorEl}
              onClose={handleFilterClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              PaperProps={{
                elevation: 1,
                sx: {
                  borderRadius: "0.75rem",
                },
              }}
            >
              <div style={{ padding: 16, minWidth: 200 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <strong>filters</strong>
                  {resetFilters && (
                    <Button size="small" onClick={resetFilters}>
                      reset
                    </Button>
                  )}
                </div>
                {filters}
              </div>
            </Popover>

            {buttons}
          </Box>
        )}
      </Box>
    </Box>
  );
}
