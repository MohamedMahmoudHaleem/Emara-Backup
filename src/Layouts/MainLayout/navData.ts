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

export const navData = (
  abilities: TAbilities,
  tickets: { id: number; title: string }[] = [],
  staticPages: {
    id: number;
    title: string;
    abilities?: { view: boolean };
  }[] = [],
): NavItem[] => [
  { label: "الرئيسية", path: "/", icon: "nav/home.svg" },
  {
    label: "يومية الإمارة",
    path: "/news/emirate",
    icon: "nav/building.svg",
    canView: abilities?.employee?.news_articles?.view_any,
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
          {
            label: "الإجازات",
            path: "/vacations",
            canView: abilities?.leaves?.view_any,
          },
          {
            label: "المهام",
            path: "/tasks",
            canView: abilities?.tasks?.view_any,
          },
        ],
      },
      {
        label: "الطلبات",
        path: "/requests",
        children: [
          {
            label: "بطاقة عمل",
            path: "/work-card",
            canView: abilities?.business_cards?.view_any,
          },
          {
            label: "صيانه",
            path: "/maintenance",
            canView: abilities?.maintenance_requests?.view_any,
          },
          {
            label: "دعم فني",
            path: "/technical-support",
            canView: abilities?.technical_support_requests?.view_any,
          },
          ...tickets.map((ticket) => ({
            label: ticket?.title,
            path: `/tickets/${ticket?.id}`,
          })),
        ],
      },
      {
        label: "خدمات أخرى",
        path: "/other-services",
        children: [
          {
            label: "لقاء وكيل الإمارة",
            path: "/representative-meeting",
            canView: abilities?.deputy_governor_meetings?.view_any,
          },
          {
            label: "التغطية الإعلامية",
            path: "/media-coverage",
            canView: abilities?.media_coverages?.view_any,
          },
          {
            label: "طلب ضيافة",
            path: "/hospitality-request",
            canView: abilities?.hospitality_requests?.view_any,
          },
          {
            label: "طلب حجز قاعة",
            path: "/hall-reservation",
            canView: abilities?.hall_reservation_requests?.view_any,
          },
          {
            label: "صوت الموظف",
            path: "/employee-voice",
            canView:
              abilities?.complaints?.view_any ||
              abilities?.suggestions?.view_any ||
              abilities?.inquiries?.view_any,
          },
          {
            label: "التقويم و الإجتماعات",
            path: "/calendar-meetings",
            canView: abilities?.meetings?.view_any,
          },
          {
            label: "الإستبيانات",
            path: "/questionnaires",
            canView: abilities?.questionnaires?.view_any,
          },
          {
            label: "نماذج الإمارة",
            path: "/emirate-models",
            canView: abilities?.emirate_forms?.view_any,
          },
          {
            label: "بطاقات التهنئة",
            path: "/greeting-cards",
            canView: abilities?.greeting_cards?.view_any,
          },
          {
            label: "تطبيق  WebEx",
            path: "/webex",
            canView: abilities?.webex_meetings?.view_any,
          },
          {
            label: "مشاركة ملفات الإمارة",
            path: "/files",
            canView: abilities?.emirate_shared_files?.view_any,
          },
          {
            label: "ملاحظاتي",
            path: "/notes",
            canView: abilities?.notes?.view_any,
          },
          {
            label: "العروض",
            path: "/offers",
            canView: abilities?.offers?.view_any,
          },
          {
            label: "عيادة الإمارة",
            path: "/clinic-appointments",
            canView: abilities?.clinic_requests?.view_any,
          },
          {
            label: "دليل الهاتف",
            path: "/telephone-directory",
            canView: abilities?.contacts?.view_any,
          },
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
      {
        label: "الادلة الارشادية",
        path: "/evidence",
        canView: abilities?.regulations?.guidelines?.view_any,
      },
      {
        label: "القرارات",
        path: "/decisions",
        canView: abilities?.regulations?.decisions?.view_any,
      },
      {
        label: "التعاميم",
        path: "/circulars",
        canView: abilities?.regulations?.circulars?.view_any,
      },
      {
        label: "السياسات",
        path: "/policies",
        canView: abilities?.regulations?.policies?.view_any,
      },
      {
        label: "القواعد",
        path: "/rules",
        canView: abilities?.regulations?.rules?.view_any,
      },
    ],
  },
  {
    label: "الأدوار والصلاحيات",
    path: "/authorization",
    icon: "permissions.svg",
    children: [
      {
        label: "الأدوار",
        path: "/roles",
        canView: abilities?.authorization?.roles?.view_any,
      },
      {
        label: "الموظفين",
        path: "/employees",
        canView: abilities?.admin?.employees?.view_any,
      },
    ],
  },

  {
    label: "إدارة الوحدات",
    path: "/unit-management",
    icon: "file-settings.svg",
    children: [
      {
        label: "الهيكل التنظيمي",
        path: "/organizational-structure",
        canView: abilities?.departments?.view_any,
      },
      {
        label: "المحتوى",
        path: "/content",
        canView:
          abilities?.manager?.news_articles?.view_any ||
          abilities?.manager?.banners?.view_any ||
          abilities?.manager?.regulations?.guidelines?.view_any ||
          abilities?.manager?.regulations?.decisions?.view_any ||
          abilities?.manager?.regulations?.circulars?.view_any ||
          abilities?.manager?.regulations?.policies?.view_any ||
          abilities?.manager?.regulations?.rules?.view_any ||
          abilities?.manager?.static_pages?.view_any ||
          abilities?.manager?.faqs?.view_any,
      },
      {
        label: "مسارات العمل",
        path: "/workflow",
        canView: abilities?.workflows?.view_any,
      },
      {
        label: "النماذج",
        path: "/forms",
        canView: abilities?.forms?.view_any,
      },
      {
        label: "الملفات",
        path: "/folders",
      },
      {
        label: "إدارة الطلبات",
        path: "/tickets",
        canView: abilities?.manager?.tickets?.view_any,
      },
    ],
  },

  {
    label: "متابعة الطلبات",
    path: "/review-requests",
    icon: "file-settings.svg",
    canView: abilities?.reviewer?.tickets?.view_any,
  },

  ...staticPages.map((page) => ({
    label: page?.title,
    path: `/pages/${page?.id}`,
    canView: page?.abilities?.view,
  })),
];

export type NavAction = {
  label: string;
  icon?: string;
  action?: "logout" | "notification";
  path?: string;
  color?: string;
};

export const accountActions: NavAction[] = [
  {
    label: "تسجيل الخروج",
    icon: "nav/logout.svg",
    action: "logout",
    color: "#B54708",
  },
];

export const navActions: NavItem[] = [
  {
    label: "الإشعارات",
    path: "/notifications",
    icon: "bell.svg",
    type: "notification",
  },
  { label: "الإعدادات", path: "/settings", icon: "nav/settings.svg" },
  { label: "الأسئلة الشائعة", path: "/faq", icon: "nav/question.svg" },
];
