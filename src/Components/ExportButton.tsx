import { downloadFile } from "@/services/downloadFile";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, CircularProgress } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { SvgColor } from "./SvgColor";
interface Props {
  label: string;
  service: () => Promise<Blob>;
}
export default function ExportButton({ label, service }: Props) {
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
      toast.error({ msg: "حدث خطأ ما" });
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
      }}
      startIcon={
        isPending ? (
          <CircularProgress size={12} />
        ) : (
          <SvgColor
            src="/assets/images/icons/download.svg"
            color="#fff"
            width={15.5}
          />
        )
      }
    >
      {label}
    </Button>
  );
}
