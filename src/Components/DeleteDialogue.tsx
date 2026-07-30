import { Box, Button, Typography } from "@mui/material";
import CustomModal from "./CustomModal";

interface DeleteDialogueProps {
  open: boolean;
  close: () => void;
  title?: string;
  subtitle?: string;
  onDelete: () => void;
  loading?: boolean;
  icon?: React.ReactNode;
  btnText?: string;
  btnCancelText?: string;
}

const DeleteDialogue = ({
  open,
  close,
  title = "حذف الطلب",
  subtitle = "هل أنت متأكد من حذف هذا الطلب؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه",
  onDelete,
  loading,
  icon,
  btnText = "حذف",
  btnCancelText = "إلغاء",
}: DeleteDialogueProps) => {
  return (
    <CustomModal
      open={open}
      onClose={close}
      paperSx={{ minWidth: { xs: "90%", sm: "600px" } }}
      sx={{ maxWidth: "600px" }}
      boxSx={{ pt: 1 }}
      iconBgColor="#FEF3F2"
      icon={
        icon ?? <img src={"/assets/images/icons/delete.svg"} alt="Delete " />
      }
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <Typography
          color="#1f2a37"
          fontWeight={600}
          variant="h6"
          sx={{ my: 1.5 }}
        >
          {title}
        </Typography>
        <Typography color="#384250" variant="body2">
          {subtitle}
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mt: 2,
          gap: 1,
        }}
      >
        <Button
          color="error"
          variant="contained"
          onClick={async () => {
            await onDelete();
            close();
          }}
          loading={loading}
          sx={{
            "&:focus-visible": {
              mb: "2px",
              ml: "2px",
            },
          }}
        >
          {btnText}
        </Button>
        <Button color="inherit" onClick={close}>
          {btnCancelText}
        </Button>
      </Box>
    </CustomModal>
  );
};

export default DeleteDialogue;
