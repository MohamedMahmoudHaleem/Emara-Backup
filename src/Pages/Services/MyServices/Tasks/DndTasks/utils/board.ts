import { ITask, ITasks } from "../../types/tasks.type";

export const findBoardSectionContainer = (
  boardSections: ITasks,
  id: string | number
) => {
  if (id in boardSections) {
    return id;
  }

  const container = Object.keys(boardSections).find((key) =>
    boardSections[key].find((item: ITask) => item.id === id)
  );
  return container;
};
