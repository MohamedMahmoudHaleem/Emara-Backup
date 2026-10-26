import { SvgColor } from "@Components/SvgColor";
import TitleChip from "@Components/TitleChip";
import { Box, Button, styled, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import OfferDetailsModal from "./OfferDetailsModal";
import Ratings from "./components/Ratings";
import { type OfferListItem } from "./offers.type";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

const AttendingBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  borderRadius: 4,
  padding: "0px 8px",
  gap: "5px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
}));

type OffersCardProps = {
  offer: OfferListItem;
};

export default function OffersCard({ offer }: OffersCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    if (!isViewable) {
      return;
    }
    setModalOpen(true);
  };
  const handleCloseModal = () => setModalOpen(false);

  const isViewable = Boolean(offer.actions?.is_viewable);

  const offerDescription = useMemo(() => {
    if (offer.description?.length > 120) {
      return `${offer.description.slice(0, 117)}...`;
    }

    return offer.description;
  }, [offer.description]);

  return (
    <>
      <OfferDetailsModal
        offerId={offer.id}
        open={modalOpen}
        onClose={handleCloseModal}
      />
      <Box
        sx={{
          borderRadius: "16px",
          p: 2,
          backgroundColor: "#F3F4F6",
          height: "100%",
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
            title={`خصم ${offer.discount}%`}
            backgroundColor="#FEF3F2"
            dotted={false}
          />
          <Box sx={{ my: 2 }}>
            <Typography fontWeight={700} variant="h6" mb={1}>
              {offer.title}
            </Typography>
            <Typography fontWeight={400} variant="body1" mb={1}>
              {offerDescription}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 2, my: 2 }}>
            <AttendingBox>
              <SvgColor src={`/assets/images/icons/calendar.svg`} width={14} />
              <Typography fontWeight={400} variant="subtitle2">
                ساري حتى: {formatLocalDate(offer.expired_at) ?? "--"}
              </Typography>
            </AttendingBox>
          </Box>
          <Ratings value={offer.rate ?? 0} />
          <Button
            variant="contained"
            startIcon={<img src="/assets/images/icons/qrcode.svg" alt="" />}
            sx={{ mt: 2, maxWidth: "156px" }}
            fullWidth
            onClick={handleOpenModal}
            disabled={!isViewable}
          >
            {isViewable ? "استخدم العرض" : "العرض غير متاح"}
          </Button>
        </Box>
      </Box>
    </>
  );
}
