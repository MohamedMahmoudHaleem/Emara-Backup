import { Badge, Box, Button } from "@mui/material";
import { useCallback, useState } from "react";
import FilterModal from "./FilterModal";
import FiltersDynamicForm from "./FiltersDynamicForm";
import { IFilter } from "./types/filter.type";

type Props = {
  filters?: IFilter[];
  value?: Record<string, any>;
  setValue?: React.Dispatch<
    React.SetStateAction<Record<string, any> | undefined>
  >;
  handlePageChange?: (page: number) => void;
};

export default function FilterButton({
  value,
  setValue,
  filters,
  handlePageChange,
}: Props) {
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const handleFilterClick = useCallback(() => setFilterOpen(true), []);
  const handleFilterClose = useCallback(() => setFilterOpen(false), []);

  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <Badge
        color="error"
        variant="dot"
        invisible={
          !(
            value &&
            Object.values(value)?.some((v) => v !== undefined && v !== "")
          )
        }
      >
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

      <FilterModal open={filterOpen} onClose={handleFilterClose}>
        {filters && setValue && (
          <FiltersDynamicForm
            filters={filters}
            value={value}
            setValue={setValue}
            onClose={handleFilterClose}
            handlePageChange={handlePageChange}
          />
        )}
      </FilterModal>
    </Box>
  );
}
