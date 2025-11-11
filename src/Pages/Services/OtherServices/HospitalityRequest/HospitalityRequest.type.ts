export type THospitalityRequest = {
  id?: string;
  requestNumber?: string;
  reserved_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
  number_of_people?: number;
  reason_for_hospitality?: string;
  status?: { label: string; value: string };
  created_at?: { human: string };
};

export type THospitalityRequestForm = {
  id?: string;
  requestNumber?: string;
  reserved_at: {
    date: Date;
    time: Date;
  };
  "reserved_at.date"?: Date;
  "reserved_at.time"?: Date;
  number_of_people: number;
  status?: { label: string; value: string };
  reason_for_hospitality: string;
};
