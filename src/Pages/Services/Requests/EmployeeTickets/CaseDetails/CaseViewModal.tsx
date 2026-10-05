import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";
import { showCaseService } from "@/services/tickets/employeeTickets";
import { useQuery } from "@tanstack/react-query";
import { TCase } from "../employee-ticket.type";
import CaseViewForm from "./CaseViewForm";

type Props = {
  open: boolean;
  onClose: () => void;
  ticketId: number | string;
  caseId: number | null;
  inputs: FormInputResponse[];
};

export default function CaseViewModal({
  open,
  onClose,
  ticketId,
  caseId,
  inputs,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () => showCaseService({ id: caseId as number, ticketId }),
    queryKey: ["show-case", ticketId, caseId],
    enabled: !!caseId,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="تفاصيل الطلب"
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/eye.svg"
          color="#067647"
        />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <CaseViewForm
          caseData={data as TCase}
          inputs={inputs}
          onClose={onClose}
        />
      )}
    </CustomModal>
  );
}