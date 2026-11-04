import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";
import { TObject } from "@/utils/connection/network";
import { Box, Button } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { getTicketValues, mapInputsToFormInputs } from "../ticket.constants";
import { TTicket } from "../employee-offering.type";

type Props = {
  ticketData?: TTicket;
  inputs: FormInputResponse[];
  onClose: () => void;
};

export default function TicketViewForm({ ticketData, inputs, onClose }: Props) {
  const methods = useForm<TObject>({
    disabled: true,
    defaultValues: getTicketValues(ticketData, inputs),
  });

  return (
    <FormProvider {...methods}>
      <form>
        <DynamicForm inputs={mapInputsToFormInputs(inputs)} />

        <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
          <Button onClick={onClose} variant="contained" fullWidth>
            إغلاق
          </Button>
        </Box>
      </form>
    </FormProvider>
  );
}
