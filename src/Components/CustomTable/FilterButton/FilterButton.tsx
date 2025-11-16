import { Badge, Box, Button } from "@mui/material";
import { useCallback, useState } from "react";
import FilterModal from "./FilterModal";

type Props = {
  filters?: React.ReactNode;
  isFiltered?: boolean;
  resetFilters?: () => void;
};

export default function FilterButton({
  isFiltered,
  resetFilters,
  filters,
}: Props) {
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const handleFilterClick = useCallback(() => setFilterOpen(true), []);
  const handleFilterClose = useCallback(() => setFilterOpen(false), []);

  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <Badge color="error" variant="dot" invisible={!isFiltered}>
        <Button
          sx={{
            borderColor: "border.main",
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

      <FilterModal
        open={filterOpen}
        onClose={handleFilterClose}
        resetFilters={resetFilters}
      >
        {filters}
      </FilterModal>
    </Box>
  );
}
