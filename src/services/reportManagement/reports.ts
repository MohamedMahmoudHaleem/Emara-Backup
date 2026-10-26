import { TExportFormat } from "@/Components/ExportMenuButton";
import { delRequest, getRequest } from "@/utils/connection/network";

const reportsAPI = "manager/reports";

export const getReportsService = async ({
  page,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: reportsAPI,
    query: { page, q, ...filters },
  });
};

// TODO: confirm the delete and export endpoints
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
