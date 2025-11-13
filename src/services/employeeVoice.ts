import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@/utils/connection/network";

const employeeVoiceApi = "employee-voice";

export const getEmployeeVoiceCountsService = async () => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/counts`,
  });
};

export const getEmployeeVoiceComplaintsService = async ({
  page,
  search,
}: {
  page: number;
  search?: string;
}) => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/complaints`,
    query: {
      page,
      ...(search ? { q: search } : {}),
    },
  });
};

export const createEmployeeVoiceComplaintService = async ({
  payload,
}: {
  payload: FormData;
}) => {
  return await postRequest({
    endPoint: `${employeeVoiceApi}/complaints`,
    body: payload,
  });
};

export const deleteEmployeeVoiceComplaintService = async ({
  id,
}: {
  id: number;
}) => {
  return await delRequest({
    endPoint: `${employeeVoiceApi}/complaints`,
    params: id,
  });
};

export const getEmployeeVoiceComplaintDetailsService = async ({
  id,
}: {
  id: number;
}) => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/complaints`,
    params: id,
  });
};

export const updateEmployeeVoiceComplaintService = async ({
  id,
  payload,
}: {
  id: number;
  payload: FormData;
}) => {
  return await putRequest({
    endPoint: `${employeeVoiceApi}/complaints`,
    params: id,
    body: payload,
  });
};

export const getEmployeeVoiceSuggestionsService = async ({
  page,
  search,
}: {
  page: number;
  search?: string;
}) => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/suggestions`,
    query: {
      page,
      ...(search ? { q: search } : {}),
    },
  });
};

export const createEmployeeVoiceSuggestionService = async ({
  payload,
}: {
  payload: FormData;
}) => {
  return await postRequest({
    endPoint: `${employeeVoiceApi}/suggestions`,
    body: payload,
  });
};

export const deleteEmployeeVoiceSuggestionService = async ({
  id,
}: {
  id: number;
}) => {
  return await delRequest({
    endPoint: `${employeeVoiceApi}/suggestions`,
    params: id,
  });
};

export const getEmployeeVoiceSuggestionDetailsService = async ({
  id,
}: {
  id: number;
}) => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/suggestions`,
    params: id,
  });
};

export const updateEmployeeVoiceSuggestionService = async ({
  id,
  payload,
}: {
  id: number;
  payload: FormData;
}) => {
  return await putRequest({
    endPoint: `${employeeVoiceApi}/suggestions`,
    params: id,
    body: payload,
  });
};

export const getEmployeeVoiceInquiriesService = async ({
  page,
  search,
}: {
  page: number;
  search?: string;
}) => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/inquiries`,
    query: {
      page,
      ...(search ? { q: search } : {}),
    },
  });
};

export const createEmployeeVoiceInquiryService = async ({
  payload,
}: {
  payload: {
    title: string;
    type: string;
    description: string;
  };
}) => {
  return await postRequest({
    endPoint: `${employeeVoiceApi}/inquiries`,
    body: payload,
  });
};

export const deleteEmployeeVoiceInquiryService = async ({
  id,
}: {
  id: number;
}) => {
  return await delRequest({
    endPoint: `${employeeVoiceApi}/inquiries`,
    params: id,
  });
};

export const getEmployeeVoiceInquiryDetailsService = async ({
  id,
}: {
  id: number;
}) => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/inquiries`,
    params: id,
  });
};

export const updateEmployeeVoiceInquiryService = async ({
  id,
  payload,
}: {
  id: number;
  payload: {
    title: string;
    type: string;
    description: string;
  };
}) => {
  return await putRequest({
    endPoint: `${employeeVoiceApi}/inquiries`,
    params: id,
    body: payload,
  });
};

