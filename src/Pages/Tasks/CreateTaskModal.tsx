import { Box, Button } from "@mui/material";
import CustomInput from "../../Components/CustomInput";
import CustomModal from "../../Components/CustomModal";
import useToaster from "../../hooks/useSnackbar";

type Props = { open: boolean; onClose: () => void };

export default function CreateTaskModal({ open, onClose }: Props) {
  const toast = useToaster();
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="إنشاء مهمة"
      paperSx={{ maxWidth: "700px" }}
      icon={
        <img src="/assets/images/icons/list.svg" style={{ width: 20 }} alt="" />
      }
    >
      <CustomInput fullWidth label="اسم المهمة" placeholder="اسم المهمة" />

      <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        <Button
          onClick={() => {
            toast.success({
              msg: "تم إنشاء المهمة الخاصة بك بنجاح",
              title: "تم إنشاء مهمة جديدة بنجاح!",
            });
            onClose();
          }}
          variant="contained"
          fullWidth
          style={{ maxWidth: "184px" }}
        >
          إنشاء
        </Button>
        <Button
          onClick={onClose}
          variant="outlined"
          fullWidth
          style={{ maxWidth: "184px" }}
        >
          إلغاء
        </Button>
      </Box>
    </CustomModal>
  );
}
