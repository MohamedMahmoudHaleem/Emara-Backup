import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";
import { createTicketService } from "@/services/offerings/employeeOfferings";
import { TObject } from "@/utils/connection/network";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
  buildAnswersFormData,
  buildTicketSchema,
  getDefaultValues,
  mapInputsToFormInputs,
  toFieldName,
} from "./ticket.constants";

type Props = {
  open: boolean;
  onClose: () => void;
  offeringId: number | string;
  inputs: FormInputResponse[];
};

export default function CreateTicketModal({
  open,
  onClose,
  offeringId,
  inputs,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const schema = useMemo(() => buildTicketSchema(inputs), [inputs]);

  const methods = useForm<TObject>({
    // The shape is built at runtime, so the resolver's generic has to be stated.
    resolver: yupResolver<TObject, unknown, TObject>(schema),
    defaultValues: getDefaultValues(inputs),
  });
  const { handleSubmit, reset, setError } = methods;

  // The form belongs to one offering's form, so a different set of inputs has to
  // clear the previous answers.
  useEffect(() => {
    reset(getDefaultValues(inputs));
  }, [inputs, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) =>
      createTicketService({
        sendData: buildAnswersFormData(submitData, inputs),
        offeringId,
      }),

    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-employee-tickets"],
        });
        toast.success({
          title: "تم الإرسال بنجاح!",
          msg: "تم إرسال الطلب الخاص بك، وسيتم مراجعته من قِبل الإدارة المختصة",
        });
        reset(getDefaultValues(inputs));
        onClose();
      } else {
        toast.error(data?.message);
      }
    },

    onError: (err: any) => {
      const errors = err?.response?.data?.errors;

      if (errors) {
        Object.entries(errors).forEach(([key, message]: [string, any]) => {
          setError(toFieldName(key), {
            message: Array.isArray(message) ? message[0] : message,
          });
        });
      }

      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="طلب جديد"
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647" />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm inputs={mapInputsToFormInputs(inputs)} />

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <Button
              loading={isPending}
              type="submit"
              variant="contained"
              fullWidth
            >
              إرسال
            </Button>
            <Button
              disabled={isPending}
              onClick={onClose}
              variant="outlined"
              fullWidth
            >
              إغلاق
            </Button>
          </Box>
        </form>
      </FormProvider>
    </CustomModal>
  );
}
