import { Box, Button, Stack, Typography } from "@mui/material";

type StaticPageHeaderProps = {
  title: string;
  submitLabel: string;
  isSubmitting: boolean;
  readOnly?: boolean;
  onCancel: () => void;
  onEdit: () => void;
  saveAsDraft?: () => void;
  onSubmit?: () => void;
};

export function StaticPageHeader({
  title,
  submitLabel,
  isSubmitting,
  readOnly = false,
  onCancel,
  onEdit,
  saveAsDraft,
  onSubmit,
}: StaticPageHeaderProps) {
  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        borderRadius: "16px",
        p: "16px",
      }}
    >
      <Stack direction="row" alignItems="center" gap={2}>
        <Typography
          sx={{
            flex: 1,
            minWidth: 0,
            fontSize: 20,
            fontWeight: 700,
            lineHeight: "30px",
            color: "rgba(22, 22, 22, 1)",
          }}
        >
          {title}
        </Typography>

        {readOnly ? (
          <Button
            variant="contained"
            type="button"
            onClick={onEdit}
            sx={{ px: "16px", flexShrink: 0 }}
          >
            تعديل
          </Button>
        ) : (
          <Stack direction="row" gap={2} sx={{ flexShrink: 0 }}>
            <Button
              variant="contained"
              type="submit"
              disabled={isSubmitting}
              sx={{ px: "16px" }}
              onClick={onSubmit}
            >
              {submitLabel}
            </Button>
            {saveAsDraft && (
              <Button
                variant="text"
                disabled={isSubmitting}
                onClick={() => saveAsDraft?.()}
                sx={{ backgroundColor: "#F3F4F6", color: "#161616" }}
              >
                حفظ كمسودة
              </Button>
            )}
            <Button
              variant="outlined"
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              sx={{ px: "16px" }}
            >
              تراجع
            </Button>
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
