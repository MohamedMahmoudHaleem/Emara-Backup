import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { getNotesService } from "@/services/notes";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import CustomCard from "@Components/CustomCard";
import CustomPagination from "@Components/CustomTable/CustomPagination";
import TableTopBar from "@Components/CustomTable/TableTopBar";
import SectionTitle from "@Components/SectionTitle";
import { Box, Button, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { TNote } from "./note.type";
import NoteCard from "./NoteCard";
import NotesCharts from "./NotesCharts/NotesCharts";
import CreateNotesModal from "./NotesModal/CreateNotesModal";
import EditNotesModal from "./NotesModal/EditNotesModal/EditNotesModal";

const NotesCounts = {
  total: {
    title: "إجمالي الملاحظات",
    icon: "/assets/images/icons/notes/sticky-note.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  favorite: {
    title: "الملاحظات المفضلة",
    icon: "/assets/images/icons/Astar.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  pinned: {
    title: "الملاحظات المثبتة",
    icon: "/assets/images/icons/notes/pin.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  deleted: {
    title: "الملاحظات المحذوفة",
    icon: "/assets/images/icons/files/deleted.svg",
    iconColor: "#B42318",
    iconBgColor: "#FEF3F2",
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
      <SectionTitle title="الملاحظات" />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {Object.entries(NotesCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={key}>
            <CustomCard
              count={counts?.[key]}
              title={item.title}
              icon={item.icon}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>

      <NotesCharts />

      <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2, mt: 4 }}>
        <TableTopBar
          title="الملاحظات"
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
          buttons={
            <AuthorizationBoundary isElement permissions={"notes.create"}>
              <Button
                variant="contained"
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/plus-circle.svg"
                  />
                }
                onClick={() => openNotesModal()}
              >
                إضافة ملاحظة جديدة
              </Button>
            </AuthorizationBoundary>
          }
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
      </Box>
    </>
  );
}
