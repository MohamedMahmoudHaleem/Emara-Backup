export type THospitalityRequest = {
  id?: string;
  requestNumber?: string;
  hospitality_date?: string;
  hospitality_time?: string;
  number_of_people?: number;
  reason_for_hospitality?: string;
  status?: { label: string; value: string };
  created_at?: { human: string };
};

export type THospitalityRequestForm = {
  id?: string;
  requestNumber?: string;
  hospitality_date: string;
  hospitality_time: Date | null;
  number_of_people: number;
  status?: { label: string; value: string };
  reason_for_hospitality: string;
};
