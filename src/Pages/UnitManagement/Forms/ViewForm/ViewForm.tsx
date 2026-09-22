import { useParams } from "react-router-dom";

import CreateForm from "../../CreateForm/CreateForm";

export default function ViewForm() {
  const { id } = useParams<{ id: string }>();
  const formId = id ? Number(id) : undefined;

  return <CreateForm mode="view" formId={formId} />;
}
