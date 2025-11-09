import { getFunctionalDataService } from "@/services/FunctionalData";
import {
  Box,
  Card,
  Grid,
  IconButton,
  Typography,
  CircularProgress,
} from "@mui/material";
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
              <Card
                sx={{
                  bgcolor: "bg.secondary",
                  borderRadius: "8px",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  border: "1px solid #E5E7EB",
                  "&:hover": {
                    bgcolor: "#F3F4F6",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                  },
                }}
              >
                <img
                  src={"/assets/images/icons/doc-preview.svg"}
                  alt="PDF"
                />
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    mt: ".5rem",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: ".2rem",
                    }}
                  >
                    <img
                      src={"/assets/images/icons/document.svg"}
                      alt="PDF"
                      style={{ width: "16px", height: "16px" }}
                    />
                    <Typography
                      component="h5"
                      sx={{
                        fontWeight: 600,
                        fontSize: "16px",
                        color: "#161616",
                        m: 0,
                      }}
                    >
                      {doc.file_name}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", mt: 1 }}>
                    {/* عرض الملف */}
                    <IconButton
                      size="small"
                      sx={{ color: "#384250" }}
                      onClick={() => window.open(doc.url, "_blank")}
                    >
                      <img
                        src={"/assets/images/icons/eye.svg"}
                        alt="عرض"
                        style={{ width: "16px", height: "16px" }}
                      />
                    </IconButton>

                    {/* تحميل الملف */}
                    {/* تحميل الملف في تاب جديدة */}
                    <IconButton
                      size="small"
                      sx={{ color: "#384250" }}
                      onClick={() => window.open(doc.url, "_blank")}
                    >
                      <img
                        src={"/assets/images/icons/download.svg"}
                        alt="تحميل"
                        style={{ width: "16px", height: "16px" }}
                      />
                    </IconButton>
                  </Box>
                </Box>
              </Card>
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
