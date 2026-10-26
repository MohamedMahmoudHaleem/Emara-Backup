import Loader from "@/Components/Loader";
import { RichTextEditor } from "@/Components/RichTextEditor";
import SectionTitle from "@/Components/SectionTitle";
import { showEmployeeStaticPageService } from "@/services/content/employeeStaticPages";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { type DynamicPageDetailsResponse } from "./dynamicPage.type";

export default function DynamicPage() {
  const { pageId } = useParams();

  const {
    data: page,
    isLoading,
    isError,
  } = useQuery<DynamicPageDetailsResponse>({
    queryFn: async () =>
      pageId && showEmployeeStaticPageService({ id: pageId }),
    queryKey: ["show-employee-static-page", pageId],
    enabled: !!pageId,
  });

  if (isLoading) {
    return <Loader sx={{ mt: 6 }} />;
  }

  if (isError || !page) {
    return (
      <Typography sx={{ mt: 4, textAlign: "center" }}>
        لم يتم العثور على الصفحة.
      </Typography>
    );
  }

  return (
    <Box>
      <SectionTitle title={page.title} />

      <Box
        sx={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          p: { xs: 2, md: 3 },
        }}
      >
        <RichTextEditor
          value={page?.content}
          editable={false}
          showToolbar={false}
          minHeight={240}
          boxSx={{ border: "none", m: 0, p: 0 }}
          padding={"0px"}
        />
      </Box>
    </Box>
  );
}
