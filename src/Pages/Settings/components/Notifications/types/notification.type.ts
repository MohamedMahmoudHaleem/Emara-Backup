import { TSettings } from "@/types/settings.type";

export interface INotificationItem {
  icon: string;
  title: string;
  desc: string;
  key: keyof TSettings;
}
