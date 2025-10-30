import { Box, Button, styled, Typography } from "@mui/material";
import { useState } from "react";
import { SvgColor } from "../../../../Components/SvgColor";
import TitleChip from "../../../../Components/TitleChip";
import OfferDetailsModal from "./OfferDetailsModal";
import Ratings from "./components/Ratings";

const AttendingBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  borderRadius: 4,
  padding: "0px 8px",
  gap: "5px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
}));

export default function OffersCard() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  return (
    <>
      <OfferDetailsModal open={modalOpen} onClose={handleCloseModal} />
      <Box
        sx={{
          borderRadius: "16px",
          p: 2,
          backgroundColor: "bg.secondary",
          mt: 2,
        }}
      >
        <Box
          display={"flex"}
          flexDirection={"column"}
          alignItems={"left"}
          justifyContent={"center"}
        >
          <TitleChip
            color="#912018"
            title="خصم 20%"
            backgroundColor="#FEF3F2"
            dotted={false}
          />
          <Box sx={{ my: 2 }}>
            <Typography fontWeight={700} variant="h6" mb={1}></Typography>
            <Typography fontWeight={400} variant="body1" mb={1}>
              خصم 20% على جميع الوجبات السريعة والمشروبات
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 2, my: 2 }}>
            <AttendingBox>
              <SvgColor src={`/assets/images/icons/calendar.svg`} width={14} />
              <Typography fontWeight={400} variant="subtitle2">
                ساري حتى: 2025-11-11
              </Typography>
            </AttendingBox>
            <AttendingBox>
              <SvgColor src={`/assets/images/icons/location.svg`} width={14} />
              <Typography fontWeight={400} variant="subtitle2">
                الدمام
              </Typography>
            </AttendingBox>
          </Box>
          <Ratings />
          <Button
            variant="contained"
            startIcon={<img src="/assets/images/icons/qrcode.svg" alt="" />}
            sx={{ mt: 2, maxWidth: "156px" }}
            fullWidth
            onClick={handleOpenModal}
          >
            استخدم العرض
          </Button>
        </Box>
      </Box>
    </>
  );
}
