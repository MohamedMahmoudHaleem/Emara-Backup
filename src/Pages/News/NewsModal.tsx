import { Typography } from "@mui/material";
import CustomModal from "../../Components/CustomModal";

type Props = { open: boolean; onClose: () => void };

export default function NewsModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="عرض تفاصيل الخبر"
      icon={<img src="/assets/images/icons/mail.svg" alt="" />}
    >
      <img src="" style={{ borderRadius: "16px", width: "100%" }} alt="" />
      <Typography variant="h6" fontWeight={700}>
        نائب أمير الشرقية يلتقي مدير شرطة المنطقة الشرقية وعدد من القيادات
        الأمنية بالمنطقة
      </Typography>
      <Typography mt={2}>
        التقى صاحب السمو الملكي الأمير سعود بن بندر بن عبدالعزيز نائب أمير
        المنطقة الشرقية في مكتب سموه بديوان الإمارة اليوم الأحد، مدير شرطة
        المنطقة الشرقية اللواء محمد بن مبارك الوذيناني، يرافقه عدد من القيادات
        الأمنية بالمنطقة. وقدم اللواء الوذيناني لسمو نائب أمير المنطقة الشرقية
        تقريراً عن جهود الجهات الأمنية خلال الاحتفال باليوم الوطني السعودي 94
        وعن الجهود التي قامت بها الجهات الأمنية في تنظيم حركة السير. ورفع اللواء
        الوذيناني الشكر لسمو نائب أمير المنطقة الشرقية على توجيهاته ومتابعته
      </Typography>
    </CustomModal>
  );
}
