import { SvgColor } from "@/Components/SvgColor";
import { getProfileCardService } from "@/services/profileCard";
import { Avatar, Box, styled, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

const FeaturedIcon = styled(Box)(() => ({
  backgroundColor: "#fff",
  width: "48px",
  height: "48px",
  display: "grid",
  placeItems: "center",
  borderRadius: "50%",
  color: "#161616",
}));

const FeatureBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1),
  borderRadius: "16px",
  backgroundColor: "#F3F4F6",
  marginBottom: theme.spacing(1.5),
}));

export default function EmployeeProfileData() {
  const { data, isLoading } = useQuery({
    queryFn: async () => getProfileCardService(),
    queryKey: ["get-employment-details"],
  });

  const user = data?.data;
  if (isLoading) {
    return <Typography>جاري تحميل البيانات...</Typography>;
  }

  return (
    <>
      <Box
        sx={{
          bgcolor: "#fff",
          borderRadius: "16px",
          p: 2,
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: ".5rem",
              my: "1.4rem",
            }}
          >
            <Avatar
              src={user?.avatar?.url || ""}
              alt={user?.name}
              style={{
                width: 120,
                height: 120,
              }}
            >
              {user?.name?.charAt(0)?.toUpperCase()}
            </Avatar>

            <Typography
              component="h3"
              sx={{ fontWeight: "700", fontSize: "18px", mt: 1 }}
            >
              {user?.name}
            </Typography>
            <Typography sx={{ color: "#1F2A37", fontSize: "14px", mb: 2 }}>
              {user?.job_title}
            </Typography>
          </Box>

          <FeatureBox>
            <FeaturedIcon>
              <SvgColor src={`/assets/images/icons/id.svg`} />
            </FeaturedIcon>

            <Box>
              <Typography component="h3" variant="subtitle2" color="#1F2A37">
                رقم الملف
              </Typography>
              <Typography fontWeight={700}>{user?.file_number}</Typography>
            </Box>
          </FeatureBox>

          <FeatureBox>
            <FeaturedIcon>
              <SvgColor src="/assets/images/icons/calendar.svg" />
            </FeaturedIcon>

            <Box>
              <Typography component="h3" variant="subtitle2" color="#1F2A37">
                تاريخ الإلتحاق
              </Typography>
              <Typography fontWeight={700}>
                {" "}
                {user?.hired_at?.string?.split(" ")[0] || "غير محدد"}
              </Typography>
            </Box>
          </FeatureBox>

          <FeatureBox>
            <FeaturedIcon>
              <SvgColor src={`/assets/images/icons/mail-2.svg`} />
            </FeaturedIcon>

            <Box>
              <Typography component="h3" variant="subtitle2" color="#1F2A37">
                البريد الإلكتروني
              </Typography>
              <Typography fontWeight={700} sx={{ wordBreak: "break-word" }}>
                {" "}
                {user?.email || "غير محدد"}
              </Typography>
            </Box>
          </FeatureBox>

          <FeatureBox>
            <FeaturedIcon>
              <SvgColor src={`/assets/images/icons/phone.svg`} />
            </FeaturedIcon>

            <Box>
              <Typography component="h3" variant="subtitle2" color="#1F2A37">
                رقم الجوال
              </Typography>
              <Typography fontWeight={700}>
                {user?.phone || "غير محدد"}
              </Typography>
            </Box>
          </FeatureBox>
        </Box>
      </Box>
    </>
  );
}
