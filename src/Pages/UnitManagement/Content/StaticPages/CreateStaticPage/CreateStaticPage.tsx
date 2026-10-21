import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { Box, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { StaticPageContent } from "./components/StaticPageContent";
import { StaticPageHeader } from "./components/StaticPageHeader";
import { useStaticPageForm } from "./use-form";

const STATIC_PAGES_PATH = "/unit-management/content/static-pages";

type CreateStaticPageProps = {
  mode?: "create" | "edit" | "view";
  staticPageId?: number;
};

export default function CreateStaticPage({
  mode = "create",
  staticPageId,
}: CreateStaticPageProps = {}) {
  const nav = useNavigate();

  const {
    control,
    setValue,
    handleFormSubmit,
    handleImageUpload,
    handleImageDelete,
    pageTitle,
    workspaceTitle,
    submitLabel,
    isDetailsLoading,
    isDetailsMissing,
    isSubmitting,
    isEditMode,
    isReadOnly,
    data,
  } = useStaticPageForm({ mode, staticPageId });

  return (
    <Box>
      <SectionTitle title={workspaceTitle} />

      {isEditMode || isReadOnly ? (
        <Stack gap={1} mb={4}>
          {data?.data ? (
            <StatusChip
              status={"custom"}
              text={data?.data?.is_published ? "تم النشر" : "مسودة"}
              color={data?.data?.is_published ? "#085D3A" : "#4D5761"}
              backgroundColor={data?.data?.is_published ? "#ECFDF3" : "#F9FAFB"}
            />
          ) : null}

          <Typography
            sx={{ fontSize: 14 }}
            component="span"
            color="text.secondary"
          >
            رقم الصفحة: #{data?.data?.id ?? "--"}
          </Typography>
          <Typography
            sx={{ fontSize: 14 }}
            component="span"
            color="text.secondary"
          >
            تاريخ النشر: {data?.data?.published_at?.human ?? "--"}
          </Typography>
        </Stack>
      ) : null}

      {isDetailsLoading ? (
        <Loader sx={{ mt: 6 }} />
      ) : isDetailsMissing ? (
        <Typography sx={{ mt: 4, textAlign: "center" }}>
          لم يتم العثور على بيانات الصفحة.
        </Typography>
      ) : (
        <form onSubmit={isReadOnly ? undefined : handleFormSubmit} noValidate>
          <Stack gap="20px" sx={{ maxWidth: 880, mx: "auto" }}>
            <StaticPageHeader
              title={pageTitle}
              submitLabel={submitLabel}
              isSubmitting={isSubmitting}
              readOnly={isReadOnly}
              onCancel={() => nav(STATIC_PAGES_PATH)}
              onEdit={() =>
                nav(`${STATIC_PAGES_PATH}/${staticPageId}/edit`)
              }
              onSubmit={() => setValue("is_published", true)}
              saveAsDraft={
                isReadOnly
                  ? undefined
                  : () => {
                      setValue("is_published", false);
                      handleFormSubmit();
                    }
              }
            />

            <StaticPageContent
              control={control}
              readOnly={isReadOnly}
              onImageUpload={handleImageUpload}
              onImageDelete={handleImageDelete}
            />
          </Stack>
        </form>
      )}
    </Box>
  );
}
