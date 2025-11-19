export type NavItem =
  | {
      label: string;
      icon?: string;
      path: string;
      children?: never;
      type?: string;
    }
  | {
      label: string;
      icon?: string;
      children: NavItem[];
      path?: string;
      type?: string;
    };

export const navData: NavItem[] = [
  { label: "الرئيسية", path: "/", icon: "nav/home.svg" },
  {
    label: "يومية الإمارة و المحافظات",
    path: "/news",
    icon: "nav/building.svg",
    children: [
      {
        label: "يومية الإمارة",
        path: "/emirate",
      },
      {
        label: "يومية المحافظات",
        path: "/governorate",
      },
    ],
  },
  {
    label: "الخدمات",
    icon: "nav/doc.svg",
    path: "/services",
    children: [
      {
        label: "خدماتي",
        path: "/my-services",
        children: [
          { label: "الملف التعريفي للموظف", path: "/employee-profile" },
          { label: "الإجازات", path: "/vacations" },
          { label: "المهام", path: "/tasks" },
        ],
      },
      {
        label: "الطلبات",
        path: "/requests",
        children: [
          { label: "بطاقة عمل", path: "/work-card" },
          { label: "صيانه", path: "/maintenance" },
          { label: "دعم فني", path: "/technical-support" },
        ],
      },
      {
        label: "خدمات أخرى",
        path: "/other-services",
        children: [
          {
            label: "لقاء وكيل الإمارة",
            path: "/representative-meeting",
          },
          {
            label: "عيادة الإمارة",
            path: "/clinic-appointments",
          },
          { label: "التغطية الإعلامية", path: "/media-coverage" },
          { label: "التقويم و الإجتماعات", path: "/calendar-meetings" },
          { label: "الإستبيانات", path: "/questionnaires", },
          { label: "نماذج الإمارة", path: "/emirate-models" },
          { label: "بطاقات التهنئة", path: "/greeting-cards" },
          { label: "مشاركة ملفات الإمارة", path: "/files" },
          { label: "الملاحظات", path: "/notes" },
          { label: "صوت الموظف", path: "/employee-voice" },
          { label: "دليل الهاتف", path: "/telephone-directory" },
          { label: "العروض", path: "/offers" },
          { label: "تطبيق  WebEx", path: "/webex" },
          { label: "طلب حجز قاعة", path: "/hall-reservation" },
          { label: "طلب ضيافة", path: "/hospitality-request" },
        ],
      },
    ],
  },

  {
    label: "الأعمال",
    icon: "nav/suit-case.svg",
    path: "/business",
    // children: [
    //   { label: "تسهيل الموارد", path: "/facilitating-resources" },
    //   { label: "الرسائل النصية", path: "/text-messages" },
    //   { label: "الأرشفة", path: "/archive" },
    // ],
  },
  {
    label: "الأدلة و اللوائح",
    icon: "document.svg",
    path: "/evidence-regulations",
    children: [
      { label: "الادلة الارشادية", path: "/evidence" },
      { label: "القرارات", path: "/decisions" },
      { label: "التعاميم", path: "/circulars" },
      { label: "السياسات", path: "/policies" },
      { label: "القواعد", path: "/rules" },
    ],
  },
];

export type NavAction = {
  label: string;
  icon?: string;
  action?: "logout";
  path?: string;
  color?: string;
};

export const navActions: NavAction[] = [
  { label: "الإشعارات", path: "/notifications", icon: "bell.svg" },
  { label: "الإعدادات", path: "/settings", icon: "nav/settings.svg" },
  { label: "الأسئلة الشائعة", path: "/faq", icon: "nav/question.svg" },
  {
    label: "تسجيل الخروج",
    icon: "nav/logout.svg",
    action: "logout",
    color: "#B54708",
  },
];
