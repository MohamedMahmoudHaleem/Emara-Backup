import {
  Badge,
  Box,
  Button,
  FormControl,
  InputAdornment,
  MenuItem,
  Popover,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import type { SelectChangeEvent } from "@mui/material/Select";

type Props = {
  title?: string;
  hasSearch: boolean;
  searchText: string;
  setSearchText?: (value: string) => void;
  filters: React.ReactNode;
  isFiltered: boolean;
  
  resetFilters?: () => void;
  showExportAndDownload?: boolean;
};

export default function TableTopBar({
  title,
  hasSearch,
  searchText,
  setSearchText,
  isFiltered,
  resetFilters,
  filters,
  showExportAndDownload,
}: Props) {
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const filterOpen = Boolean(filterAnchorEl);
  const [residence, setResidence] = React.useState("");

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };
  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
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
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <img src="/assets/images/icons/search.svg" alt="" />
                </InputAdornment>
              ),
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
{showExportAndDownload && (
  <>
    <FormControl fullWidth>
      <Select
        id="residence-select"
        value={residence}
        onChange={handleChangeResidence}
        displayEmpty
      >
        <MenuItem value="">
          <em
            style={{
              color: "#9e9e9e",
              display: "flex",
              alignItems: "center",
              gap: ".5rem",
            }}
          >
            <img src="/assets/images/icons/arrow-c.svg" alt="" />
            تصدير كـ
          </em>
        </MenuItem>
        <MenuItem value={10}> الخبر 1</MenuItem>
        <MenuItem value={20}> الخبر 2</MenuItem>
        <MenuItem value={30}> الخبر 3</MenuItem>
      </Select>
    </FormControl>

    <Button sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "160px" }}>
      <img src="/assets/images/icons/dowW.svg" alt="" />
      تحميل كشف الراتب
    </Button>
  </>
)}

          </Box>
        )}
      </Box>
    </Box>
  );
}
