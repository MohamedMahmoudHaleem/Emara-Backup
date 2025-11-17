import { IDateTime } from "@/types/dateTime.type";

export interface IClinic {
  id: number;
  created_at: IDateTime;
  reserved_at: IDateTime;
  status: {
    label: string;
    value: string;
  };
  reason: string;
}

export interface IClinicForm {
  reserved_at: {
    date: Date;
    time: Date;
  };
  reason: string;
}
