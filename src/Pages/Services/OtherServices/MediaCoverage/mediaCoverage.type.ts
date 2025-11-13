import { IDateTime } from "@/types/dateTime.type";

export type TMediaCoverage = {
  id?: number;
  coverage_at: IDateTime;
  created_at: IDateTime;
  number_of_people: number;
  reason_for_coverage: string;
};

export type TMediaCoverageForm = {
  id?: number;
  coverage_date: Date;
  coverage_time: Date;
  number_of_people: number;
  reason_for_coverage: string;
};
