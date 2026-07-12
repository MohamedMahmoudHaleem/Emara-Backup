import { Box, Button, Typography } from "@mui/material";
import CustomModal from "./CustomModal";

interface DeleteDialogueProps {
  open: boolean;
  close: () => void;
  title: string;
  subtitle: string;
  onDelete: () => void;
  loading?: boolean;
  icon?: React.ReactNode;
  btnText?: string;
}

const DeleteDialogue = ({
  open,
  close,
  title,
  subtitle,
  onDelete,
  loading,
  icon,
  btnText = "حذف",
}: DeleteDialogueProps) => {
  return (
    <CustomModal
      open={open}
      onClose={close}
      paperSx={{ minWidth: { xs: "90%", sm: "600px" } }}
      sx={{ maxWidth: "600px" }}
      boxSx={{ pt: 1 }}
      icon={
        <Box
          style={{
            borderRadius: "50%",
            backgroundColor: "#FEF3F2",
            width: "40px",
            height: "40px",
            display: "grid",
            placeItems: "center",
          }}
        >
          {icon ?? (
            <img src={"/assets/images/icons/delete.svg"} alt="Delete " />
          )}
        </Box>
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
          إلغاء
        </Button>
      </Box>
    </CustomModal>
  );
};

export default DeleteDialogue;
