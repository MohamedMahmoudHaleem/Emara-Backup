import { Location } from "react-router-dom";

export type NavBarItem = {
  label: string;
  crumbs: { name: string; path?: string }[];
};

const headerData: Record<string, NavBarItem> = {
  "/": {
    label: "الرئيسية",
    crumbs: [{ name: "الرئيسية" }],
  },
  emirate: {
    label: "يومية الإمارة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "يومية الإمارة و المحافظات" },
    ],
  },

  "employee-profile": {
    label: "الملف التعريفي للموظف",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدماتي" },
      { name: "الملف التعريفي للموظف" },
    ],
  },
  vacations: {
    label: "الإجازات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدماتي" },
      { name: "الإجازات" },
    ],
  },
  tasks: {
    label: "المهام",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدماتي" },
      { name: "المهام" },
    ],
  },

  "work-card": {
    label: "بطاقة عمل",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "الطلبات" },
      { name: "بطاقة عمل" },
    ],
  },
  maintenance: {
    label: "صيانه",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "الطلبات" },
      { name: "صيانة" },
    ],
  },
  "technical-support": {
    label: "دعم فني",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "الطلبات" },
      { name: "دعم فني" },
    ],
  },

  "representative-meeting": {
    label: "لقاء وكيل الإمارة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "حدمات أخري" },
      { name: "لقاء وكيل الإمارة" },
    ],
  },
  "media-coverage": {
    label: "التغطية الإعلامية",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "التغطية الإعلامية" },
    ],
  },
  "hospitality-request": {
    label: "طلب ضيافة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "طلب ضيافة" },
    ],
  },
  "hall-reservation": {
    label: "طلب حجز قاعة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "حدمات أخري" },
      { name: "طلب حجز قاعة" },
    ],
  },
  "employee-voice": {
    label: "صوت الموظف",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "صوت الموظف" },
    ],
  },

  complain: {
    label: "الشكاوي",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "صوت الموظف", path: "/services/other-services/employee-voice" },
      { name: "الشكاوي" },
    ],
  },
  suggestions: {
    label: "الإقتراحات و المبادرات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "صوت الموظف", path: "/services/other-services/employee-voice" },
      { name: "الإقتراحات و المبادرات" },
    ],
  },
  inquiries: {
    label: "الإستفسارات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "صوت الموظف", path: "/services/other-services/employee-voice" },
      { name: "الإستفسارات" },
    ],
  },

  "calendar-meetings": {
    label: "التقويم و الإجتماعات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "التقويم و الإجتماعات" },
    ],
  },
  questionnaires: {
    label: "الإستبيانات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "الإستبيانات" },
    ],
  },
  "emirate-models": {
    label: "نماذج الإمارة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "نماذج الإمارة" },
    ],
  },
  "greeting-cards": {
    label: "بطاقات التهنئة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "بطاقات التهنئة" },
    ],
  },
  webex: {
    label: "تطبيق  WebEx",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "تطبيق WebEx" },
    ],
  },
  files: {
    label: "مشاركة ملفات الإمارة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "مشاركة ملفات الإمارة" },
    ],
  },
  notes: {
    label: "ملاحظاتي",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "الملاحظات" },
    ],
  },
  offers: {
    label: "العروض",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "العروض" },
    ],
  },
  "clinic-appointments": {
    label: "عيادة الإمارة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "حدمات أخري" },
      { name: "عيادة الإمارة" },
    ],
  },
  "telephone-directory": {
    label: "دليل الهاتف",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الخدمات" },
      { name: "خدمات أخرى" },
      { name: "دليل الهاتف" },
    ],
  },

  business: {
    label: "الأعمال",
    crumbs: [{ name: "الرئيسية", path: "/" }, { name: "الأعمال" }],
  },

  "text-messages": {
    label: "الرسائل النصية",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأعمال", path: "/business" },
      { name: "الرسائل النصية" },
    ],
  },
  archive: {
    label: "الأرشفة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأعمال", path: "/business" },
      { name: "الأرشفة" },
    ],
  },

  evidence: {
    label: "الادلة الارشادية",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأدلة و اللوائح" },
      { name: "الأدلة الإرشادية" },
    ],
  },
  decisions: {
    label: "القرارات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأنظمة واللوائح" },
      { name: "القرارات" },
    ],
  },
  circulars: {
    label: "التعاميم",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأنظمة واللوائح" },
      { name: "التعاميم" },
    ],
  },
  policies: {
    label: "السياسات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأنظمة واللوائح" },
      { name: "السياسات" },
    ],
  },
  rules: {
    label: "القواعد",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأنظمة واللوائح" },
      { name: "القواعد" },
    ],
  },

  roles: {
    label: "الأدوار",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأدوار والصلاحيات" },
      { name: "الأدوار" },
    ],
  },
  employees: {
    label: "الموظفين",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأدوار والصلاحيات" },
      { name: "الموظفين" },
    ],
  },
  "temporary-roles": {
    label: "صلاحيات الموظف المؤقتة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "الأدوار والصلاحيات" },
      { name: "الموظفون", path: "/authorization/employees" },
      { name: "الصلاحيات المؤقتة للموظف" },
    ],
  },
  "organizational-structure": {
    label: "الهيكل التنظيمي",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "الهيكل التنظيمي" },
    ],
  },

  forms: {
    label: "النماذج",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "النماذج" },
    ],
  },

  workflow: {
    label: "مسارات العمل",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "مسارات العمل" },
    ],
  },

  tickets: {
    label: "إدارة الطلبات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "إدارة الطلبات" },
    ],
  },

  content: {
    label: "المحتوى",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى" },
    ],
  },

  "news-content": {
    label: "يومية الإمارة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "يومية الإمارة" },
    ],
  },

  folders: {
    label: "الملفات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "الملفات" },
    ],
  },

  "banner-content": {
    label: "البانرات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "البانرات" },
    ],
  },

  "guidelines-content": {
    label: "الأدلة الإرشادية",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "الأدلة الإرشادية" },
    ],
  },

  "decisions-content": {
    label: "القرارات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "القرارات" },
    ],
  },

  "circulars-content": {
    label: "التعميمات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "التعميمات" },
    ],
  },

  "policies-content": {
    label: "السياسات",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "السياسات" },
    ],
  },

  "rules-content": {
    label: "القواعد",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "القواعد" },
    ],
  },

  "faq-content": {
    label: "الأسئلة الشائعة",
    crumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "إدارة الوحدات" },
      { name: "المحتوى", path: "/unit-management/content" },
      { name: "الأسئلة الشائعة" },
    ],
  },

  "review-requests": {
    label: "متابعة الطلبات",
    crumbs: [{ name: "الرئيسية", path: "/" }, { name: "متابعة الطلبات" }],
  },

  notifications: {
    label: "الإشعارات",
    crumbs: [{ name: "الرئيسية", path: "/" }, { name: "الإشعارات" }],
  },
  settings: {
    label: "الإعدادات",
    crumbs: [{ name: "الرئيسية", path: "/" }, { name: "الإعدادات" }],
  },
  faq: {
    label: "الأسئلة الشائعة",
    crumbs: [{ name: "الرئيسية", path: "/" }, { name: "الأسئلة الشائعة" }],
  },
};

