import { useEcho } from "@laravel/echo-react";
import { useQueryClient } from "@tanstack/react-query";
import { useNotificationSound } from "./useNotificationSound";

const useNotificationSocket = () => {
  const queryClient = useQueryClient();
  const playSound = useNotificationSound();

  useEcho(`channel`, "event", (event: any) => {
    console.log("Notification received:", event?.message);
    queryClient.invalidateQueries({
      queryKey: ["get-getNotificationsData"],
    });
    playSound();
  });
};

export default useNotificationSocket;
