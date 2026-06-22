import RenderFallback from "@/Components/RenderFallback";
import { getAbilitiesService } from "@/services/authorization";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";

export type TAbilities = Record<string, any>;

type TAbilitiesProps = {
  abilities: TAbilities;
  isError: boolean;
  isLoading: boolean;
};

export const abilitiesContext = createContext<TAbilitiesProps>({
  abilities: {},
  isError: false,
  isLoading: false,
});

export const AbilitiesContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const token = localStorage.getItem("token");

  const { data, isError, isPending } = useQuery({
    queryKey: ["get-abilities"],
    queryFn: getAbilitiesService,
    retry: false,
    enabled: !!token,
  });

  return (
    <abilitiesContext.Provider
      value={{
        abilities: data,
        isError,
        isLoading: isPending,
      }}
    >
      {isPending ? <RenderFallback /> : children}
    </abilitiesContext.Provider>
  );
};

export const useAbilities = () => {
  return useContext(abilitiesContext);
};
