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
          { label: "الإجازات", path: "/vacations" },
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
          { label: " التغطية الإعلامية", path: "/mediaCoverage" },
          { label: "التقويم و الإجتماعات", path: "/calendarMeetings" },
          { label: "نماذج الإمارة", path: "/emirateModels" },
          { label: "بطاقات التهنئة", path: "/greetingCards" },
        ],
      },
    ],
  },
  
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
  { label: "الإشعارات", path: "/notifications", icon: "bell.svg" },
  { label: "الإعدادات", path: "/", icon: "nav/settings.svg" },
  { label: "الأسئلة الشائعة", path: "/", icon: "nav/question.svg" },
  { label: "تسجيل الخروج", path: "/", icon: "nav/logout.svg" },
];
