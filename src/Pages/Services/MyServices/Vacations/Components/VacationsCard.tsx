import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Typography } from "@mui/material";

interface RewardCardProps {
  title: string;
  availableBalance: string;
  balanceUsed: string;
  totalBalance: string;
}

const VacationsCard: React.FC<RewardCardProps> = ({
  title,
  availableBalance,
  balanceUsed,
  totalBalance,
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
          component={"span"}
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
          <SvgColor
            color="#067647"
            width={15.5}
            src="/assets/images/icons/calendar.svg"
          />
        </Box>
        {title}
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pt: ".8rem",
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            color: "#1F2A37",
            fontWeight: "700",
          }}
        >
          الرصيد المتاح
        </Typography>
        <Typography
          sx={{
            border: "#ABEFC6 solid 1px",
            bgcolor: "#ECFDF3",
            borderRadius: "4px",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#085D3A",
            fontWeight: "500",
            fontSize: "15px",
          }}
        >
          {availableBalance}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          my: "1rem",
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            color: "#1F2A37",
            fontWeight: "700",
          }}
        >
          الرصيد المُستخدم
        </Typography>
        <Typography
          sx={{
            border: "#FECDCA solid 1px",
            bgcolor: "#FEF3F2",
            borderRadius: "4px",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#912018",
            fontWeight: "500",
            fontSize: "15px",
          }}
        >
          {balanceUsed}
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pt: "1rem",
          borderTop: "solid 1px #E5E7EB",
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            color: "#1F2A37",
            fontWeight: "700",
          }}
        >
          إجمالي الرصيد
        </Typography>
        <Typography
          sx={{
            border: "#E5E7EB solid 1px",
            bgcolor: "#F9FAFB",
            borderRadius: "4px",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#1F2A37",
            fontWeight: "500",
            fontSize: "15px",
          }}
        >
          {totalBalance}
        </Typography>
      </Box>
    </Box>
  );
};

export default VacationsCard;
