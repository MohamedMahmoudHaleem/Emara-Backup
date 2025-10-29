import { Box, Grid, IconButton, Typography } from "@mui/material";
import CustomModal from "../../Components/CustomModal";
import { SvgColor } from "../../Components/SvgColor/SvgColor";

type Props = { open: boolean; onClose: () => void };

const employeeData = [
  {
    "اسم الموظف": "خالد الشمري",
    الوظيفة: "موظف",
    القسم: "الموارد البشرية",
    "كود الموظف": "EPD-2011-1245",
    "رقم الهاتف": "Kh.Alshamari@gmail.com",
    "البريد الالكتروني": "+9665921475699",
    "رقم الهاتف المحمول": "4136",
  },
];

export default function TelephoneDirectoryModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="عرض تفاصيل دليل الموظف"
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647" />}
    >
      {employeeData.map((employee, index) => (
        <Box key={index} sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {Object.entries(employee).map(([key, value]) => (
              <Grid size={{ xs: 12, md: 6 }} key={key}>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    fontSize: "0.875rem",
                    mb: 0.5,
                    textAlign: "right",
                  }}
                >
                  {key}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    color: "#000",
                    textAlign: "right",
                  }}
                >
                  {value || "-"}
                  {(value.includes("@") || value.match(/^\+?\d+$/)) && (
                    <IconButton
                      sx={{
                        backgroundColor: "#F3F4F6",
                        borderRadius: "8px",
                        m: 1,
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
            ))}
          </Grid>
        </Box>
      ))}
    </CustomModal>
  );
}
