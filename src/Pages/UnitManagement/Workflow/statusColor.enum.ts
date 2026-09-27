export type StepColor =
  | "info"
  | "warning"
  | "danger"
  | "success"
  | "default"
  | "transparent";

export const STEP_COLORS: Record<
  StepColor,
  {
    bgColor: string;
    color: string;
    borderColor: string;
  }
> = {
  info: {
    bgColor: "#E8F4FD",
    color: "#1849A9",
    borderColor: "#B2DDFF",
  },
  warning: {
    bgColor: "#FFF8E1",
    color: "#93370D",
    borderColor: "#FEDF89",
  },
  danger: {
    bgColor: "#FEF3F2",
    color: "#912018",
    borderColor: "#912018",
  },
  success: {
    bgColor: "#ECFDF3",
    color: "#085D3A",
    borderColor: "#ABEFC6",
  },
  default: {
    bgColor: "#F9FAFB",
    color: "#1F2A37",
    borderColor: "#E5E7EB",
  },
  transparent: {
    bgColor: "transparent",
    color: "transparent",
    borderColor: "transparent",
  },
};
