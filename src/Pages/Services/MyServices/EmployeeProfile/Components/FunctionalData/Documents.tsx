import FileCard from "@/Components/FileInput/FileCard";
import { getFunctionalDataService } from "@/services/FunctionalData";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

export default function Documents() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-documents-data"],
    queryFn: async () => {
      const res = await getFunctionalDataService();
      return res?.data?.employment_documents || [];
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
    <Box sx={{ mb: 4 }}>
      <Typography fontWeight={700} sx={{ fontSize: "20px", mb: 2, mt: 2.5 }}>
        الوثائق الخاصة بالموظف
      </Typography>

      <Grid container spacing={2.5}>
        {data?.length > 0 ? (
          data.map((doc: any) => (
            <Grid key={doc.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <FileCard file={doc} />
            </Grid>
          ))
        ) : (
          <Typography sx={{ textAlign: "center", width: "100%", mt: 3 }}>
            لا توجد وثائق متاحة.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}
