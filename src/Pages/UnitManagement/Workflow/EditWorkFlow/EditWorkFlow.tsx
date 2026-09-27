import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import { showWorkflowService } from "@/services/workflow";
import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "react-router-dom";
import WorkFlowForm from "../WorkflowForm/WorkFlowForm";

export default function EditWorkFlow() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  // the page shows the workflow in show mode, and the form in edit mode
  const isEdit = searchParams.get("edit") === "true";

  const { data, isFetching } = useQuery({
    queryFn: () => id && showWorkflowService({ id }),
    queryKey: ["show-workflow", id],
    enabled: !!id,
  });

  if (isFetching) return <Loader />;

  return (
    <>
      <SectionTitle
        title={
          isEdit ? "مساحة تعديل المسار الخاص بك" : "مساحة عرض المسار الخاص بك"
        }
      />

      <WorkFlowForm workflow={data} isEdit isShow={!isEdit} />
    </>
  );
}
