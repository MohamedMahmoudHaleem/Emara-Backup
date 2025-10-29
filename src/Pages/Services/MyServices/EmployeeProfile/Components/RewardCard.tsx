import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Typography } from "@mui/material";

interface RewardCardProps {
  title: string;
  date: string;
  type: string;
  amount: string | number;
  status: string;
}

const RewardCard: React.FC<RewardCardProps> = ({
  title,
  date,
  type,
  amount,
  status,
}) => {
  return (
    <Box
      sx={{
        bgcolor: "#F9FAFB",
        p: "20px",
        borderRadius: "16px",
        width: "100%",
      }}
    >
      {/* العنوان */}
      <Typography
        sx={{
          fontSize: "18px",
          color: "#1F2A37",
          fontWeight: "700",
          display: "flex",
          alignItems: "center",
          gap: ".5rem",
        }}
      >
        <Box
          sx={{
            bgcolor: "#fff",
            width: "32px",
            height: "32px",
            borderRadius: "100px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <SvgColor width={15.5} src="/assets/images/icons/rewards.svg" />
        </Box>
        {title}
      </Typography>

      {/* التاريخ */}
      <Typography
        sx={{
          fontSize: "14px",
          color: "#1F2A37",
          fontWeight: "400",
          display: "flex",
          alignItems: "center",
          gap: ".4rem",
          my: ".4rem",
          mr: "2.8rem",
        }}
      >
        <SvgColor
          src="/assets/images/icons/calendar.svg"
          color="#000"
          width={15.5}
        />
        {date}
      </Typography>

      {/* النوع */}
      <Typography
        sx={{
          fontSize: "14px",
          color: "#1849A9",
          fontWeight: "500",
          display: "inline-flex",
          alignItems: "center",
          gap: ".4rem",
          my: ".4rem",
          bgcolor: "#EFF8FF",
          borderRadius: "999px",
          py: ".3rem",
          px: ".5rem",
          width: "auto",
          mr: "2.8rem",
        }}
      >
        <Typography
          sx={{
            bgcolor: "#1849A9",
            width: "10px",
            height: "10px",
            borderRadius: "100px",
          }}
        ></Typography>
        {type}
      </Typography>

      {/* المبلغ والحالة */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mr: "2.8rem",
        }}
      >
        <Typography
          sx={{
            fontSize: "24px",
            color: "#161616",
            fontWeight: "700",
            display: "flex",
            gap: ".2rem",
          }}
        >
          {amount}
          <img src={"/assets/images/icons/SAR.svg"} alt="SAR" />
        </Typography>

        <Typography
          sx={{
            fontSize: "14px",
            color: "#085D3A",
            fontWeight: "500",
            display: "inline-flex",
            alignItems: "center",
            gap: ".4rem",
            my: ".4rem",
            bgcolor: "#ECFDF3",
            borderRadius: "999px",
            py: ".3rem",
            px: ".5rem",
            width: "auto",
          }}
        >
          <Typography
            sx={{
              bgcolor: "#085D3A",
              width: "10px",
              height: "10px",
              borderRadius: "100px",
            }}
          ></Typography>
          {status}
        </Typography>
      </Box>
    </Box>
  );
};

export default RewardCard;
