import { IDateTime } from "@/types/dateTime.type";

export interface IHallReservation {
  id: number;
  hall: { id: string; name: string };
  reserved_at: IDateTime;
  people_count: number;
  reason: string;
  status: {
    label: string;
    value: string;
  };
  created_at: IDateTime;
}

export interface IHallReservationForm {
  hall_id: string;
  reserved_at: {
    date: Date;
    time: Date;
  };
  people_count: number;
  reason: string;
}
