import { useSettings } from "@/Contexts/SettingsContext";
import { editSettingsService } from "@/services/settings";
import useToaster from "@/utils/hooks/useSnackbar";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext } from "react";
import { TSettings } from "../../../types/settings.type";

type TSettingsProps = {
  isError: boolean;
  isLoading: boolean;
  settings: { [key in keyof TSettings]?: TSettings[key] };
  updateSettings: ({
    key,
    value,
  }: {
    key: keyof TSettings;
    value: boolean | number;
  }) => void;
  isUpdating: boolean;
};

export const editSettingsContext = createContext<TSettingsProps>({
  isError: false,
  settings: {},
  isLoading: false,
  updateSettings: () => {},
  isUpdating: false,
});

export const EditSettingsContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { settings, isError, isLoading } = useSettings();

  const { mutate, isPending } = useMutation({
    mutationFn: editSettingsService,
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-settings"] });
        toast.success({
          title: "تم التغيير بنجاح",
          msg: "تم التغيير بنجاح",
        });
      } else {
        toast.error(data?.message || "حدث خطأ أثناء التغيير");
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ أثناء التغيير" });
    },
  });

  return (
    <editSettingsContext.Provider
      value={{
        settings,
        isError,
        isLoading,
        updateSettings: mutate,
        isUpdating: isPending,
      }}
    >
      {children}
    </editSettingsContext.Provider>
  );
};

export const useEditSettings = () => {
  return useContext(editSettingsContext);
};
