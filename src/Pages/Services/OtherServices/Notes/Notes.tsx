import { getNotesService } from "@/services/notes";
import useToaster from "@/utils/hooks/useSnackbar";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomPagination from "@Components/CustomTable/CustomPagination";
import TableTopBar from "@Components/CustomTable/TableTopBar";
import SectionTitle from "@Components/SectionTitle";
import { Button, Grid } from "@mui/material";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import NoteCard from "./NoteCard";
import { TNoteRequest } from "./note.type";

const NotesCounts = {
  total: {
    title: "إجمالي الملاحظات",
    icon: "/assets/images/icons/note.svg",
  },
  pinned: {
    title: "الملاحظات المفضلة",
    icon: "/assets/images/icons/calendar.svg",
  },
  favorite: {
    title: "الملاحظات المثبتة",
    icon: "/assets/images/icons/reload.svg",
  },
};

export default function ShareFiles() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useQuery({
    queryFn: async () => getNotesService({ page: currentPage }),
    queryKey: ["notes", currentPage],
  });
  const { counts, notes, meta } = data || {};
  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات" },
          { name: "خدمات أخرى" },
          { name: "الملاحظات" },
        ]}
      />

      <SectionTitle
        title="الملاحظات"
        description="دوّن أفكارك وملاحظاتك المهمة الخاصة بك"
        button={
          <Button
            startIcon={<img src="/assets/images/icons/plus.svg" />}
            variant="contained"
          >
            إضافة ملاحظة جديدة
          </Button>
        }
        sx={{ my: 4 }}
      />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {Object.entries(NotesCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
            <CustomCard
              count={counts && counts[key]}
              title={item.title}
              icon={item.icon}
            />
          </Grid>
        ))}
      </Grid>

      <TableTopBar title="جميع الملاحظات" hasSearch filters />

      <Grid container spacing={2}>
        {notes?.map((note: TNoteRequest) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={note.id}>
            <NoteCard note={note} />
          </Grid>
        ))}
      </Grid>

      <CustomPagination
        page={currentPage}
        totalPages={meta?.last_page}
        totalItems={meta?.total}
        itemsPerPage={12}
        onPageChange={setCurrentPage}
      />
    </>
  );
}
