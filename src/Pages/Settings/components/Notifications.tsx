import { SvgColor } from "@/Components/SvgColor";
import { Box, Switch, Typography } from "@mui/material";

// 👇 نعرف النوع الصحيح لكل عنصر
interface NotificationItem {
  icon: string;
  title: string;
  desc: string;
}

export default function Notifications() {
  const notificationChannels: NotificationItem[] = [
    {
      icon: "/assets/images/icons/mail.svg",
      title: "إشعارات البريد الإلكتروني",
      desc: "استلام الإشعارات عبر البريد الإلكتروني",
    },
    {
      icon: "/assets/images/icons/phone-smart.svg",
      title: "إشعارات رسائل SMS",
      desc: "استلام تنبيهات عبر الرسائل النصية",
    },
    {
      icon: "/assets/images/icons/smart.svg",
      title: "إشعارات النظام",
      desc: "عرض إشعارات النظام",
    },
    {
      icon: "/assets/images/icons/volume.svg",
      title: "الأصوات والتنبيهات",
      desc: "تشغيل صوت عند وصول إشعار جديد",
    },
  ];

  const notificationTypes: NotificationItem[] = [
    {
      icon: "/assets/images/icons/calendar.svg",
      title: "الإجازات",
      desc: "موافقات ورفض طلبات الإجازة",
    },
    {
      icon: "/assets/images/icons/video-01.svg",
      title: "الاجتماعات",
      desc: "مواعيد وتفاصيل الاجتماعات",
    },
    {
      icon: "/assets/images/icons/Settings-key.svg",
      title: "الصيانة والدعم الفني",
      desc: "موافقات ورفض طلبات الصيانة والدعم الفني",
    },
    {
      icon: "/assets/images/icons/resources-add.svg",
      title: "الموارد",
      desc: "موافقات ورفض طلبات تسجيل الموارد",
    },
    {
      icon: "/assets/images/icons/news.svg",
      title: "التغطية الإعلامية",
      desc: "الأخبار ومواعيد الأنشطة والفعاليات داخل الإدارة",
    },
    {
      icon: "/assets/images/icons/offers.svg",
      title: "العروض",
      desc: "العروض والخصومات التي نوفرها للإدارة",
    },
  ];

  // ✅ استخدمنا النوع هنا بدل any[]
  const Section = ({
    title,
    items,
  }: {
    title: string;
    items: NotificationItem[];
  }) => (
    <Box sx={{ mt: "2rem" }}>
      <Typography
        component="h1"
        sx={{
          fontSize: "18px",
          color: "#161616",
          fontWeight: "700",
          mb: "1rem",
        }}
      >
        {title}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {items.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: ".8rem" }}>
              <Box
                sx={{
                  width: "40px",
                  height: "40px",
                  bgcolor: "#F9FAFB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "100px",
                }}
              >
                <SvgColor width={20} color="#067647" src={item.icon} />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: "16px",
                    color: "#161616",
                    fontWeight: "700",
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#384250",
                    fontWeight: "400",
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </Box>

            {/* Switch */}
            <Switch
              defaultChecked
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": {
                  color: "#067647",
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: "#067647",
                },
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );

  return (
    <Box>
      {/* تفضيلات الإشعارات */}
      <Box sx={{ mt: "1rem" }}>
        <Typography
          component="h1"
          sx={{
            fontSize: "18px",
            color: "#161616",
            fontWeight: "700",
            p: 0,
            m: 0,
          }}
        >
          تفضيلات الإشعارات
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#384250",
            mt: ".2rem",
          }}
        >
          اختر كيف ومتى تريد استلام الإشعارات
        </Typography>
      </Box>

      {/* الأقسام */}
      <Section title="قنوات الإشعارات" items={notificationChannels} />
      <Section title="أنواع الإشعارات" items={notificationTypes} />
    </Box>
  );
}
