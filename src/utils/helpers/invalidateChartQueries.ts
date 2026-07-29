import { QueryClient } from "@tanstack/react-query";

export const invalidateChartQueries = (
  queryClient: QueryClient,
  moduleName: string,
) => {
  queryClient.invalidateQueries({ queryKey: ["charts", moduleName] });
};
