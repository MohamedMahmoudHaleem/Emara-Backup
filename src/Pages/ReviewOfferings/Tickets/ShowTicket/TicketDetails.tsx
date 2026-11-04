import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import {
  getTicketValues,
  mapInputsToFormInputs,
} from "@/Pages/Services/Requests/EmployeeOfferings/ticket.constants";
import { TTicket } from "@/Pages/Services/Requests/EmployeeOfferings/employee-offering.type";
import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";
import { TObject } from "@/utils/connection/network";
import { Box, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";

type Props = {
  ticketData: TTicket;
  inputs: FormInputResponse[];
};

export default function TicketDetails({ ticketData, inputs = [] }: Props) {
  const methods = useForm<TObject>({
    disabled: true,
    defaultValues: getTicketValues(ticketData, inputs),
  });

  return (
    <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
      <Typography mb={2.5} fontWeight={700} fontSize={20}>
        تفاصيل الطلب
      </Typography>
      <FormProvider {...methods}>
        <form>
          <DynamicForm inputs={mapInputsToFormInputs(inputs)} />
        </form>
      </FormProvider>
    </Box>
  );
}
