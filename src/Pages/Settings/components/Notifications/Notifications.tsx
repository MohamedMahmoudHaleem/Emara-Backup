import { Box, Typography } from "@mui/material";
import NotificationSection from "./NotificationSection";
import { INotificationItem } from "./types/notification.type";

// 👇 نعرف النوع الصحيح لكل عنصر

export default function Notifications() {
  const notificationChannels: INotificationItem[] = [
    {
      icon: "/assets/images/icons/mail.svg",
      title: "إشعارات البريد الإلكتروني",
      desc: "استلام الإشعارات عبر البريد الإلكتروني",
      key: "notifications.channels.email",
    },
    {
      icon: "/assets/images/icons/phone-smart.svg",
      title: "إشعارات رسائل SMS",
      desc: "استلام تنبيهات عبر الرسائل النصية",
      key: "notifications.channels.sms",
    },
    {
      icon: "/assets/images/icons/smart.svg",
      title: "إشعارات النظام",
      desc: "عرض إشعارات النظام",
      key: "notifications.channels.system",
    },
    {
      icon: "/assets/images/icons/volume.svg",
      title: "الأصوات والتنبيهات",
      desc: "تشغيل صوت عند وصول إشعار جديد",
      key: "notifications.channels.sound",
    },
  ];

  const notificationTypes: INotificationItem[] = [
    {
      icon: "/assets/images/icons/calendar.svg",
      title: "الإجازات",
      desc: "موافقات ورفض طلبات الإجازة",
      key: "notifications.types.leaves",
    },
    {
      icon: "/assets/images/icons/video.svg",
      title: "الاجتماعات",
      desc: "مواعيد وتفاصيل الاجتماعات",
      key: "notifications.types.meetings",
    },
    {
      icon: "/assets/images/icons/Settings-key.svg",
      title: "الصيانة والدعم الفني",
      desc: "موافقات ورفض طلبات الصيانة والدعم الفني",
      key: "notifications.types.maintenance_and_technical_support",
    },
    // {
    //   icon: "/assets/images/icons/resources-add.svg",
    //   title: "الموارد",
    //   desc: "موافقات ورفض طلبات تسجيل الموارد",
    //   key: "",
    // },
    {
      icon: "/assets/images/icons/news.svg",
      title: "التغطية الإعلامية",
      desc: "الأخبار ومواعيد الأنشطة والفعاليات داخل الإدارة",
      key: "notifications.types.media_coverages",
    },
    {
      icon: "/assets/images/icons/offers.svg",
      title: "العروض",
      desc: "العروض والخصومات التي نوفرها للإدارة",
      key: "notifications.types.offers",
    },
  ];

  return (
    <Box>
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

      <NotificationSection
        title="قنوات الإشعارات"
        items={notificationChannels}
      />
      <NotificationSection title="أنواع الإشعارات" items={notificationTypes} />
    </Box>
  );
}
