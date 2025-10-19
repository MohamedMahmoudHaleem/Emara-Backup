import { Box, Grid, Tab, Tabs, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import BreadCrumbs from "../../Components/BreadCrumbs";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import FunctionalData from "./Components/FunctionalData";
import PersonalData from "./Components/PersonalData";
import Salaries from "./Components/Salaries";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}
export default function EmployeeProfile() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الملف التعريفي للموظف" },
        ]}
      />
      <Box
        sx={{
          bgcolor: "#F9FAFB",
          borderRadius: "16px",
          p: "24px",
          mt: "3rem",
        }}
      >
        <Box
          sx={{
            justifyContent: "space-between",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "start",
              gap: ".8rem",
            }}
          >
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/phone.svg`}
              alt=""
            />
            <Box>
              <Typography
                component="h1"
                //   variant=""

                sx={{
                  fontSize: "18px",
                  color: "#161616",
                  fontWeight: "700",
                  p: "0",
                  m: "0",
                }}
              >
                الملف التعريفي للموظف
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#384250",
                  mt: ".2rem",
                }}
              >
                البيانات الشخصية و الوظيفية كاملة
              </Typography>
            </Box>
          </Box>
          <Link
            style={{
              background: "#1B8354",
              color: "#fff",
              textDecoration: "none",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: ".5rem",
              borderRadius: "4px",
              padding: "10px 16px",
            }}
            to="/"
          >
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/pen.svg`}
              alt=""
              width={16}
            />{" "}
            تحديث البيانات
          </Link>
        </Box>
        {/* ----------------------------------- */}
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: ".5rem",
              my: "1.4rem",
            }}
          >
            <img
              style={{ width: "64px", height: "64px", borderRadius: "100px" }}
              src={`/assets/images/Image.svg`}
              alt=""
            />
            <Box>
              <Typography
                component="h3"
                sx={{ fontWeight: "700", fontSize: "18px", color: "#161616" }}
              >
                خالد الشمري
              </Typography>
              <Typography sx={{ color: "#384250", fontSize: "14px" }}>
                موظف
              </Typography>
            </Box>
          </Box>
          <Grid container spacing={2}>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <img
                  style={{ marginTop: ".3rem" }}
                  src={`/assets/images/icons/id.svg`}
                  alt=""
                />
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    الرقم الوظيفي
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    EPD-2011-1245
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <SvgColor
                  src="/assets/images/icons/calendar.svg"
                  color="#1B8354"
                  width={16}
                  height={16}
                  style={{ marginTop: ".3rem" }}
                />
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    تاريخ الإلتحاق
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    15 يناير، 2011
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <img
                  style={{ marginTop: ".3rem" }}
                  src={`/assets/images/icons/mail-2.svg`}
                  alt=""
                />
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    البريد الإلكتروني
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    Kh.Alshamari@gmail.com
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <Box sx={{}}>
                  <img
                    style={{ marginTop: ".3rem" }}
                    src={`/assets/images/icons/phone.svg`}
                    alt=""
                  />
                </Box>
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    رقم الجوال
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    +966-555-123-456
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
      {/* ----------------------------------- */}
      <Box sx={{ width: "100%", mt: "2rem" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", width: "100%" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              "& .MuiTabs-flexContainer": {
                justifyContent: "space-between",
              },
            }}
          >
            <Tab label="البيانات الشخصية" {...a11yProps(0)} />
            <Tab label="  البيانات الوظيفية" {...a11yProps(1)} />
            <Tab label="الرواتب" {...a11yProps(2)} />
            <Tab label="البدلات و المكافآت" {...a11yProps(3)} />
            <Tab label="تعريف الموظف" {...a11yProps(4)} />
          </Tabs>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <PersonalData />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <FunctionalData />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <Salaries />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          البدلات و المكافآت
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          تعريف الموظف
        </CustomTabPanel>
      </Box>
    </>
  );
}
