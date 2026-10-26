import { useParams } from "react-router-dom";

import CreateStaticPage from "../CreateStaticPage/CreateStaticPage";

export default function EditStaticPage() {
  const { id } = useParams<{ id: string }>();
  const staticPageId = id ? Number(id) : undefined;

  return <CreateStaticPage mode="edit" staticPageId={staticPageId} />;
}
