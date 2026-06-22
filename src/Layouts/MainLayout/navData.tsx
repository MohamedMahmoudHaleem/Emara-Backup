import { TAbilities } from "@/Contexts/AbilitiesContext";

export type NavItem =
  | {
      label: string;
      icon?: string;
      path: string;
      children?: never;
      type?: string;
      Icon?: React.ReactNode;
      canView?: boolean;
    }
  | {
      label: string;
      icon?: string;
      children: NavItem[];
      path?: string;
      type?: string;
      Icon?: React.ReactNode;
      canView?: boolean;
    };

export const navData = (abilities: TAbilities): NavItem[] => [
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
          { label: "التغطية الإعلامية", path: "/media-coverage" },
          { label: "طلب ضيافة", path: "/hospitality-request" },
          { label: "طلب حجز قاعة", path: "/hall-reservation" },
          { label: "صوت الموظف", path: "/employee-voice" },
          { label: "التقويم و الإجتماعات", path: "/calendar-meetings" },
          { label: "الإستبيانات", path: "/questionnaires" },
          { label: "نماذج الإمارة", path: "/emirate-models" },
          { label: "بطاقات التهنئة", path: "/greeting-cards" },
          { label: "تطبيق  WebEx", path: "/webex" },
          { label: "مشاركة ملفات الإمارة", path: "/files" },
          { label: "ملاحظاتي", path: "/notes" },
          { label: "العروض", path: "/offers" },
          {
            label: "عيادة الإمارة",
            path: "/clinic-appointments",
          },
          { label: "دليل الهاتف", path: "/telephone-directory" },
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
  {
    label: "الأدوار والصلاحيات",
    path: "/roles",
    Icon: (
      <img
        src={`/assets/images/icons/permissions.svg`}
        style={{ maxWidth: "16px" }}
        alt=""
      />
    ),
    canView: abilities?.authorization?.roles?.view_any,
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
