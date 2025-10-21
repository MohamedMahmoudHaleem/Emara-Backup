import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export function NotFound() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100dvh"
      width="100%"
      textAlign="center"
      px={2}
    >
      <Box
        component="img"
        src="/assets/images/illustrations/404.svg"
        alt="404"
        sx={{
          width: 458,
          mb: 6,
        }}
      />

      <Typography mb={2} fontWeight={600} variant="h5" gutterBottom>
        حدث خطأ
      </Typography>

      <Typography fontSize={"18px"}>
        عذراً، لم نستطع إيجاد الصفحة التي تبحث عنها
      </Typography>

      <Button
        component={RouterLink}
        to="/"
        size="large"
        variant="contained"
        sx={{ mt: 4 }}
      >
        الرجوع للرئيسية
      </Button>
    </Box>
  );
}
