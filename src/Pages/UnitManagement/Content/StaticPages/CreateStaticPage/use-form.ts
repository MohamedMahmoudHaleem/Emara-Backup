import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
  createStaticPageService,
  deleteStaticPageImageService,
  editStaticPageService,
  showStaticPageService,
  uploadStaticPageImageService,
} from "@/services/content/staticPages";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";

import {
  type StaticPageDetailsApiResponse,
  type StaticPageFormValues,
  type StaticPagePayload,
} from "../types/staticPages.type";
import {
  getStaticPageDefaultValues,
  mapFormValuesToPayload,
  mapStaticPageToFormValues,
} from "./form.constants";
import { getStaticPageSchema } from "./form.schema";
import { toLocalStartOfDay } from "@/utils/helpers/toLocalStartOfDay";

const STATIC_PAGES_PATH = "/unit-management/content/static-pages";

type UseStaticPageFormArgs = {
  mode?: "create" | "edit" | "view";
  staticPageId?: number;
};

export function useStaticPageForm({
  mode = "create",
  staticPageId,
}: UseStaticPageFormArgs) {
  const isEditMode = mode === "edit";
  const isViewMode = mode === "view";
  const isReadOnly = mode === "view";

  const navigate = useNavigate();
  const toast = useToaster();
  const queryClient = useQueryClient();

  const {
    data: staticPageResponse,
    isLoading: isLoadingDetails,
    isFetching: isFetchingDetails,
    isError: isDetailsError,
  } = useQuery<StaticPageDetailsApiResponse>({
    queryKey: ["static-page-details", staticPageId],
    queryFn: () => showStaticPageService({ id: staticPageId as number }),
    enabled: (isEditMode || isViewMode) && Boolean(staticPageId),
  });

  const staticPage = staticPageResponse?.data;

  useEffect(() => {
    if (!isDetailsError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل بيانات الصفحة.",
    });
  }, [isDetailsError, toast]);

  const editInitialValues = useMemo(() => {
    if ((!isEditMode && !isViewMode) || !staticPage) {
      return undefined;
    }

    return mapStaticPageToFormValues(staticPage);
  }, [isEditMode, isViewMode, staticPage]);

  const createModeDefaults = useMemo(getStaticPageDefaultValues, []);
  const formDefaultValues = useMemo(
    () =>
      (isEditMode || isViewMode) && editInitialValues
        ? editInitialValues
        : createModeDefaults,
    [createModeDefaults, editInitialValues, isEditMode, isViewMode],
  );

  // An already published page can keep its (past) publish date, a new one
  // cannot be dated before today.
  const currentPublishedAt = useMemo(
    () => toLocalStartOfDay(staticPage?.published_at?.date),
    [staticPage?.published_at?.date],
  );

  const formSchema = useMemo(
    () => getStaticPageSchema(currentPublishedAt),
    [currentPublishedAt],
  );

  const { control, handleSubmit, reset, watch, setValue, setError } =
    useForm<StaticPageFormValues>({
      resolver: yupResolver(formSchema),
      defaultValues: formDefaultValues,
    });

  const isPublished = watch("is_published");

  useEffect(() => {
    if ((isEditMode || isViewMode) && editInitialValues) {
      reset(editInitialValues);
    }
  }, [editInitialValues, isEditMode, isViewMode, reset]);

  const formMutation = useMutation({
    mutationFn: (payload: StaticPagePayload) => {
      if (isEditMode && staticPageId) {
        return editStaticPageService({ id: staticPageId, sendData: payload });
      }

      return createStaticPageService({ sendData: payload });
    },
    onSuccess: () => {
      toast.success({
        title: isEditMode ? "تم تحديث الصفحة" : "تم إنشاء الصفحة",
        msg: isEditMode
          ? "تم تحديث الصفحة الثابتة بنجاح."
          : "تم إنشاء الصفحة الثابتة بنجاح.",
      });
      queryClient.invalidateQueries({ queryKey: ["get-static-pages"] });

      if (isEditMode && staticPageId) {
        queryClient.invalidateQueries({
          queryKey: ["static-page-details", staticPageId],
        });
      }

      navigate(STATIC_PAGES_PATH);
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: isEditMode
          ? "تعذر تحديث الصفحة. حاول مرة أخرى."
          : "تعذر إنشاء الصفحة. حاول مرة أخرى.",
      });
    },
  });

  const handleFormSubmit = handleSubmit((formValues) => {
    if (isReadOnly) {
      return;
    }

    formMutation.mutate(mapFormValuesToPayload(formValues));
  });

  const uploadImageMutation = useMutation({
    mutationFn: (file: File) => uploadStaticPageImageService({ file }),
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر رفع الصورة. حاول مرة أخرى.",
      });
    },
  });

  const deleteImageMutation = useMutation({
    mutationFn: (id: string | number) => deleteStaticPageImageService({ id }),
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر حذف الصورة. حاول مرة أخرى.",
      });
    },
  });

  const handleImageUpload = async (file: File) => {
    const response: any = await uploadImageMutation.mutateAsync(file);

    // The shape of the upload response is not confirmed yet, so the url and
    // the id are read from the most likely places.
    const payload = response?.data?.file ?? response?.data ?? response;
    const url = payload?.url ?? payload?.link ?? payload?.path;
    const id = payload?.id ?? payload?.file_id;

    if (!url) {
      throw new Error("لم يتم العثور على رابط الصورة المرفوعة.");
    }

    return { url, id };
  };

  const handleImageDelete = (fileId: string | number) => {
    deleteImageMutation.mutate(fileId);
  };

  const pageTitle = isViewMode
    ? "عرض الصفحة"
    : isEditMode
      ? "تعديل الصفحة"
      : "إضافة صفحة ثابتة جديدة";

  const workspaceTitle = isViewMode
    ? "معاينة الصفحة الثابتة"
    : isEditMode
      ? "تعديل الصفحة الثابتة"
      : "مساحة إنشاء الصفحة الثابتة";

  const submitLabel =
    isEditMode && isPublished ? "حفظ التغييرات" : "نشر";

  const isDetailsLoading =
    (isEditMode || isViewMode) && (isLoadingDetails || isFetchingDetails);
  const isDetailsMissing =
    (isEditMode || isViewMode) &&
    !isDetailsLoading &&
    !isDetailsError &&
    (!staticPageId || !staticPage);

  return {
    isEditMode,
    isViewMode,
    isReadOnly,
    control,
    setValue,
    handleFormSubmit,
    handleImageUpload,
    handleImageDelete,
    pageTitle,
    workspaceTitle,
    submitLabel,
    isPublished,
    isDetailsLoading,
    isDetailsMissing,
    isSubmitting: isReadOnly ? false : formMutation.isPending,
    data: staticPageResponse,
  };
}
