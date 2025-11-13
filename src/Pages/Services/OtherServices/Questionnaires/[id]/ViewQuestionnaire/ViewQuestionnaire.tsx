import { useParams } from "react-router-dom";

import CreateQuestionnaire from "../../CreateQuestionnaire/CreateQuestionnaire";

export default function ViewQuestionnaire() {
  const { id } = useParams<{ id: string }>();
  const questionnaireId = id ? Number(id) : undefined;

  return (
    <CreateQuestionnaire mode="view" questionnaireId={questionnaireId} />
  );
}

