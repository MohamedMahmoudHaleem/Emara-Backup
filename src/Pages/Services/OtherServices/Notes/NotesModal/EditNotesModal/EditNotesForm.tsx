import { editNoteService } from "@/services/notes";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TNote } from "../../note.type";
import NotesForm from "../NotesForm";

const schema = yup.object({
  title: yup.string().trim().optional(),
  description: yup.string().trim().optional(),
  type: yup.string().trim().optional(),
  is_pinned: yup.boolean().optional(),
  is_favorite: yup.boolean().optional(),
});
interface Props {
  request: TNote;
  editing?: boolean;
  onClose: () => void;
}
export default function EditNotesForm({ request, editing, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: request?.title || "",
      description: request?.description || "",
      type: request?.type?.value || "",
      is_pinned: request?.is_pinned || false,
      is_favorite: request?.is_favorite || false,
    },
    disabled: !isEditing,
  });
  const { handleSubmit } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));
  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });
      if (request?.id)
        return await editNoteService({
          sendData: formData,
          id: request?.id,
        });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-notes"],
        });
        invalidateChartQueries(queryClient, "notes");
        queryClient.invalidateQueries({
          queryKey: ["show-notes", request?.id],
        });
        toast.success({
          title: "تم التعديل بنجاح",
          msg: "تم تعديل الملاحظة بنجاح",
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
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <NotesForm
          isLoading={isPending}
          onClose={onClose}
          {...(!isEditing
            ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
