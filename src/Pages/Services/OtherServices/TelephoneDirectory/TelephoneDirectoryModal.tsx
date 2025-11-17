import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { getTelephoneDirectoryDetailsService } from "@/services/telephoneDirectory";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Grid, IconButton, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

type Props = {
  open: boolean;
  onClose: () => void;
  employeeId: string | number | null;
};

export default function TelephoneDirectoryModal({
  open,
  onClose,
  employeeId,
}: Props) {
  const toast = useToaster();
  const { data, isLoading } = useQuery({
    enabled: open && Boolean(employeeId),
    queryFn: () => getTelephoneDirectoryDetailsService(employeeId!),
    queryKey: ["telephone-directory-details", employeeId],
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success({ msg: "تم نسخ النص بنجاح!" });
  };

  const employeeDetails = [
    { label: "اسم الموظف", value: data?.employee_name },
    { label: "المسمى الوظيفي", value: data?.job_title },
    { label: "الإدارة", value: data?.management },
    { label: "رقم الموظف", value: data?.employee_number },
    { label: "البريد الإلكتروني", value: data?.email },
    { label: "رقم الهاتف", value: data?.phone },
    { label: "التحويلة", value: data?.transfer_number },
  ];

  const isCopyableValue = (value: string | undefined) =>
    typeof value === "string" &&
    (value.includes("@") || /^\+?\d+$/.test(value));

  return (
    <>
      <CustomModal
        open={open}
        onClose={onClose}
        title="عرض تفاصيل دليل الموظف"
        icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647" />}
        isLoading={isLoading}
      >
        {!isLoading && data && (
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {employeeDetails.map(({ label, value }) => {
                const displayValue = value?.toString() || "-";
                const canCopy = isCopyableValue(displayValue);

                return (
                  <Grid size={{ xs: 12, md: 6 }} key={label}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#666",
                        fontSize: "0.875rem",
                        mb: 0.5,
                        textAlign: "right",
                      }}
                    >
                      {label}
                    </Typography>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        fontSize: "1.15rem",
                        color: "#000",
                        textAlign: "right",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {displayValue}
                      {canCopy && (
                        <IconButton
                          onClick={() => handleCopy(displayValue)}
                          sx={{
                            backgroundColor: "#F3F4F6",
                            borderRadius: "8px",
                            ml: 1,
                          }}
                        >
                          <SvgColor
                            width={18}
                            src="/assets/images/icons/copy.svg"
                          />
                        </IconButton>
                      )}
                    </Typography>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        )}
      </CustomModal>
    </>
  );
}
