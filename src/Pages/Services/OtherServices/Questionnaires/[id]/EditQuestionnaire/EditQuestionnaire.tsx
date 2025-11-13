import { useParams } from "react-router-dom";

import CreateQuestionnaire from "../../CreateQuestionnaire/CreateQuestionnaire";

export default function EditQuestionnaire() {
  const { id } = useParams<{ id: string }>();
  const questionnaireId = id ? Number(id) : undefined;

  return <CreateQuestionnaire mode="edit" questionnaireId={questionnaireId} />;
}
