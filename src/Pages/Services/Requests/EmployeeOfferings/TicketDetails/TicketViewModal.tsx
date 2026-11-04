import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";
import { showTicketService } from "@/services/offerings/employeeOfferings";
import { useQuery } from "@tanstack/react-query";
import { TTicket } from "../employee-offering.type";
import TicketViewForm from "./TicketViewForm";

type Props = {
  open: boolean;
  onClose: () => void;
  offeringId: number | string;
  ticketId: number | null;
  inputs: FormInputResponse[];
};

export default function TicketViewModal({
  open,
  onClose,
  offeringId,
  ticketId,
  inputs,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () => showTicketService({ id: ticketId as number, offeringId }),
    queryKey: ["show-ticket", offeringId, ticketId],
    enabled: !!ticketId,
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
        <TicketViewForm
          ticketData={data as TTicket}
          inputs={inputs}
          onClose={onClose}
        />
      )}
    </CustomModal>
  );
}