import TableTopBar from "@/Components/CustomTable/TableTopBar";
import Loader from "@/Components/Loader";
import { getTasksService } from "@/services/tasks";
import { getUsersService } from "@/services/users";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Button, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import DndTasks from "./DndTasks/DndTasks";
import CreateTaskModal from "./TaskForms/CreateTaskModal";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";

const taskCards = {
  todo: {
    icon: "/assets/images/icons/task/todo.svg",
    label: "مهمة لم تنفذ",
  },
  in_progress: {
    label: "مهمة قيد التنفيذ",
    icon: "/assets/images/icons/reload.svg",
  },
  done: {
    label: "مهمة مكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function Tasks() {
  const [addTask, setAddTask] = useState<{ status: string }>();
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const openAddTask = (v: string = "todo") => setAddTask({ status: v });
  const closeAddTask = () => setAddTask(undefined);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getTasksService({ q, filters: formatFilters(filters) }),
    queryKey: ["get-tasks", q, filters],
  });

  return (
    <>
      <CreateTaskModal open={addTask} onClose={closeAddTask} />

      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات" },
          { name: "خدماتي" },
          { name: "المهام" },
        ]}
      />

      <SectionTitle
        title="المهام"
        description="إنشاء ومتابعة المهام"
        button={
          <AuthorizationBoundary isElement permissions={"tasks.create"}>
            <Button
              variant="contained"
              startIcon={<img src="/assets/images/icons/plus.svg" alt="" />}
              style={{ maxHeight: "40px" }}
              onClick={() => openAddTask()}
            >
              إنشاء مهمة
            </Button>
          </AuthorizationBoundary>
        }
        sx={{ my: 5 }}
      />

      <Grid container spacing={3} sx={{ pb: 4 }}>
        {Object.entries(taskCards).map(([key, { icon, label }]) => (
          <Grid key={key} size={{ xs: 12, lg: 4 }}>
            <CustomCard
              isLoading={isLoading}
              title={label}
              count={data?.counts[key]}
              icon={icon}
            />
          </Grid>
        ))}
      </Grid>

      <TableTopBar
        title="إدارة المهام"
        hasSearch
        searchText={search}
        setSearchText={setSearch}
        filters={[
          {
            type: "text",
            name: "title",
            label: "اسم المهمة",
          },
          {
            type: "date-range",
            label: "تاريخ الإستحقاق",
            children: [
              { name: "deadline_from", label: "من" },
              { name: "deadline_to", label: "إلى" },
            ],
          },
          {
            name: "assigned_to_id",
            type: "async-autocomplete",
            label: "المسؤول عن المهمة",
            service: getUsersService,
            getOptionLabel: (option) => option?.name,
            getOptionKey: (option) => option?.id,
          },
          {
            name: "reviewer_id",
            type: "async-autocomplete",
            label: "المتابع المباشر للمهمة",
            service: getUsersService,
            getOptionLabel: (option) => option?.name,
            getOptionKey: (option) => option?.id,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
      />

      {isLoading ? (
        <Loader />
      ) : (
        <DndTasks openAddTask={openAddTask} tasks={data?.tasks} />
      )}
    </>
  );
}