const hasSubPages: string[] = [
  "roles",
  "organizational-structure",
  "questionnaires",
  "forms",
  "workflow",
  "folders",
];

const subPagesData: Record<string, Record<string, NavBarItem>> = {
  folders: {
    show: {
      label: "الملفات",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "إدارة الوحدات" },
        { name: "الملفات", path: "/unit-management/folders" },
      ],
    },
  },
  workflow: {
    create: {
      label: "مسارات العمل",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "إدارة الوحدات" },
        { name: "مسارات العمل" },
        { name: "إضافة مسار جديد" },
      ],
    },
  },
  forms: {
    create: {
      label: "إضافة نموذج جديد",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "إدارة الوحدات" },
        { name: "النماذج" },
        { name: "إضافة نموذج جديد" },
      ],
    },
    show: {
      label: "عرض النموذج",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "إدارة الوحدات" },
        { name: "النماذج" },
        { name: "عرض النموذج" },
      ],
    },
    edit: {
      label: "تعديل النموذج",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "إدارة الوحدات" },
        { name: "النماذج" },
        { name: "تعديل النموذج" },
      ],
    },
  },
  questionnaires: {
    create: {
      label: "إنشاء استبيان",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "الخدمات" },
        { name: "خدمات أخرى" },
        {
          name: "الإستبيانات",
          path: "/services/other-services/questionnaires",
        },
        { name: "إنشاء استبيان" },
      ],
    },
  },
  "organizational-structure": {
    show: {
      label: "الهيكل التنظيمي",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "إدارة الوحدات" },
        {
          name: "الهيكل التنظيمي",
          path: "/unit-management/organizational-structure",
        },
        { name: "عرض الإدارة" },
      ],
    },
  },
  roles: {
    create: {
      label: "إضافة دور جديد",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "الأدوار والصلاحيات", path: "/authorization/roles" },
        { name: "إضافة دور جديد" },
      ],
    },
    show: {
      label: "عرض الدور",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "الأدوار والصلاحيات", path: "/authorization/roles" },
        { name: "عرض الدور" },
      ],
    },
    edit: {
      label: "تعديل الدور",
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "الأدوار والصلاحيات", path: "/authorization/roles" },
        { name: "تعديل الدور" },
      ],
    },
  },
};

