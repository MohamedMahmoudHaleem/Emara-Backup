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
    <Box>
      <CustomTable
        emptyState={{
          title: "لا توجد رواتب حتى الآن",
          subtitle: "لم تتم إضافة أي بيانات رواتب بعد",
        }}
        isLoading={isLoading}
        rows={data}
        title="كشف الراتب"
        wrapperSx={{ p: 0, m: 0 }}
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
