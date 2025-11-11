export type THospitalityRequest = {
  id?: string;
  requestNumber?: string;
  // date?: {
  //   timestamp: number;
  //   string: string;
  //   human: string;
  //   date: string;
  // };
  hospitality_time?: string;
  reserved_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };

  time?: string;
  number_of_people?: number;
  reason_for_hospitality?: string;
  status?: { label: string; value: string };
  created_at?: { human: string };
};

export type THospitalityRequestForm = {
  id?: string;
  requestNumber?: string;
  reserved_at: Date;
  // date: Date | null;
  hospitality_time: string;
  number_of_people: number;
  status?: { label: string; value: string };
  reason_for_hospitality: string;
};
