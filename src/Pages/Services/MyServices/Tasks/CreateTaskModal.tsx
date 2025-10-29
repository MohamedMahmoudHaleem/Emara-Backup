import { Box, Button, Grid } from "@mui/material";
import { useForm } from "react-hook-form";
import CustomInput from "../../../../Components/CustomInput";
import CustomModal from "../../../../Components/CustomModal";
import FileInput from "../../../../Components/FileInput/FileInput";
import useToaster from "../../../../utils/hooks/useSnackbar";

type Props = { open: boolean; onClose: () => void };

export default function CreateTaskModal({ open, onClose }: Props) {
  const toast = useToaster();
  const { control } = useForm();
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
      <Grid container sx={{ my: 2 }} spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomInput
            fullWidth
            label="المسؤول عن المهمة"
            placeholder="المسؤول عن المهمة"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomInput
            fullWidth
            label="تاريخ الإستحقاق"
            placeholder="تاريخ الإستحقاق"
          />
        </Grid>
      </Grid>

      <CustomInput
        fullWidth
        label="وصف المهمة"
        placeholder="وصف المهمة"
        rows={4}
        multiline
      />

      <FileInput id="file" control={control} />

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
