import { getFunctionalDataService } from "@/services/FunctionalData";
import {
  Box,

  Grid,

  Typography,
  CircularProgress,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import CardDownloadFile from "./CardDownloadFile";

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
    <Box>
      <Box sx={{ mt: 2, mb: 0, display: "flex", gap: "1rem" }}>
        <Box
          sx={{
            bgcolor: "bg.secondary",
            width: "40px",
            height: "40px",
            borderRadius: "100px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            style={{ marginTop: ".3rem" }}
            src={`/assets/images/icons/note.svg`}
            alt=""
          />
        </Box>
        <Box>
          <Typography
            component="h4"
            sx={{
              fontWeight: 700,
              fontSize: "18px",
              color: "#161616",
              mb: 1,
            }}
          >
            الوثائق
          </Typography>
          <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
            الوثائق الخاصة بالموظف
          </Typography>
        </Box>
      </Box>

      {/* ------------------------------------------------------------------ */}
      <Grid container spacing={2}>
        {data?.length > 0 ? (
          data.map((doc: any) => (
            <Grid key={doc.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <CardDownloadFile fileName={doc.file_name} url={doc.url} />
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
