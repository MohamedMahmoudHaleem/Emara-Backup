import CustomCard from "@/Components/CustomCard";
import { SvgColor } from "@/Components/SvgColor";
import { Box, Grid, IconButton, styled, Typography } from "@mui/material";

const NewlyAddedPoliciesAndDecisionsData = [
  {
    id: 1,

    icon: "/assets/images/icons/document.svg",
    title: "سياسة الإجازات",
  },
  {
    id: 2,
    icon: "/assets/images/icons/document.svg",
    title: "سياسة السلوك المهني ",
  },
  {
    id: 3,
    icon: "/assets/images/icons/document.svg",
    title: "قرار تحسين بيئة العمل",
  },
  {
    id: 4,
    icon: "/assets/images/icons/document.svg",
    title: "قرار توزيع المهام",
  },
];

const StyleIcon = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.bg.secondary,
  borderRadius: 50,
  padding: "16px",
  gap: "6px",
  width: "fit-content",
}));
export default function NewlyAddedPoliciesAndDecisions() {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "right",
          gap: "8px",
          mb: 3,
          mt: 8,
        }}
      >
        <StyleIcon>
          <SvgColor
            src="/assets/images/icons/document.svg"
            width="18px"
            color="#067647"
          />
        </StyleIcon>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="subtitle1" fontWeight={700}>
            السياسات و القرارات المُضافة حديثًا
          </Typography>
        </Box>
      </Box>
      <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
        {NewlyAddedPoliciesAndDecisionsData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
            <CustomCard icon={item.icon}>
              <Typography variant="h6">{item.title}</Typography>

              <IconButton sx={{ alignSelf: "end" }}>
                <SvgColor
                  src="/assets/images/icons/open.svg"
                  width={12}
                  color="#1B8354"
                />
              </IconButton>
            </CustomCard>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
