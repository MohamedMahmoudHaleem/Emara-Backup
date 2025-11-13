"use client";
import { getEnumsService } from "@/services/enums";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";

type TEnums = {
  isError: boolean;
  isLoading: boolean;
  enums: Record<string, any>;
};

export const enumsContext = createContext<TEnums>({
  isError: false,
  enums: {
    questionnaires: {
      questions: {
        type: [],
        option_file_type: [],
      },
    },
    meetings: {
      type: [],
      duration: [],
      reminder: [],
    },
  },
  isLoading: false,
});

export const EnumsContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["showProfile"],
    queryFn: getEnumsService,
    retry: false,
  });

  return (
    <enumsContext.Provider
      value={{
        enums: data?.data,
        isError: isError,
        isLoading: isFetching,
      }}
    >
      {children}
    </enumsContext.Provider>
  );
};

export const useEnums = () => {
  return useContext(enumsContext);
};
