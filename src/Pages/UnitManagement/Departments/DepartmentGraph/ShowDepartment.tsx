import { showDepartmentService } from "@/services/department";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import DepartmentGraph from "./DepartmentGraph";
import Loader from "@/Components/Loader";

export default function ShowDepartment() {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryFn: () => id && showDepartmentService({ id: id }),
    queryKey: ["show-department", id],
    enabled: !!id,
  });

  return isLoading ? <Loader /> : <DepartmentGraph department={data} />;
}
