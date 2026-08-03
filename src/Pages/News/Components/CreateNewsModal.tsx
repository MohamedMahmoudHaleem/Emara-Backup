import { SvgColor } from "@/Components/SvgColor";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TEmirateNewsForm, TGovernmentNewsForm, TNewsType } from "./news.type";
import { createNewsService } from "@/services/news";
import NewsForm from "./NewsForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

type BaseProps = {
  open: boolean;
  onClose: () => void;
  isEdit?: boolean;
};

type GovernorateProps = BaseProps & {
  type: "governorate";
  data?: TGovernmentNewsForm | null;
};

type EmirateProps = BaseProps & {
  type: "emirate";
  data?: TEmirateNewsForm | null;
};

type Props = GovernorateProps | EmirateProps;

const getSchema = (type: TNewsType) =>
  yup.object({
    title: yup
      .string()
      .trim()
      .max(255, "اسم الخبر طويل جداً")
      .required("اسم الخبر مطلوب"),
    content: yup
      .string()
      .trim()
      .max(1000, "محتوى الخبر طويل جداً")
      .required("محتوى الخبر مطلوب"),

    ...(type === "governorate"
      ? {
          governorate_name: yup
            .string()
            .trim()
            .max(255, "المحافظة طويلة جداً")
            .required("المحافظة مطلوبة"),
        }
      : {}),

    published_at: yup
      .date()
      .typeError("التاريخ غير صالح")
      .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
      .required("تاريخ اليومية مطلوب"),

    featured_image: yup
      .mixed()
      .required("الملف مطلوب")
      .test(
        "file_size_must_be_less_than_2MB",
        "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
        (value: any) => {
          if (!value) return true;
          return value && value.size <= 2 * 1024 * 1024;
        },
      )
      .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
        if (!value) return true;
        return value && value.type.includes("image");
      })
      .required("يجب إرفاق ملف واحد على الأقل"),
  });

export default function CreateNewsModal({ open, onClose, type }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(getSchema(type)),
  });
  const { handleSubmit, reset, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createNewsService({ sendData: formData, type });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: [
            type === "governorate"
              ? "get-governorate-news"
              : "get-emirate-news",
          ],
        });
        reset();
        toast.success({
          title: "تم ارسال الطلب بنجاح",
          msg: "تم انشاء طلب تغطية جديد ",
        });
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={"خبر جديد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <NewsForm onClose={onClose} isLoading={isPending} type={type} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
