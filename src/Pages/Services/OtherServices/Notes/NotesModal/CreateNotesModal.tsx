import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { createNoteService } from "@/services/notes";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import NotesForm from "./NotesForm";

type props = {
  open: boolean;
  onClose: () => void;
};
const schema = yup.object({
  title: yup.string().trim().required("مطلوب"),
  description: yup.string().trim().required("مطلوب"),
  type: yup.string().trim().required("مطلوب"),
  is_pinned: yup.boolean().optional(),
  is_favorite: yup.boolean().optional(),
});
export default function CreateNotesModal({ open, onClose }: props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const { handleSubmit, reset } = methods;

  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createNoteService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-notes"],
        });
        invalidateChartQueries(queryClient, "notes");
        reset();
        toast.success({
          title: "تم ارسال الطلب بنجاح",
          msg: "تم انشاء ملاحظة جديدة ",
        });
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={"إضافة ملاحظة جديدة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <NotesForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
