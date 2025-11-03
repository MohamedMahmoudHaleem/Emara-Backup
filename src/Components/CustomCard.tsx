import { Box, Skeleton, styled, Typography } from "@mui/material";
import SettingsButton from "./SettingsButton";
import { SvgColor } from "./SvgColor/SvgColor";

type CustomCardProps = {
  icon?: string;
  title?: string | React.ReactNode;
  count?: number | string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  settings?: boolean;
  iconColor?: string;
  isLoading?: boolean;
};

export default function CustomCard({
  icon,
  title,
  count,
  children,
  style,
  settings,
  iconColor = "#067647",
  isLoading,
}: CustomCardProps) {
  const CardContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "start",
    backgroundColor: theme.palette.bg.secondary,
    padding: "24px",
    borderRadius: 8,
    transition: "all 0.3s ease-in-out",
    boxSizing: "border-box",
    ...style,
  }));
  return (
    <>
      {isLoading ? (
        <Skeleton
          animation="wave"
          variant="rounded"
          height={190}
          width={"100%"}
        />
      ) : (
        <CardContainer>
          <Box
            sx={{
              width: 1,
              marginRight: 1,
              marginBottom: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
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
                  boxSizing: "content-box",
                }}
              >
                <SvgColor color={iconColor} width={22} src={icon} />
              </Box>
            )}
            {settings && <SettingsButton menuItems={[{ label: "Edit" }]} />}
          </Box>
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
      )}
    </>
  );
}
