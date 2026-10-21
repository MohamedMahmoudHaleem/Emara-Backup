import { useParams } from "react-router-dom";

import CreateStaticPage from "../CreateStaticPage/CreateStaticPage";

export default function ViewStaticPage() {
  const { id } = useParams<{ id: string }>();
  const staticPageId = id ? Number(id) : undefined;

  return <CreateStaticPage mode="view" staticPageId={staticPageId} />;
}
