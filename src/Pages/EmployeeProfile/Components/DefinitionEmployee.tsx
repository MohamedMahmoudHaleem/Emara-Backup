import { Box, Card, Grid, IconButton, Typography } from "@mui/material";

export default function DefinitionEmployee() {
  return (
    <>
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
              يُمكنك الاطلاع على بيانات تعريفك الوظيفية{" "}
            </Typography>
          </Box>
        </Box>
        {/* ------------------------------------------------------------------ */}
        <Box>
          <Grid container spacing={2}>
            {[{ name: "تعريف الموظف" }].map((doc, index) => (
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
                  <img src={"/assets/images/icons/doc-preview.svg"} alt="PDF" />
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
                        {doc.name}.PDF
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", mt: 1 }}>
                      <IconButton size="small" sx={{ color: "#384250" }}>
                        <img
                          src={"/assets/images/icons/eye.svg"}
                          alt="PDF"
                          style={{ width: "16px", height: "16px" }}
                        />{" "}
                      </IconButton>
                      <IconButton size="small" sx={{ color: "#384250" }}>
                        <img
                          src={"/assets/images/icons/download.svg"}
                          alt="PDF"
                          style={{ width: "16px", height: "16px" }}
                        />{" "}
                      </IconButton>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </>
  );
}
