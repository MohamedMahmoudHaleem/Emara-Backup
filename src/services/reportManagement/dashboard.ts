import { TExportFormat } from "@/Components/ExportMenuButton";
import { IChartItem } from "@/types/chart.type";
import { getRequest } from "@/utils/connection/network";
import { IChartsParams } from "../dashboard";

const dashboardAPI = "manager/dashboard";

export interface IDashboardSummary {
  total_requests: number;
  total_services: number;
  total_departments: number;
  total_users: number;
}

export interface IRequestsStatus {
  total: number;
  open: number;
  open_percentage: number;
  closed: number;
  closed_percentage: number;
}

type TTopChartParams = IChartsParams & { limit?: number };

export const getDashboardSummaryService = async (): Promise<IDashboardSummary> => {
  const { data } = await getRequest({
    endPoint: dashboardAPI,
    params: "summary",
  });
  return data;
};

export const getCompletedRequestsChartService = async ({
  period,
}: IChartsParams): Promise<IChartItem[]> => {
  const { data } = await getRequest({
    endPoint: dashboardAPI,
    params: "charts/completed-requests",
    query: { period },
  });
  return data;
};

export const getRequestsStatusChartService = async ({
  period,
}: IChartsParams): Promise<IRequestsStatus> => {
  const { data } = await getRequest({
    endPoint: dashboardAPI,
    params: "charts/requests-status",
    query: { period },
  });
  return data;
};

export const getTopOfferingsChartService = async ({
  period,
  limit = 10,
}: TTopChartParams): Promise<IChartItem[]> => {
  const { data } = await getRequest({
    endPoint: dashboardAPI,
    params: "charts/top-offerings",
    query: { period, limit },
  });
  return data;
};

export const getTopPagesChartService = async ({
  period,
  limit = 10,
}: TTopChartParams): Promise<IChartItem[]> => {
  const { data } = await getRequest({
    endPoint: dashboardAPI,
    params: "charts/top-pages",
    query: { period, limit },
  });
  return data;
};

export const exportDashboardService = async ({
  format,
  period,
}: IChartsParams & { format: TExportFormat }): Promise<Blob> => {
  return await getRequest({
    endPoint: dashboardAPI,
    params: "export",
    options: { responseType: "blob" },
    query: { format, period },
  });
};
