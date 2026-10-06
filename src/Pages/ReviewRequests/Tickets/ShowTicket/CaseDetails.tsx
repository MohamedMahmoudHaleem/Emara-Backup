import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import {
  getCaseValues,
  mapInputsToFormInputs,
} from "@/Pages/Services/Requests/EmployeeTickets/case.constants";
import { TCase } from "@/Pages/Services/Requests/EmployeeTickets/employee-ticket.type";
import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";
import { TObject } from "@/utils/connection/network";
import { Box, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";

type Props = {
  caseData: TCase;
  inputs: FormInputResponse[];
};

export default function CaseDetails({ caseData, inputs = [] }: Props) {
  const methods = useForm<TObject>({
    disabled: true,
    defaultValues: getCaseValues(caseData, inputs),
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
