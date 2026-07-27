import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getNotesService } from "@/services/notes";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomPagination from "@Components/CustomTable/CustomPagination";
import TableTopBar from "@Components/CustomTable/TableTopBar";
import SectionTitle from "@Components/SectionTitle";
import { Button, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { TNote } from "./note.type";
import NoteCard from "./NoteCard";
import CreateNotesModal from "./NotesModal/CreateNotesModal";
import EditNotesModal from "./NotesModal/EditNotesModal/EditNotesModal";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";

const NotesCounts = {
  total: {
    title: "إجمالي الملاحظات",
    icon: "/assets/images/icons/notes/sticky-note.svg",
  },
  favorite: {
    title: "الملاحظات المفضلة",
    icon: "/assets/images/icons/Astar.svg",
  },
  pinned: {
    title: "الملاحظات المثبتة",
    icon: "/assets/images/icons/notes/pin.svg",
  },
};

export default function Notes() {
  const { enums } = useEnums();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [currentPage, setCurrentPage] = useState(1);
  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TNote | null;
    isEditing?: boolean;
  }>({ open: false });

  const openNotesModal = (data?: TNote, isEditing?: boolean) =>
    setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const { data } = useQuery({
    queryFn: () =>
      getNotesService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-notes", currentPage, q, filters],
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
          <AuthorizationBoundary isElement permissions={"notes.create"}>
            <Button
              startIcon={<img src="/assets/images/icons/plus-circle.svg" />}
              variant="contained"
              onClick={() => openNotesModal()}
            >
              إضافة ملاحظة جديدة
            </Button>
          </AuthorizationBoundary>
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

      <TableTopBar
        title="جميع الملاحظات"
        hasSearch
        filters={[
          {
            type: "date-range",
            label: "تاريخ الطلب",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },
          {
            label: "عنوان الملاحظة",
            name: "title",
            type: "text",
          },
          {
            name: "type",
            label: " نوع الملاحظة",
            type: "select",
            options: enums?.notes?.type,
          },
          {
            name: "is_favorite",
            label: "إضافة كمفضلة",
            type: "checkbox",
          },
          {
            name: "is_pinned",
            label: "إضافة كمثبتة",
            type: "checkbox",
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        searchText={search}
        setSearchText={setSearch}
      />

      <Grid container spacing={2}>
        {notes?.map((note: TNote) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={note.id}>
            <NoteCard note={note} openNotesModal={openNotesModal} />
          </Grid>
        ))}
      </Grid>
      <CreateNotesModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditNotesModal
        open={
          openRequestModal?.request?.id && openRequestModal
            ? openRequestModal
            : { open: false }
        }
        onClose={handleCloseModal}
      />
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
