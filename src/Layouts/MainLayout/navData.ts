export type NavItem =
  | {
      label: string;
      icon?: string;
      path: string;
      children?: never;
    }
  | {
      label: string;
      icon?: string;
      children: NavItem[];
      path?: never;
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
    children: [
      {
        label: "خدماتي",
        children: [
          { label: "الملف التعريفي للموظف", path: "/employee-profile" },
          { label: "المهام", path: "/tasks" },
        ],
      },
      {
        label: "الطلبات",
        children: [
          { label: "بطاقة عمل", path: "/working-card" },
          { label: "صيانه", path: "/maintenance" },
          { label: "دعم فني", path: "/technical-support" },
        ],
      },
      {
        label: "خدمات أخرى",

        children: [
          {
            label: "لقاء وكيل الإمارة",
            path: "/emirateRepresentativeMeeting",
          },
          { label: "مشاركة ملفات الإمارة", path: "/files" },
        ],
      },
    ],
  },

  // { label: "الطلبات", path: "/requests", children: [{ label: "بطاقة عمل", path: "/work-card" }] },
  {
    label: "الأعمال",
    icon: "nav/suit-case.svg",
    children: [
      { label: "تسهيل الموارد", path: "/facilitating-resources" },
      { label: "الرسائل النصية", path: "/text-messages" },
    ],
  },
  { label: "التعاميم", path: "/general", icon: "nav/mic.svg" },
];

export const navActions: NavItem[] = [
  { label: "الإشعارات", path: "/", icon: "bell.svg" },
  { label: "الإعدادات", path: "/", icon: "nav/settings.svg" },
  { label: "الأسئلة الشائعة", path: "/", icon: "nav/question.svg" },
  { label: "تسجيل الخروج", path: "/", icon: "nav/logout.svg" },
];
