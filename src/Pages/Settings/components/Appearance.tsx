import { SvgColor } from "@/Components/SvgColor";
import { Box, Slider, Typography } from "@mui/material";
import { useState } from "react";
import { useEditSettings } from "../context/EditSettingsContext";


  // const dashboardItems = [
  //   "عرض إحصائيات الإجازات",
  //   "عرض إحصائيات المهام",
  //   "عرض إحصائيات الحضور",
  //   "عرض إحصائيات إنجاز المهام",
  //   "عرض المراسلات الأخيرة",
  //   "عرض آخر الأخبار",
  //   "عرض الفعاليات ومواعيد مقابلة وكيل الإمارة",
  // ];

export default function Appearance() {
  const { settings, updateSettings, isUpdating } = useEditSettings();
  const [fontSize, setFontSize] = useState(
    settings?.["appearance.font_size"] ?? 16
  );

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography
          component="h1"
          sx={{
            fontSize: "18px",
            color: "#161616",
            fontWeight: "700",
            mb: 1,
          }}
        >
          المظهر العام
        </Typography>
        <Typography variant="body2" sx={{ color: "#384250", mb: 2 }}>
          قم بتخصيص مظهر لوحة التحكم حسب تفضيلاتك
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
          <Box
            sx={{
              bgcolor: "#F9FAFB",
              width: "40px",
              height: "40px",
              borderRadius: "100px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SvgColor
              width={20}
              color="#067647"
              src="/assets/images/icons/Aa.svg"
            />
          </Box>
          <Typography
            component="h1"
            sx={{
              fontSize: "18px",
              color: "#161616",
              fontWeight: "700",
            }}
          >
            حجم الخط
          </Typography>
        </Box>

        <Box sx={{ py: 1 }}>
          <Typography variant="body2" sx={{ color: "#161616" }}>
            حجم الخط
          </Typography>
          <Box sx={{ my: ".8rem" }}>
            <Slider
              value={fontSize}
              disabled={isUpdating}
              onChangeCommitted={(_, v) => {
                updateSettings({
                  key: "appearance.font_size",
                  value: v,
                });
              }}
              onChange={(_, newValue) => setFontSize(newValue)}
              min={12}
              max={24}
              step={1}
              valueLabelDisplay="auto"
              sx={{
                color: "#067647",
                "& .MuiSlider-thumb": {
                  width: 16,
                  height: 16,
                },
              }}
            />
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: "#161616",
              display: "flex",
              alignItems: "center",
              gap: ".3rem",
            }}
          >
            <SvgColor
              width={13}
              color="#384250"
              src="/assets/images/icons/info-circle.svg"
            />
            الحجم الإفتراضي (16px)
          </Typography>
        </Box>

        {/* <Box sx={{ mt: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
            <Box
              sx={{
                bgcolor: "#F9FAFB",
                width: "40px",
                height: "40px",
                borderRadius: "100px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SvgColor
                width={20}
                color="#067647"
                src="/assets/images/icons/resources-add.svg"
              />
            </Box>
            <Box>
              <Typography
                component="h1"
                sx={{
                  fontSize: "18px",
                  color: "#161616",
                  fontWeight: "700",
                  mb: 0.5,
                }}
              >
                تخصيص لوحة التحكم
              </Typography>
              <Typography
                component="h1"
                sx={{
                  fontSize: "14px",
                  color: "#384250",
                  fontWeight: "400",
                }}
              >
                اختر العناصر التي تريد عرضها في لوحة التحكم
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              my: 2,
              display: "grid",
              gridTemplateColumns: "1fr auto",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            {dashboardItems.map((item, index) => (
              <Box key={index} sx={{ display: "contents" }}>
                <Typography
                  sx={{
                    fontSize: "15px",
                    color: "#161616",
                    fontWeight: "500",
                  }}
                >
                  {item}
                </Typography>

                <Switch
                  defaultChecked={index !== dashboardItems.length - 1}
                  sx={{
                    "& .MuiSwitch-switchBase.Mui-checked": {
                      color: "#067647",
                    },
                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                      backgroundColor: "#067647",
                    },
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box> */}
      </Box>
    </Box>
  );
}
