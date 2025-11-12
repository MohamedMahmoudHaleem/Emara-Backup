import { ITask } from "../../types/tasks.type";

export const getTaskById = (tasks: ITask[], id: string | number) => {
  id = Number(id);
  return tasks.find((task) => task.id === id);
};
