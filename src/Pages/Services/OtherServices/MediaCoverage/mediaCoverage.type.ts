import { IActions } from "@/types/actions.type";
import { IDateTime } from "@/types/dateTime.type";

export type TMediaCoverage = {
  id?: number;
  coverage_at: IDateTime;
  created_at: IDateTime;
  number_of_people: number;
  reason_for_coverage: string;
  actions: IActions;
};

export type TMediaCoverageForm = {
  id?: number;
  coverage_at: { date: Date; time: Date };
  number_of_people: number;
  reason_for_coverage: string;
};
