import { getDefinitionEmployeeService } from "@/services/definitionEmployee";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import DefinitionFileCard from "./DefinitionFileCard";

export default function DefinitionEmployee() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-definition-employee-data"],
    queryFn: async () => {
      const res = await getDefinitionEmployeeService();
      return res?.data || [];
    },
  });

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Typography sx={{ textAlign: "center", color: "red", mt: 3 }}>
        حصل خطأ أثناء تحميل البيانات.
      </Typography>
    );
  }

  return (
    <Box>
      <Typography
        component="h4"
        sx={{
          fontWeight: 700,
          fontSize: "20px",
          mb: 2,
        }}
      >
        تعريف الموظف
      </Typography>

      <Grid container spacing={2.5}>
        {data?.length > 0 ? (
          data.map((doc: any, index: number) => (
            <Grid key={index} size={12}>
              <DefinitionFileCard file={doc} />
            </Grid>
          ))
        ) : (
          <Typography sx={{ textAlign: "center", width: "100%", mt: 3 }}>
            لا توجد بيانات لعرضها.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}
