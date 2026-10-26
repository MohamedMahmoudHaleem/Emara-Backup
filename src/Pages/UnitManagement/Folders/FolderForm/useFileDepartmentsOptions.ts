import { getFileDepartmentsService } from "@/services/folders";
import { useQuery } from "@tanstack/react-query";
import { IFileDepartment } from "../folder.type";

// the files module departments as select options
export default function useFileDepartmentsOptions(enabled = true) {
  const { data } = useQuery<IFileDepartment[]>({
    queryKey: ["get-file-departments"],
    queryFn: getFileDepartmentsService,
    enabled,
  });

  return (
    data?.map((department) => ({
      label: department.name,
      value: department.id,
    })) ?? []
  );
}
