import { useParams } from "react-router-dom";
import CreateForm from "../CreateForm/CreateForm";

export default function EditForm() {
  const { id } = useParams<{ id: string }>();
  const formId = id ? Number(id) : undefined;

  return <CreateForm mode="edit" formId={formId} />;
}
