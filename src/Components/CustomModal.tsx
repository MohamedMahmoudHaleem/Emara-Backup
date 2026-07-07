import {
  Box,
  Button,
  Modal,
  Paper,
  Skeleton,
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
  title?: React.ReactElement | string;
  icon?: React.ReactNode;
  underTitleContent?: React.ReactNode;
  isLoading?: boolean;
}

const modalStyle: SxProps = {
  p: 3,
  borderRadius: "16px",
  boxShadow: "0px 5px 20px 0px rgba(148, 148, 148, 0.4)",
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
  underTitleContent,
  isLoading = false,
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      slotProps={{
        backdrop: { sx: { pointerEvents: "auto" } },
      }}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerMove={(e) => e.stopPropagation()}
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
        <Paper data-dndkit-no-drag sx={{ ...modalStyle, ...paperSx }}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                alignItems: underTitleContent ? "flex-start" : "center",
              }}
            >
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
              <Box>
                {title &&
                  (typeof title === "string" ? (
                    <Typography variant="h6" fontWeight={700}>
                      {title}
                    </Typography>
                  ) : (
                    title
                  ))}
                <Box mt={1}>{underTitleContent}</Box>
              </Box>
            </Box>

            <Button
              sx={{
                borderRadius: "4px",
                backgroundColor: "#F3F4F6",
                minWidth: "32px",
                height: "32px",
                color: "#000",
                p: 0,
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
              maxHeight: "70vh",
              overflow: "auto",
              pt: 3,
              ...boxSx,
            }}
          >
            {isLoading ? (
              <>
                <Skeleton height={60} />
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Skeleton height={60} width={"100%"} />
                  <Skeleton height={60} width={"100%"} />
                </Box>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Skeleton height={60} width={"80%"} />
                  <Skeleton height={60} width={"20%"} />
                </Box>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Skeleton height={60} width={"100%"} />
                  <Skeleton height={60} width={"100%"} />
                </Box>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Skeleton height={200} width={"50%"} />
                  <Skeleton height={200} width={"50%"} />
                </Box>
              </>
            ) : (
              children
            )}
          </Box>
        </Paper>
      </Box>
    </Modal>
  );
};

export default CustomModal;
