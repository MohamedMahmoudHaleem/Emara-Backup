import { getDefinitionEmployeeService } from "@/services/definitionEmployee";
import {
  Box,
  Card,
  Grid,
  IconButton,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";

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
      <Box sx={{ mt: 2, mb: 0, display: "flex", gap: "1rem" }}>
        <Box
          sx={{
            bgcolor: "#F9FAFB",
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
            تعريف الموظف
          </Typography>
          <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
            يمكنك تحميل تعريفك الوظيفي والاطلاع عليه بسهولة
          </Typography>
        </Box>
      </Box>

      {/* ------------------------------------------------------------------ */}
      <Grid container spacing={2}>
        {data?.length > 0 ? (
          data.map((doc: any, index: number) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  bgcolor: "#F9FAFB",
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
                      {doc.file_name || "تعريف_الموظف.pdf"}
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

                    {/* تحميل الملف مباشرة */}
                    <IconButton
                      size="small"
                      sx={{ color: "#384250" }}
                      onClick={() => {
                        const link = document.createElement("a");
                        link.href = doc.url;
                        link.download = doc.file_name || "تعريف_الموظف.pdf";
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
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
            لا توجد بيانات لعرضها.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}
