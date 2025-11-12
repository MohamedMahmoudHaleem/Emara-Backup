import { changeTaskStatusService } from "@/services/tasks";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
  type DropAnimation,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  defaultDropAnimation,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import {
  Badge,
  Box,
  Button,
  InputAdornment,
  Popover,
  TextField,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { ITasks } from "../types/tasks.type";
import BoardSection from "./components/BoardSection";
import TaskItem from "./components/TaskItem/TaskItem";
import { findBoardSectionContainer } from "./utils/board";
import { getTaskById } from "./utils/tasks";

const DndTasks = ({
  openAddTask,
  tasks,
}: {
  openAddTask: (v?: string) => void;
  tasks: ITasks;
}) => {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const [boardSections, setBoardSections] = useState(tasks);
  const [prevBoard, setPrevBoard] = useState<ITasks>();

  const [activeTaskId, setActiveTaskId] = useState<null | string>(null);

  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const filterOpen = Boolean(filterAnchorEl);

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const { mutate } = useMutation({
    mutationFn: async ({
      status,
      id,
    }: {
      status: string | number;
      id: string | number;
    }) => {
      return await changeTaskStatusService({ status, id });
    },
    onSuccess: (data) => {
      if (data?.code !== 200) {
        toast.error(data?.message);
      } else {
        queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
      if (prevBoard) setBoardSections(prevBoard);
    },
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 0.1,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = ({ active }: DragStartEvent) => {
    setPrevBoard(boardSections);
    setActiveTaskId(active.id as string);
  };

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    // Find the containers
    const activeContainer = findBoardSectionContainer(
      boardSections,
      active.id as string
    );
    const overContainer = findBoardSectionContainer(
      boardSections,
      over?.id as string
    );

    if (
      !activeContainer ||
      !overContainer ||
      activeContainer === overContainer
    ) {
      return;
    }

    setBoardSections((boardSection) => {
      const activeItems = boardSection[activeContainer];
      const overItems = boardSection[overContainer];

      // Find the indexes for the items
      const activeIndex = activeItems.findIndex(
        (item) => item.id === active.id
      );
      const overIndex = overItems.findIndex((item) => item.id !== over?.id);

      return {
        ...boardSection,
        [activeContainer]: [
          ...boardSection[activeContainer].filter(
            (item) => item.id !== active.id
          ),
        ],
        [overContainer]: [
          ...boardSection[overContainer].slice(0, overIndex),
          boardSections[activeContainer][activeIndex],
          ...boardSection[overContainer].slice(
            overIndex,
            boardSection[overContainer].length
          ),
        ],
      };
    });
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    const activeContainer = findBoardSectionContainer(
      boardSections,
      active.id as string
    );
    const overContainer = findBoardSectionContainer(
      boardSections,
      over?.id as string
    );

    if (
      !activeContainer ||
      !overContainer ||
      activeContainer !== overContainer
    ) {
      return;
    }

    const activeIndex = boardSections[activeContainer].findIndex(
      (task) => task.id === active.id
    );
    const overIndex = boardSections[overContainer].findIndex(
      (task) => task.id === over?.id
    );

    if (activeIndex !== overIndex) {
      mutate({
        status: overContainer,
        id: active.id,
      });
      setBoardSections((boardSection) => ({
        ...boardSection,
        [overContainer]: arrayMove(
          boardSection[overContainer],
          activeIndex,
          overIndex
        ),
      }));
    }

    setActiveTaskId(null);
  };

  const dropAnimation: DropAnimation = {
    ...defaultDropAnimation,
  };

  const task = activeTaskId
    ? getTaskById(Object.values(tasks)?.flat(), activeTaskId)
    : null;

  useEffect(() => {
    if (tasks) setBoardSections(tasks);
  }, [tasks]);

  return (
    <>
      <Box
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <Typography fontWeight={700} variant="h6">
          إدارة المهام
        </Typography>

        <Box style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextField
            size="small"
            placeholder={`بحث ...`}
            // value={searchText}
            // onChange={(e) => setSearchText?.(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <img src="/assets/images/icons/search.svg" alt="" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ width: 1, maxWidth: "320px" }}
          />

          {/* FilterList icon */}
          <Badge color="error" variant="dot" invisible={true}>
            <Button
              sx={{
                borderColor: "border.main",
                width: "40px",
                height: "40px",
                minWidth: "unset",
              }}
              variant="outlined"
              onClick={handleFilterClick}
            >
              <img src="/assets/images/icons/table/filter.svg" alt="" />
            </Button>
          </Badge>

          {/* filter menu */}
          <Popover
            open={filterOpen}
            anchorEl={filterAnchorEl}
            onClose={handleFilterClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            PaperProps={{
              elevation: 1,
              sx: {
                borderRadius: "0.75rem",
              },
            }}
          >
            <div style={{ padding: 16, minWidth: 200 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <strong>filters</strong>
                <Button size="small">reset</Button>
              </div>
              {/* {filters} */}
            </div>
          </Popover>
        </Box>
      </Box>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <Grid container spacing={4}>
          {Object.keys(boardSections).map((boardSectionKey) => (
            <Grid size={4} key={boardSectionKey}>
              <BoardSection
                id={boardSectionKey}
                title={boardSectionKey}
                tasks={boardSections[boardSectionKey]}
                openAddTask={openAddTask}
              />
            </Grid>
          ))}
          <DragOverlay dropAnimation={dropAnimation}>
            {task ? <TaskItem task={task} /> : null}
          </DragOverlay>
        </Grid>
      </DndContext>
    </>
  );
};

export default DndTasks;
