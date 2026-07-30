import { getRequest, putRequest } from "@utils/connection/network";

const notificationApi = "notifications";

export const getNotificationsData = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: notificationApi,
    query: {
      page,
      q,
      ...filters,
    },
  });
  return data;
};

export const toggleReadStatus = async ({
  id,
  isRead,
}: {
  id: string;
  isRead: boolean;
}) =>
  putRequest({
    endPoint: notificationApi,
    params: id + (isRead ? "/unread" : "/read"),
  });

export const readAllNotificationsService = async () =>
  putRequest({
    endPoint: notificationApi,
    params: "read-all",
  });

export const getUnreadNotificationsCountService = async () => {
  const data = await getRequest({
    endPoint: notificationApi,
    params: "unread-count",
  });
  return data;
};