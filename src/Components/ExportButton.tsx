import { downloadFile } from "@/services/downloadFile";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, CircularProgress } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { SvgColor } from "./SvgColor";
interface Props {
  service: () => Promise<Blob>;
}
export default function ExportButton({ service }: Props) {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadFile({
        service: () => service(),
        name: new Date().toISOString() + ".xlsx",
      }),
    onSuccess: () => {
      toast.success({
        title: "التحميل",
        msg: "تم التحميل بنجاح",
      });
    },
    onError: (error) => {
      console.error(error);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <Button
      disabled={isPending}
      onClick={() => mutate()}
      sx={{
        bgcolor: "#0D121C",
        color: "#fff",
        minWidth: "fit-content",
        "&.Mui-disabled": {
          color: "#cdcdcd",
        },
        "&:hover": {
          bgcolor: "#1F2A37",
        },
        "&:active": {
          bgcolor: "#4D5761",
        },
        "&:focus:not(:focus-visible)": {
          backgroundColor: "#384250",
        },
        "&:focus-visible": {
          border: "1px solid #fff",
          outline: "2px solid #161616",
          boxShadow: "none",
        },
      }}
      startIcon={
        isPending ? (
          <CircularProgress size={14} sx={{ color: "#fff" }} />
        ) : (
          <SvgColor
            src="/assets/images/icons/table/export.svg"
            color="#fff"
            width={15.5}
          />
        )
      }
    >
      تنزيل
    </Button>
  );
}
