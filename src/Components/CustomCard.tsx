import { Box, styled, Typography } from "@mui/material";

type CustomCardProps = {
  icon?: string;
  title?: string;
  count?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

export default function CustomCard({
  icon,
  title,
  count,
  children,
  style,
}: CustomCardProps) {
  const CardContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "start",
    backgroundColor: theme.palette.bg.secondary,
    padding: "24px",
    borderRadius: 8,
    // boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease-in-out",
    boxSizing: "border-box",
    // "&:hover": {
    //   boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
    //   transform: "translateY(-2px)",
    // },
    ...style,
  }));
  return (
    <CardContainer>
      {icon && (
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: 4,
            backgroundColor: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 1,
            marginBottom: 3,
            boxSizing: "content-box",
          }}
        >
          <img
            src={icon}
            alt={title || "card icon"}
            style={{
              width: 22,
              height: 22,
              objectFit: "contain",
            }}
          />
        </Box>
      )}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          {count !== undefined && (
            <Typography
              variant="body2"
              sx={{
                color: "#384250",
                fontSize: "2rem",
                fontWeight: 500,
                lineHeight: 1.2,
                marginBottom: 2,
              }}
            >
              {count}
            </Typography>
          )}
          {title && (
            <Typography
              variant="h6"
              sx={{
                color: "#384250",
                fontSize: "1rem",
                fontWeight: 400,
                mb: 0.5,
              }}
            >
              {title}
            </Typography>
          )}
        </Box>
      </Box>
      {children}
    </CardContainer>
  );
}
