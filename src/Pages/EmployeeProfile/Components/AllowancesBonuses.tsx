import {
  Box,
  Button,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useCallback, useState } from "react";
import CustomTable from "../../../Components/CustomTable/CustomTable";
import { SvgColor } from "../../../Components/SvgColor/SvgColor";
import AllowancesBonusesModal from "./AllowancesBonusesModal";

export default function AllowancesBonuses() {
  const [residence, setResidence] = useState("");
  const [newsOpen, setNewsOpen] = useState(false);
  const closeNews = useCallback(() => setNewsOpen(false), []);
  const openNews = useCallback(() => setNewsOpen(true), []);
  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };
  return (
    <>
      <Box sx={{ mt: 5 }}>
        <div>
          <AllowancesBonusesModal open={newsOpen} onClose={closeNews} />

          <CustomTable
            title=" البدلات"
            columns={[
              { key: "name", label: "اسم البدل" },
              { key: "allowanceValue", label: "قيمة البدل" },
              { key: "month", label: "الشهر" },
              { key: "condition", label: "الحالة" },
              {
                key: "actions",
                label: "الإجراءات",
                renderValue: () => (
                  <IconButton onClick={openNews}>
                    <img src="/assets/images/icons/eye.svg" alt="" />
                  </IconButton>
                ),
              },
            ]}
            rows={Array.from({ length: 10 }).map(() => ({
              name: "بدل السكن",
              allowanceValue: "2,000",
              month: "10",
              condition: "نشط",
            }))}
            hasPagination={true}
            totalPagesCount={2}
            page={1}
            hasSearch
            filters={"filters"}
            buttons={
              <>
                <FormControl fullWidth>
                  <Select
                    id="residence-select"
                    value={residence}
                    onChange={handleChangeResidence}
                    displayEmpty
                  >
                    <MenuItem value="">
                      <em
                        style={{
                          color: "#9e9e9e",
                          display: "flex",
                          alignItems: "center",
                          gap: ".5rem",
                        }}
                      >
                        <img src="/assets/images/icons/arrow-c.svg" alt="" />
                        تصدير كـ
                      </em>
                    </MenuItem>
                    <MenuItem value={10}> الخبر 1</MenuItem>
                    <MenuItem value={20}> الخبر 2</MenuItem>
                    <MenuItem value={30}> الخبر 3</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "160px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/download.svg"
                    color="#fff"
                    width={15.5}
                  />
                  تحميل كشف الراتب
                </Button>
              </>
            }
          />
        </div>
      </Box>
      <Box
        sx={{
          p: "24px",
        }}
      >
        <Box
          sx={{
            mt: 2,
            mb: 0,
            display: "flex",
            gap: "1rem",
          }}
        >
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
              src={`/assets/images/icons/rewards.svg`}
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
              المكافآت
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              المكافآت الخاصة بالموظف
            </Typography>
          </Box>
        </Box>
        {/* --------------------------------- */}
        <Box>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box sx={{ bgcolor: "#F9FAFB", p: "20px", borderRadius: "16px" }}>
                <Typography
                  sx={{
                    fontSize: "18px",
                    color: "#1F2A37",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    gap: ".5rem",
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: "#fff",
                      width: "32px",
                      height: "32px",
                      borderRadius: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <img
                      style={{ marginTop: ".3rem" }}
                      src={`/assets/images/icons/rewards.svg`}
                      alt=""
                    />
                  </Box>
                  مكافأة المبادرة المتميزة{" "}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#1F2A37",
                    fontWeight: "400",
                    display: "flex",
                    alignItems: "center",
                    gap: ".4rem",
                    my: ".4rem",
                    mr: "2.8rem",
                  }}
                >
                  <SvgColor
                    src="/assets/images/icons/calendar.svg"
                    color="#000"
                    width={15.5}
                  />
                  مارس، 2025
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#1849A9",
                    fontWeight: "500",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: ".4rem",
                    my: ".4rem",
                    bgcolor: "#EFF8FF",
                    borderRadius: "999px",
                    py: ".3rem",
                    px: ".5rem",
                    width: "auto",
                    mr: "2.8rem",
                  }}
                >
                  <Typography
                    sx={{
                      bgcolor: "#1849A9",
                      width: "10px",
                      height: "10px",
                      borderRadius: "100px",
                    }}
                  ></Typography>
                  مكافأة تشجيعية
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mr: "2.8rem",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "24px",
                      color: "#161616",
                      fontWeight: "700",

                      display: "flex",
                      gap: ".2rem",
                    }}
                  >
                    30,000
                    <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "#085D3A",
                      fontWeight: "500",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: ".4rem",
                      my: ".4rem",
                      bgcolor: "#ECFDF3",
                      borderRadius: "999px",
                      py: ".3rem",
                      px: ".5rem",
                      width: "auto",
                    }}
                  >
                    <Typography
                      sx={{
                        bgcolor: "#085D3A",
                        width: "10px",
                        height: "10px",
                        borderRadius: "100px",
                      }}
                    ></Typography>
                    مدفوعة
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box sx={{ bgcolor: "#F9FAFB", p: "20px", borderRadius: "16px" }}>
                <Typography
                  sx={{
                    fontSize: "18px",
                    color: "#1F2A37",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    gap: ".5rem",
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: "#fff",
                      width: "32px",
                      height: "32px",
                      borderRadius: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <img
                      style={{ marginTop: ".3rem" }}
                      src={`/assets/images/icons/rewards.svg`}
                      alt=""
                    />
                  </Box>
                  مكافأة اليوم الوطني
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#1F2A37",
                    fontWeight: "400",
                    display: "flex",
                    alignItems: "center",
                    gap: ".4rem",
                    my: ".4rem",
                    mr: "2.8rem",
                  }}
                >
                  <SvgColor
                    src="/assets/images/icons/calendar.svg"
                    color="#000"
                    width={15.5}
                  />
                  مارس، 2025
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#1849A9",
                    fontWeight: "500",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: ".4rem",
                    my: ".4rem",
                    bgcolor: "#EFF8FF",
                    borderRadius: "999px",
                    py: ".3rem",
                    px: ".5rem",
                    width: "auto",
                    mr: "2.8rem",
                  }}
                >
                  <Typography
                    sx={{
                      bgcolor: "#1849A9",
                      width: "10px",
                      height: "10px",
                      borderRadius: "100px",
                    }}
                  ></Typography>
                  علاوة سنوية
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mr: "2.8rem",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "24px",
                      color: "#161616",
                      fontWeight: "700",

                      display: "flex",
                      gap: ".2rem",
                    }}
                  >
                    2,000
                    <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "#085D3A",
                      fontWeight: "500",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: ".4rem",
                      my: ".4rem",
                      bgcolor: "#ECFDF3",
                      borderRadius: "999px",
                      py: ".3rem",
                      px: ".5rem",
                      width: "auto",
                    }}
                  >
                    <Typography
                      sx={{
                        bgcolor: "#085D3A",
                        width: "10px",
                        height: "10px",
                        borderRadius: "100px",
                      }}
                    ></Typography>
                    مدفوعة
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box sx={{ bgcolor: "#F9FAFB", p: "20px", borderRadius: "16px" }}>
                <Typography
                  sx={{
                    fontSize: "18px",
                    color: "#1F2A37",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    gap: ".5rem",
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: "#fff",
                      width: "32px",
                      height: "32px",
                      borderRadius: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <img
                      style={{ marginTop: ".3rem" }}
                      src={`/assets/images/icons/rewards.svg`}
                      alt=""
                    />
                  </Box>
                  حافز التميز في الأداء
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#1F2A37",
                    fontWeight: "400",
                    display: "flex",
                    alignItems: "center",
                    gap: ".4rem",
                    my: ".4rem",
                    mr: "2.8rem",
                  }}
                >
                  <SvgColor
                    src="/assets/images/icons/calendar.svg"
                    color="#000"
                    width={15.5}
                  />
                  مارس، 2025
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#1849A9",
                    fontWeight: "500",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: ".4rem",
                    my: ".4rem",
                    bgcolor: "#EFF8FF",
                    borderRadius: "999px",
                    py: ".3rem",
                    px: ".5rem",
                    width: "auto",
                    mr: "2.8rem",
                  }}
                >
                  <Typography
                    sx={{
                      bgcolor: "#1849A9",
                      width: "10px",
                      height: "10px",
                      borderRadius: "100px",
                    }}
                  ></Typography>
                  حافز ربع سنوي
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mr: "2.8rem",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "24px",
                      color: "#161616",
                      fontWeight: "700",

                      display: "flex",
                      gap: ".2rem",
                    }}
                  >
                    8,000
                    <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "#085D3A",
                      fontWeight: "500",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: ".4rem",
                      my: ".4rem",
                      bgcolor: "#ECFDF3",
                      borderRadius: "999px",
                      py: ".3rem",
                      px: ".5rem",
                      width: "auto",
                    }}
                  >
                    <Typography
                      sx={{
                        bgcolor: "#085D3A",
                        width: "10px",
                        height: "10px",
                        borderRadius: "100px",
                      }}
                    ></Typography>
                    مدفوعة
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
}
