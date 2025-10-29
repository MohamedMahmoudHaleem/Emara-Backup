export type NavItem =
  | {
      label: string;
      icon?: string;
      path: string;
      children?: never;
      onClick?: never;
    }
  | {
      label: string;
      icon?: string;
      children: NavItem[];
      path?: string;
      onClick?: never;
    };

export const navData: NavItem[] = [
  { label: "الرئيسية", path: "/", icon: "nav/home.svg" },
  {
    label: "يومية الإمارة و المحافظات",
    path: "/news",
    icon: "nav/building.svg",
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
          { label: "التغطية الإعلامية", path: "/media-coverage" },
          { label: "التقويم و الإجتماعات", path: "/calendar-meetings" },
          { label: "نماذج الإمارة", path: "/emirate-models" },
          { label: "بطاقات التهنئة", path: "/greeting-cards" },
          { label: "مشاركة ملفات الإمارة", path: "/files" },
          { label: "الملاحظات", path: "/notes" },
          { label: "صوت الموظف", path: "/employee-voice" },
          { label: "دليل الهاتف", path: "/telephone-directory" },
          { label: "تطبيق  WebEx", path: "/webExApp" },
          { label: "العروض", path: "/offers" },
          { label: "تطبيق  WebEx", path: "/webex" },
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
      // { label: "القرارات", path: "" },
      // { label: "التعاميم", path: "" },
      // { label: "السياسات", path: "" },
      // { label: "القواعد", path: "" },
    ],
  },
  { label: "التعاميم", path: "/general", icon: "nav/mic.svg" },
];

export type NavAction =
  | NavItem
  | {
      label: string;
      icon?: string;
      onClick: (func: () => void) => () => void;
      children?: never;
      path?: never;
    };

export const navActions: NavAction[] = [
  { label: "الإشعارات", path: "/notifications", icon: "bell.svg" },
  { label: "الإعدادات", path: "/", icon: "nav/settings.svg" },
  { label: "الأسئلة الشائعة", path: "/faq", icon: "nav/question.svg" },
  {
    label: "تسجيل الخروج",
    icon: "nav/logout.svg",
    onClick: (openLogout) => () => openLogout(),
  },
];
