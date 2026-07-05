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
    padding: "16px",
    borderRadius: 16,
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
              mr: 1,
              mb: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {icon && (
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  backgroundColor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "content-box",
                }}
              >
                <SvgColor color={iconColor} width={21.5} src={icon} />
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
                  variant="h5"
                  sx={{
                    color: "#1f2a37",
                    fontSize: "18px",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    marginBottom: 1,
                  }}
                >
                  {count}
                </Typography>
              )}
              {title && (
                <Typography
                  component="h6"
                  sx={{
                    color: "#1f2a37",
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
