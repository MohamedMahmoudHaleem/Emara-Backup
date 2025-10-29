import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Grid,
  Typography,
} from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import TableTopBar from "../../Components/CustomTable/TableTopBar";
import SectionTitle from "../../Components/SectionTitle";

const workCardData = [
  {
    id: 1,
    title: "إجمالي الأسئلة",
    icon: "/assets/images/icons/nav/question.svg",
    count: 8,
  },
  {
    id: 2,
    title: "الإجازات",
    icon: "/assets/images/icons/calendar.svg",
    count: 1,
  },
  {
    id: 3,
    title: "طلبات الدعم و الصيانة",
    icon: "/assets/images/icons/reload.svg",
    count: 5,
  },
  {
    id: 4,
    title: "صوت الموظف",
    icon: "/assets/images/icons/person.svg",
    count: 20,
  },
];

const questions = [
  {
    question: "كيف أقوم بتسجيل الدخول إلى البوابة الداخلية؟",
    answer:
      "يمكنك تسجيل الدخول باستخدام الرقم الوظيفي وكلمة المرور الخاصة بك. في حالة نسيان كلمة المرور، يمكنك النقر على 'نسيت كلمة المرور' واتباع التعليمات لإعادة تعيينها",
  },
  { question: "كم رصيد الإجازات المتبقي من الإجازات السنوية؟", answer: "" },
  { question: "ما هى المدة المطلوبة لتقديم طلب الإجازة؟", answer: "" },
  { question: "ما هي المدة المطلوبة لتمديد طلب الإجازة؟", answer: "" },
  { question: "كيفية تقديم طلب تمديد الإجازة؟", answer: "" },
  { question: "متى يتم التقييم السنوي للأداء؟", answer: "" },
  { question: "قواعد التقييم للأداء السنوي؟", answer: "" },
  { question: "كيفية التقدم بطلب إقتراح للإمارة", answer: "" },
  { question: "كيفية التقدم لحجز موعد مع وكيل الإمارة؟", answer: "" },
];

export default function FAQ() {
  return (
    <div>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الاسئلة الشائعة" },
        ]}
      />
      <SectionTitle
        title="الأسئلة الشائعة"
        description="إجابات سريعة على الأسئلة الأكثر شيوعاً"
        sx={{ my: 5 }}
      />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {workCardData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
              settings
            />
          </Grid>
        ))}
      </Grid>

      <TableTopBar title="الأسئلة" hasSearch />

      <Box sx={{ mt: 2.5 }}>
        {questions?.map(({ question, answer }, i) => (
          <Accordion
            key={i}
            sx={{
              border: "1px solid #D2D6DB",
              borderRadius: "16px !important",
              boxShadow: "none",
              "&.MuiAccordion-root:before": {
                display: "none",
              },
              py: 0.4,
              mb: 2.5,
            }}
          >
            <AccordionSummary
              expandIcon={<img src="/assets/images/icons/chevron-down.svg" />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography fontWeight={600}>{question}</Typography>
            </AccordionSummary>
            <AccordionDetails>{answer}</AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </div>
  );
}
