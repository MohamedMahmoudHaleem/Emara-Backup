import { Box, Typography } from "@mui/material";
import FilterSelect from "./FilterSelect";

type Props = {
  title: string;
  period?: string;
  setPeriod: React.Dispatch<React.SetStateAction<string | undefined>>;
};

export default function ChartTitle({ title, period, setPeriod }: Props) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 2,
      }}
    >
      <Typography variant="subtitle1" fontWeight={700}>
        {title}
      </Typography>

      <FilterSelect value={period} setValue={setPeriod} />
    </Box>
  );
}
