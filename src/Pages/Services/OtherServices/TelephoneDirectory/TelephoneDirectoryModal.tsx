import { Box, Grid, IconButton, Typography, Snackbar, Alert } from "@mui/material";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import CustomModal from "@/Components/CustomModal";
import { getTelephoneDirectoryDetailsService } from "@/services/telephoneDirectory";
import { SvgColor } from "@/Components/SvgColor";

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
  const { data, isLoading } = useQuery({
    enabled: open && Boolean(employeeId),
    queryFn: () => getTelephoneDirectoryDetailsService(employeeId!),
    queryKey: ["telephone-directory-details", employeeId],
  });

  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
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

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          تم نسخ النص بنجاح!
        </Alert>
      </Snackbar>
    </>
  );
}
