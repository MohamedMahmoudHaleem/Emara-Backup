import { getRequest, putRequest } from "@utils/connection/network";

const notificationApi = "notifications";

export const getNotificationsData = async ({ page }: { page: number }) => {
  const data = await getRequest({
    endPoint: notificationApi,
    query: { page },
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
    endPoint: `${notificationApi}/${id}/${isRead ? "unread" : "read"}`,
  });
