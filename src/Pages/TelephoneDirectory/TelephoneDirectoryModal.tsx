import { Box, Typography } from "@mui/material";
import CustomModal from "../../Components/CustomModal";
import { SvgColor } from "../../Components/SvgColor/SvgColor";

type Props = { open: boolean; onClose: () => void };

const employeeData = [
  {
    employeeName: "خالد الشمري",
    employeeTitle: "موظف",
    employeeDepartment: "الموارد البشرية",
    employeeId: "EPD-2011-1245",
    employeePhone: "Kh.Alshamari@gmail.com",
    employeeEmail: "+9665921475699",
    ExtNumber: "4136",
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
      {employeeData.map((item) => (
        <Box sx={{ p: 2 }}>
          <Typography>
            اسم الموظف: <span>{item.employeeName}</span>
          </Typography>
          <Typography>
            الوظيفة: <span>{item.employeeTitle}</span>
          </Typography>
          <Typography>
            القسم: <span>{item.employeeDepartment}</span>
          </Typography>
          <Typography>
            كود الموظف: <span>{item.employeeId}</span>
          </Typography>
          <Typography>
            رقم الهاتف: <span> {item.employeePhone}</span>
          </Typography>
          <Typography>
            البريد الالكتروني: <span>{item.employeeEmail}</span>
          </Typography>
          <Typography>
            رقم الهاتف المحمول: <span>{item.ExtNumber}</span>
          </Typography>
        </Box>
      ))}
    </CustomModal>
  );
}
