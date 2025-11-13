import { Rating, Stack, Typography } from "@mui/material";
import { SvgColor } from "../../../../../Components/SvgColor";

type RatingsProps = {
  textDirection?: "row" | "column";
  value?: number;
};

export default function Ratings({
  textDirection = "column",
  value = 0,
}: RatingsProps) {
  const ratingValue = Number.isFinite(value) ? value : 0;
  return (
    <Stack
      spacing={1}
      marginBlock={1}
      direction={textDirection === "row" ? "row" : "column"}
    >
      <Rating
        sx={{ direction: "ltr", transform: "rotateY(180deg)" }}
        readOnly
        value={ratingValue}
        precision={0.5}
        slotProps={{ icon: { sx: { color: "#1B8354" } } }}
        icon={
          <SvgColor src="/assets/images/icons/star.svg" style={{ zIndex: 1 }} />
        }
        emptyIcon={
          <SvgColor src="/assets/images/icons/star.svg" color="#E5E7EB" />
        }
      />
      <Typography fontWeight={400} variant="subtitle2">
        {ratingValue.toFixed(1)}
      </Typography>
    </Stack>
  );
}
