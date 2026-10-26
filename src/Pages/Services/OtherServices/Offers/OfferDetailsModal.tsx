import { Box, Card, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { getOfferDetailsService } from "@/services/offers";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomModal from "../../../../Components/CustomModal";
import { SvgColor } from "../../../../Components/SvgColor";
import TitleChip from "../../../../Components/TitleChip";
import Ratings from "./components/Ratings";
import { type OfferDetails } from "./offers.type";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type Props = { open: boolean; onClose: () => void; offerId: number };

export default function OfferDetailsModal({ open, onClose, offerId }: Props) {
  const toast = useToaster();

  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ["offer-details", offerId],
    queryFn: () =>
      getOfferDetailsService({
        id: offerId,
      }),
    enabled: open && Boolean(offerId),
  });

  useEffect(() => {
    if (!isError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل تفاصيل العرض.",
    });
  }, [isError, toast]);

  const offer = data?.data as OfferDetails | undefined;
  const isLoadingState = isLoading || isFetching;

  const featuredImage = offer?.featured_image?.url;
  const qrImage = offer?.qr_code?.url;
  const terms = offer?.terms_and_conditions ?? [];

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="تفاصيل العرض"
      icon={<SvgColor src="/assets/images/icons/offers.svg" color="#067647" />}
    >
      {isLoadingState ? (
        <Typography sx={{ textAlign: "center", py: 4 }}>
          جاري التحميل...
        </Typography>
      ) : !offer ? (
        <Typography sx={{ textAlign: "center", py: 4 }}>
          لم يتم العثور على تفاصيل العرض.
        </Typography>
      ) : (
        <>
          <img
            src={featuredImage || "/assets/images/llama.png"}
            style={{ borderRadius: "16px", width: "100%", objectFit: "cover" }}
            alt={offer.title}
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
              sx={{
                mt: 2,
                fontSize: "14px",
                fontWeight: 700,
                color: "#161616",
              }}
            >
              {offer.title}
            </Typography>
            <TitleChip
              color="#912018"
              title={`خصم ${offer.discount}%`}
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
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
              >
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
                  {offer.location ?? "غير متوفر"}
                </Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
              >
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
                  ساري حتى : {formatLocalDate(offer.expired_at) ?? "--"}
                </Typography>
              </Box>
            </Box>
            <Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
              >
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
                  {offer.phone ?? "غير متوفر"}
                </Typography>
              </Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
              >
                <Ratings textDirection="row" value={offer.rate ?? 0} />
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
                {offer.description}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ m: 2 }}>
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: "14px", fontWeight: 700, mb: 1 }}>
                شروط و أحكام العرض
              </Typography>
              {terms.length === 0 ? (
                <Typography
                  sx={{ fontSize: "14px", fontWeight: 400, color: "#384250" }}
                >
                  لا توجد شروط أو أحكام مذكورة.
                </Typography>
              ) : (
                terms.map((term) => (
                  <Typography
                    key={term}
                    sx={{
                      fontSize: "14px",
                      mb: 1,
                      fontWeight: 400,
                      color: "#384250",
                    }}
                  >
                    {term}
                  </Typography>
                ))
              )}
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
                sx={{
                  color: "black",
                  fontWeight: 700,
                  fontSize: "16px",
                  mb: 2,
                }}
              >
                كود الخصم
              </Typography>
              <Typography variant="body2" sx={{ color: "#384250" }}>
                إظهار ال QR Code للكاشير
              </Typography>
            </Box>
            {qrImage ? (
              <img
                src={qrImage}
                alt="QR Code"
                style={{ width: 80, height: 80, objectFit: "contain" }}
              />
            ) : (
              <SvgColor src="/assets/images/icons/qrcode.svg" width={60} />
            )}
          </Card>
        </>
      )}
    </CustomModal>
  );
}
