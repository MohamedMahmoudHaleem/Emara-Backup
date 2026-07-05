import Loader from "@/Components/Loader";
import { showRoleService } from "@/services/authorization";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { IRole } from "../types/role.type";
import EditRoleForm from "./EditRoleForm";

export default function ShowRole() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isEditing: boolean = searchParams?.get("edit") === "true";
  const nav = useNavigate();

  const { data, isLoading } = useQuery<IRole>({
    queryFn: async () => id && showRoleService({ id: id }),
    queryKey: ["show-role", id],
    enabled: !!id,
  });

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <EditRoleForm
          role={data}
          editing={isEditing}
          onClose={() => nav("/authorization/roles")}
        />
      )}
    </>
  );
}
