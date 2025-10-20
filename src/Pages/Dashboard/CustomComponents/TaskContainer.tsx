import { Box, Button, Card, styled, Typography } from "@mui/material";
import { SvgColor } from "../../../Components/SvgColor/SvgColor";

type TaskContainerProps = {
  children?: React.ReactNode;
  title?: string;
  iconTitle?: string;
  mainButtonText?: string;
  secondaryButtonText?: string;
  secondaryButtonIcon?: string;
};
const CardStyle = styled(Card)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  backgroundColor: theme.palette.bg.secondary,
  padding: "24px",
  borderRadius: 8,
  boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
  border: "1px solid #E5E7EB",
  transition: "all 0.3s ease-in-out",
  boxSizing: "border-box",
}));
export default function TaskContainer({
  children,
  title,
  iconTitle,
  secondaryButtonText,
  mainButtonText,
}: TaskContainerProps) {
  return (
    <CardStyle>
      <Box
        sx={{
          display: "flex",
          gap: 6,
          alignItems: "center",
          // mb: 1,
          width: 1,
          justifyContent: "space-between",
          p: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <SvgColor
            src={`/assets/images/icons/${iconTitle}.svg`}
            color="#1B8354"
            width={18}
          />
          <Typography
            variant="subtitle1"
            fontWeight={800}
            sx={{ color: "#384250" }}
          >
            {title}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          {secondaryButtonText && (
            <Button
              variant="contained"
              startIcon={
                <img
                  src={"/assets/images/icons/plus.svg"}
                  alt="plus icon"
                  style={{ width: 18, height: 18 }}
                />
              }
            >
              {secondaryButtonText}
            </Button>
          )}
          <Button variant="outlined">{mainButtonText}</Button>
        </Box>
      </Box>
      {children}
    </CardStyle>
  );
}
