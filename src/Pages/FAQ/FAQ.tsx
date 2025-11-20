import { getFaqData } from "@/services/faq";
import useDebounce from "@/utils/hooks/useDebounce";
import BreadCrumbs from "@Components/BreadCrumbs";
import TableTopBar from "@Components/CustomTable/TableTopBar";
import SectionTitle from "@Components/SectionTitle";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import PaginationButton from "./Components/PaginationButton";

type faqTypes = {
  id: number;
  question: string;
  answer: string;
};
export default function FAQ() {
  const [search, setSearch] = useState<string>("");
  const q = useDebounce(search);
  const [currentPage, setCurrentPage] = useState(1);
  const { data: questionsData, isLoading } = useQuery({
    queryFn: async () =>
      getFaqData({
        page: currentPage,
        q,
      }),
    queryKey: ["get-getFaqData", currentPage, q],
  });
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

      <TableTopBar
        title="الأسئلة"
        hasSearch
        searchText={search}
        setSearchText={setSearch}
      />

      <Box sx={{ mt: 2.5 }}>
        {isLoading && <Typography>جاري التحميل</Typography>}
        {questionsData?.data?.map(({ id, question, answer }: faqTypes) => (
          <Accordion
            key={id}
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

        <PaginationButton
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          questionsData={questionsData}
        />
      </Box>
    </div>
  );
}
