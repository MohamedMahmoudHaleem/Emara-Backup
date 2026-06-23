import CustomTable from "@/Components/CustomTable/CustomTable";
import ExportButton from "@/Components/ExportButton";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { exportSalariesService, getSalariesService } from "@/services/salaries";

import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

export default function Salaries() {
  const { data, isLoading } = useQuery({
    queryFn: async () => getSalariesService(),
    queryKey: ["get-salaries"],
  });

  return (
    <Box sx={{ mt: 5 }}>
      <CustomTable
        isLoading={isLoading}
        rows={data}
        title="كشف الراتب"
        columns={[
          { key: "period.year", label: "السنة" },
          { key: "period.month", label: "الشهر" },
          { key: "salary.basic.formatted", label: "الراتب الاساسي" },
          { key: "salary.transport_allowance.formatted", label: "بدل النقل" },
          { key: "salary.gross.formatted", label: "الراتب الإجمالي" },
          { key: "salary.net.formatted", label: "صافي الراتب" },
        ]}
        buttons={
          <AuthorizationBoundary isElement permissions={"salaries.export"}>
            <ExportButton service={() => exportSalariesService()} />
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
