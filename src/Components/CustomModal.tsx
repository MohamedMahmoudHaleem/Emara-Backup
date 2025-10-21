import {
  Box,
  Button,
  Modal,
  Paper,
  Typography,
  type SxProps,
} from "@mui/material";

interface CustomModalProps {
  open: boolean;
  onClose?: () => void;
  paperSx?: SxProps;
  boxSx?: SxProps;
  sx?: SxProps;
  closeBtnSx?: SxProps;
  children: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
}

const modalStyle: SxProps = {
  p: 3,
  borderRadius: "16px",
  boxShadow: "0px 5px 20px 0pxrgba(148, 148, 148, 0.4)",
  width: 1,
};

const CustomModal: React.FC<CustomModalProps> = ({
  open,
  onClose,
  paperSx,
  boxSx,
  sx,
  children,
  title,
  icon,
  closeBtnSx,
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      closeAfterTransition
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(800px, 90dvw)",
          ...sx,
        }}
      >
        <Paper sx={{ ...modalStyle, ...paperSx }}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              {icon && (
                <Box
                  sx={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "bg.secondary",
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    p: 1,
                  }}
                >
                  {icon}
                </Box>
              )}
              <Typography variant="h6">{title}</Typography>
            </Box>
            <Button
              sx={{
                borderRadius: "4px",
                backgroundColor: "#F3F4F6",
                minWidth: "32px",
                height: "32px",
                color: "#000",
                ...closeBtnSx,
              }}
              onClick={onClose}
              size="small"
              disabled={!onClose}
            >
              <img src="/assets/images/icons/close.svg" alt="" />
            </Button>
          </Box>
          <Box
            sx={{
              width: 1,
              height: 1,
              maxHeight: "80vh",
              overflow: "auto",
              pt: 3,
              ...boxSx,
            }}
          >
            {children}
          </Box>
        </Paper>
      </Box>
    </Modal>
  );
};

export default CustomModal;
