import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { IEmployee } from "../employee.type";
import EditEmployeeForm from "./EditEmployeeForm";

type Props = {
  open: {
    open: boolean;
    employee?: IEmployee | null;
    isEditing?: boolean;
  };
  onClose: () => void;
};
export default function ShowEmployeeModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={"عرض دور موظف"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <EditEmployeeForm
        employee={open?.employee}
        editing={open?.isEditing}
        onClose={onClose}
      />
    </CustomModal>
  );
}
