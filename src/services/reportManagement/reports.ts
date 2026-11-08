import { TExportFormat } from "@/Components/ExportMenuButton";
import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const reportsAPI = "manager/reports";

export const getReportsService = async ({
  page,
  search,
  filters,
}: {
  page?: number;
  search?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: reportsAPI,
    query: { page, search, ...filters },
  });
};

export const createReportService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  return await postRequest({
    endPoint: reportsAPI,
    body: sendData,
  });
};

export const showReportService = async ({ id }: { id: number }) => {
  const { data } = await getRequest({
    endPoint: reportsAPI,
    params: id,
  });
  return data;
};

// TODO: confirm the update endpoint
export const editReportService = async ({
  id,
  sendData,
}: {
  id: number;
  sendData: TBody;
}) => {
  return await putRequest({
    endPoint: reportsAPI,
    params: id,
    body: sendData,
  });
};

// the static columns plus the offering form inputs
export const getReportColumnsService = async ({
  offeringId,
}: {
  offeringId?: number;
}) => {
  const { data } = await getRequest({
    endPoint: reportsAPI,
    params: "columns",
    query: { offering_id: offeringId },
  });
  return data;
};

// the generated report file, in its export format
export const downloadReportService = async ({
  id,
  format,
}: {
  id: number;
  format?: string;
}): Promise<Blob> => {
  return await getRequest({
    endPoint: reportsAPI,
    params: `${id}/download`,
    options: { responseType: "blob" },
    query: { format },
  });
};

// the report shares, the response also has the report_url
export const getReportSharesService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: reportsAPI,
    params: `${id}/shares`,
  });
};

export const shareReportService = async ({
  id,
  sendData,
}: {
  id: number;
  sendData: { user_id: number; permission: string };
}) => {
  return await postRequest({
    endPoint: reportsAPI,
    params: `${id}/shares`,
    body: sendData,
  });
};

export const revokeReportShareService = async ({
  id,
  shareId,
}: {
  id: number;
  shareId: number;
}) => {
  // delRequest returns the axios response, not its body
  const { data } = await delRequest({
    endPoint: reportsAPI,
    params: `${id}/shares/${shareId}`,
  });
  return data;
};

// TODO: confirm the delete endpoint
export const deleteReportService = async ({ id }: { id: number }) => {
  return await delRequest({
    endPoint: reportsAPI,
    params: id,
  });
};

export const exportReportsService = async ({
  format,
  filters,
}: {
  format: TExportFormat;
  filters?: Record<string, any>;
}): Promise<Blob> => {
  return await getRequest({
    endPoint: reportsAPI,
    params: "export",
    options: { responseType: "blob" },
    query: { format, ...filters },
  });
};
