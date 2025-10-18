import {
  Box,
  Card,
  Grid,
  IconButton,
  LinearProgress,
  TextField,
  Typography,
} from "@mui/material";

export default function FunctionalData() {
  return (
    <>
      <Box>
        <Box sx={{ mt: 2, mb: 2, display: "flex", gap: "1rem" }}>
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
              src={`/assets/images/icons/user.svg`}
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
              البيانات الوظيفية
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              البيانات الشخصية الخاصة بالموظف
            </Typography>
          </Box>
        </Box>
        <Grid container spacing={3}>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              تاريخ التعيين
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="1/08/2011"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              الدرجة الوظيفية
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="السابعة"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              المؤهل
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="بكالوريوس"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              القسم
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="مركز جسر الملك فهد - إمارة المنطقة الشرقية"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              رقم الموظف{" "}
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="EPD-2011-1245"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              الوظيفة
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="مدير قسم"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              تاريخ آخر تعيين
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="1/08/2020"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              المرتبة
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="السابعة"
              variant="outlined"
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 1,
                fontSize: "14px",
                fontWeight: 500,
                color: "#161616",
              }}
            >
              رقم الوظيفة
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="0478852"
              variant="outlined"
            />
          </Grid>
        </Grid>
      </Box>
      <Box sx={{ my: 8 }}>
        <Box sx={{ mt: 2, mb: 2, display: "flex", gap: "1rem" }}>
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
              src={`/assets/images/icons/analytics-up.svg`}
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
              المسار الوظيفي
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              المسار الوظيفي الخاص بالموظف
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            position: "relative",
            pl: { md: 4, xs: 2 },
            mt: 4,
            "&::before": {
              content: '""',
              position: "absolute",
              right: "-24px",
              top: "10px",
              bottom: 0,
              width: "2px",
              bgcolor: "#1B8354",
            },
          }}
        >
          {[
            {
              id: 1,
              title: "مدير القسم الإداري",
              subtitle: "مدير قسم",
              from: "1/08/2021",
              to: "حتى الآن",
              status: "الوظيفة الحالية",
              color: "#085D3A",
              bg: "#DCFCE7",
            },
            {
              id: 2,
              title: "قائد فريق القسم الإداري",
              subtitle: "قائد فريق",
              from: "28/10/2015",
              to: "1/08/2021",
              status: "الوظيفة السابقة",
              color: "#1849A9",
              bg: "#DBEAFE",
            },
            {
              id: 3,
              title: "موظف بالقسم الإداري",
              subtitle: "موظف",
              from: "30/05/2011",
              to: "28/10/2015",
              status: "الوظيفة السابقة",
              color: "#1849A9",
              bg: "#DBEAFE",
            },
          ].map((job, index) => (
            <Box
              key={job.id}
              sx={{
                bgcolor: "#F9FAFB",
                borderRadius: "12px",
                p: 2.5,
                mb: 2.5,
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              {/* الخط الدائري في اليمين */}
              <Box
                sx={{
                  position: "absolute",
                  right: "-31px",
                  top: "2px",
                  width: "16px",
                  height: "16px",
                  bgcolor: "#1B8354",
                  borderRadius: "50%",
                }}
              />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingInlineEnd: "5rem",
                }}
              >
                <Box sx={{ display: "flex", gap: ".5rem" }}>
                  <Box
                    sx={{
                      mt: ".2rem",
                      bgcolor: "#fff",
                      width: "40px",
                      height: "40px",
                      borderRadius: "100px",
                      display: "flex",

                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <img
                      src="/assets/images/icons/briefcase-01.svg"
                      style={{ width: 16, height: 16 }}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "#161616",
                        mb: 0.5,
                      }}
                    >
                      {job.title}
                    </Typography>

                    <Typography sx={{ fontSize: "14px", color: "#6B7280" }}>
                      {job.subtitle}
                    </Typography>
                  </Box>
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      color: "#111",
                      display: "flex",
                      alignItems: "center",
                      gap: ".3rem",
                      mb: 1.5,
                    }}
                  >
                    <img
                      src="/assets/images/icons/calendar-04.svg"
                      style={{ width: 16, height: 16 }}
                    />
                    {job.from} - {job.to}
                  </Typography>

                  <Box
                    sx={{
                      bgcolor: job.bg,
                      color: job.color,
                      fontSize: "13px",
                      fontWeight: 500,
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: ".3rem",
                      px: 1.5,
                      py: 0.3,
                      mb: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        bgcolor: job.color,
                      }}
                    />
                    {job.status}
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      {/* =============================================== */}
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
              الوثائق
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              الوثائق الخاصة بالموظف
            </Typography>
          </Box>
        </Box>
        {/* ------------------------------------------------------------------ */}
        <Box>
          <Grid container spacing={2}>
            {[
              { name: "الهوية الشخصية" },
              { name: "شهادة الميلاد" },
              { name: "السيرة الذاتية" },
              { name: "برنت تأميني" },
              { name: "للوهل الجامعي" },
              { name: "فيش جنائي" },
            ].map((doc, index) => (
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
                    src={"/assets/images/icons/Rectangle 6206.svg"}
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
                        src={"/assets/images/icons/elements-black.svg"}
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
                          src={"/assets/images/icons/dow.svg"}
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
      {/* =============================================== */}
      <Box>
        <Box sx={{ mt: 8, mb: 0, display: "flex", gap: "1rem" }}>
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
              src={`/assets/images/icons/medal-06.svg`}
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
              الدرجة الوظيفية
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              الدرجة الوظيفية الخاصة بالموظف
            </Typography>
          </Box>
        </Box>
        {/* ------------------------------------------------------------------ */}
        <Box sx={{ bgcolor: "#F9FAFB", p: "24px", borderRadius: "16px" }}>
          <Typography sx={{ color: "#161616", fontSize: "16px" }}>
            الدرجة الحالية: السابعة
          </Typography>
          <Box sx={{ position: "relative", my: 1 }}>
            <LinearProgress
              variant="determinate"
              value={75}
              sx={{
                height: 6,
                borderRadius: "8px",
                backgroundColor: "#E5E7EB",
                "& .MuiLinearProgress-bar": {
                  backgroundColor: "#1B8354",
                  borderRadius: "8px",
                },
              }}
            />
            {/* <Typography
      sx={{
        position: "absolute",
        top: "-24px",
        left: 0,
        color: "#16A34A",
        fontSize: "14px",
        fontWeight: 500,
      }}
    >
      %75 مكتملة
    </Typography> */}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: ".3rem" }}>
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/info-circle.svg`}
              alt=""
            />

            <Typography sx={{ color: "#1F2A37", fontSize: "14px", m: 0 }}>
              3 شهور متبقية للترقية للدرجة الأعلى
            </Typography>
          </Box>
          <Typography
            sx={{
              color: "#1F2A37",
              fontSize: "16px",
              m: 0,
              fontWeight: "700",
              mt: 3,
            }}
          >
            الترقية القادمة المتوقعة
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: ".3rem" }}>
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/calendar.svg`}
              alt=""
            />

            <Typography sx={{ color: "#1F2A37", fontSize: "16px", mt: 1 }}>
              1/01/2026
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}
