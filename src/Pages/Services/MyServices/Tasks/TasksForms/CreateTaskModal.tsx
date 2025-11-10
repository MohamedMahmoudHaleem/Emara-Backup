import CustomModal from "@Components/CustomModal";
import { FormProvider, useForm } from "react-hook-form";
import TaskForm from "./TaskForm";

type Props = { open: boolean; onClose: () => void };

export default function CreateTaskModal({ open, onClose }: Props) {
  const methods = useForm();
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="إنشاء مهمة"
      paperSx={{ maxWidth: "700px" }}
      icon={
        <img src="/assets/images/icons/list.svg" style={{ width: 20 }} alt="" />
      }
    >
      <FormProvider {...methods}>
        <form>
          <TaskForm onClose={onClose} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
