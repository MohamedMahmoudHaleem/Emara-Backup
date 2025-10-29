import { Box, Card, Typography } from "@mui/material";
import CustomModal from "../../../../Components/CustomModal";
import { SvgColor } from "../../../../Components/SvgColor";
import TitleChip from "../../../../Components/TitleChip";
import Ratings from "./components/Ratings";

type Props = { open: boolean; onClose: () => void };

export default function OfferDetailsModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="تفاصيل العرض"
      icon={<SvgColor src="/assets/images/icons/offers.svg" color="#067647" />}
    >
      <>
        <img
          src="../../assets/images/llama.png"
          style={{ borderRadius: "16px", width: "100%" }}
          alt=""
        />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            m: 2,
          }}
        >
          <Typography
            sx={{ mt: 2, fontSize: "14px", fontWeight: 700, color: "#161616" }}
          >
            لاما الدمام
          </Typography>
          <TitleChip
            color="#912018"
            title="خصم 20%"
            backgroundColor="#FEF3F2"
            dotted={false}
            styles={{
              marginTop: 2,
            }}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",

            justifyContent: "space-around",
          }}
        >
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <SvgColor
                src="/assets/images/icons/location.svg"
                color="#6C737F"
                width={16}
              />
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6C737F",
                }}
              >
                الدمام المملكة العربية السعودية
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <SvgColor
                src="/assets/images/icons/calendar.svg"
                color="#6C737F"
                width={16}
              />
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6C737F",
                }}
              >
                ساري حتى : 11-11-2025
              </Typography>
            </Box>
          </Box>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <SvgColor
                src="/assets/images/icons/phone.svg"
                color="#6C737F"
                width={16}
              />
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6C737F",
                }}
              >
                966-123-4562
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Ratings textDirection="row" />
            </Box>
          </Box>
        </Box>
        <Box sx={{ m: 2 }}>
          <Box sx={{ mb: 2 }}>
            <Typography sx={{ fontSize: "14px", fontWeight: 700, mb: 1 }}>
              وصف العرض
            </Typography>
            <Typography
              sx={{ fontSize: "14px", fontWeight: 400, color: "#384250" }}
            >
              خصم 20% على جميع الوجبات الرئيسية و المشروبات
            </Typography>
          </Box>
        </Box>
        <Box sx={{ m: 2 }}>
          <Box sx={{ mb: 2 }}>
            <Typography sx={{ fontSize: "14px", fontWeight: 700, mb: 1 }}>
              شروط و أحكام العرض
            </Typography>
            <Typography
              sx={{
                fontSize: "14px",
                mb: 1,
                fontWeight: 400,
                color: "#384250",
              }}
            >
              <span
                style={{
                  color: "black",
                  fontWeight: 700,
                  fontSize: "16px",
                }}
              ></span>
              ساري من الاحد إلى الخميس حتى 11 نوفمبر، 2025
            </Typography>
            <Typography
              sx={{ fontSize: "14px", fontWeight: 400, color: "#384250" }}
            >
              خصم 20% على جميع الوجبات الرئيسية و المشروبات
            </Typography>
          </Box>
        </Box>
        <Card
          sx={{
            backgroundColor: "#F9FAFB",
            p: 3,
            m: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography
              sx={{ color: "black", fontWeight: 700, fontSize: "16px", mb: 2 }}
            >
              كود الخصم
            </Typography>
            <Typography variant="body2" sx={{ color: "#384250" }}>
              إظهار ال QR Code للكاشير
            </Typography>
          </Box>
          <SvgColor src="/assets/images/icons/qrcode.svg" width={60} />
        </Card>
      </>
    </CustomModal>
  );
}
