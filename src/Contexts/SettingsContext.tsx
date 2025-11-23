import { getSettingsService } from "@/services/settings";
import { TSettings } from "@/types/settings.type";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";

type TSettingsProps = {
  isError: boolean;
  isLoading: boolean;
  settings: { [key in keyof TSettings]?: TSettings[key] };
};

export const settingsContext = createContext<TSettingsProps>({
  isError: false,
  settings: {},
  isLoading: false,
});

export const SettingsContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const token = localStorage.getItem("token");
  const { data, isError, isPending } = useQuery({
    queryKey: ["get-settings"],
    queryFn: getSettingsService,
    retry: false,
    enabled: !!token,
  });

  return (
    <settingsContext.Provider
      value={{
        settings: data?.data,
        isError: isError,
        isLoading: isPending,
      }}
    >
      {children}
    </settingsContext.Provider>
  );
};

export const useSettings = () => {
  return useContext(settingsContext);
};
