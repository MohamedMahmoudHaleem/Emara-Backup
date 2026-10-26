import { SvgColor } from "@/Components/SvgColor";
import { downloadFile } from "@/services/downloadFile";
import { getBlobErrorMessage } from "@/utils/helpers/getErrorMessage";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, CircularProgress, Menu, MenuItem } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

export type TExportFormat = "pdf" | "excel";

const exportOptions: { label: string; format: TExportFormat }[] = [
  { label: "تنزيل PDF", format: "pdf" },
  { label: "تنزيل Excel", format: "excel" },
];

type Props = {
  service: (format: TExportFormat) => Promise<Blob>;
  /** the file name without its extension */
  fileName: string;
};

// a "تنزيل" button with a pdf / excel menu
export default function ExportMenuButton({ service, fileName }: Props) {
  const toast = useToaster();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const { mutate, isPending } = useMutation({
    mutationFn: async (format: TExportFormat) => {
      const blob = await service(format);
      // name the file by what the server actually returned
      const extension = blob.type.includes("pdf") ? "pdf" : "xlsx";

      await downloadFile({
        service: async () => blob,
        name: `${fileName} ${new Date().toLocaleDateString("en-CA")}.${extension}`,
      });
    },
    onSuccess: () => {
      toast.success({ title: "التحميل", msg: "تم التحميل بنجاح" });
    },
    onError: async (err) => {
      toast.error({ msg: await getBlobErrorMessage(err) });
    },
  });

  const handleExport = (format: TExportFormat) => {
    setAnchorEl(null);
    mutate(format);
  };

  return (
    <>
      <Button
        disabled={isPending}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          bgcolor: "#0D121C",
          color: "#fff",
          minWidth: "fit-content",
          "&.Mui-disabled": { color: "#cdcdcd" },
          "&:hover": { bgcolor: "#1F2A37" },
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
        endIcon={
          <SvgColor
            src="/assets/images/icons/chevron-down.svg"
            color="#fff"
            width={12}
          />
        }
      >
        تنزيل
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {exportOptions.map(({ label, format }) => (
          <MenuItem key={format} onClick={() => handleExport(format)}>
            {label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