const withFoldersTrail = (location: Location): NavBarItem => {
  const { label, crumbs } = subPagesData.folders.show;
  const trail: { id: number; name: string }[] = location?.state?.trail ?? [];

  return {
    label,
    crumbs: [
      ...crumbs,
      ...trail.map((folder, index) => ({
        name: folder.name,
        path:
          index < trail.length - 1
            ? `/unit-management/folders/${folder.id}`
            : undefined,
      })),
    ],
  };
};

const getTicketsData = (
  tickets: { id: number; title: string }[],
): Record<string, NavBarItem> => {
  return tickets.reduce<Record<string, NavBarItem>>((data, ticket) => {
    data[String(ticket?.id)] = {
      label: ticket?.title,
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: "الخدمات" },
        { name: "الطلبات" },
        { name: ticket?.title },
      ],
    };

    return data;
  }, {});
};

const getStaticPagesData = (
  staticPages: { id: number; title: string }[],
): Record<string, NavBarItem> => {
  return staticPages.reduce<Record<string, NavBarItem>>((data, page) => {
    data[String(page?.id)] = {
      label: page?.title,
      crumbs: [
        { name: "الرئيسية", path: "/" },
        { name: page?.title },
      ],
    };

    return data;
  }, {});
};

export const getNavBarData = (
  location: Location,
  tickets: { id: number; title: string }[] = [],
  staticPages: { id: number; title: string }[] = [],
): NavBarItem | undefined => {
  const path = location?.pathname;

  let key: string = path === "/" ? "/" : (path?.split("/")?.at(-1) ?? "");
  const parentKey: string = path?.split("/")?.at(-2) ?? "";

  if (parentKey === "tickets") {
    return getTicketsData(tickets)[key];
  }

  if (parentKey === "pages") {
    return getStaticPagesData(staticPages)[key];
  }

  if (hasSubPages?.includes(parentKey)) {
    if (Number(key)) key = "show";
    if (location?.search?.includes("edit")) key = "edit";

    if (parentKey === "folders") return withFoldersTrail(location);

    return subPagesData[parentKey][key];
  }

  return headerData[key];
};
