import { Box, Button, Typography } from "@mui/material";

export default function Error() {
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
        src="/assets/images/illustrations/500.svg"
        alt="500"
        sx={{
          width: 458,
          mb: 6,
        }}
      />

      <Typography mb={2} fontWeight={600} variant="h5" gutterBottom>
        حدث خطأ
      </Typography>

      <Typography fontSize={"18px"}>
        نأسف، حدث خطأ غير متوقع أثناء معالجة طلبك. يرجى المحاولة مرة أخرى لاحقًا
      </Typography>

      <Button
        component="a"
        href="/"
        size="large"
        variant="contained"
        sx={{ mt: 4 }}
      >
        الرجوع للرئيسية
      </Button>
    </Box>
  );
}
