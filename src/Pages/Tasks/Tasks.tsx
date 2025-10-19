import { Grid } from "@mui/material";
import CustomCard from "../../Components/ui/CustomCard";
import DndTasks from "./DndTasks/DndTasks";

export default function Tasks() {
  return (
    <>
      <Grid container spacing={3} sx={{ pb: 4 }}>
        {Array.from({ length: 3 }).map((_, index) => (
          <Grid key={index} size={{ xs: 12, lg: 4 }}>
            <CustomCard
              title="مهمة قيد التنفيذ"
              count={5}
              icon="/assets/images/icons/airplane.svg"
            />
          </Grid>
        ))}
      </Grid>

      <DndTasks />
    </>
  );
}
