import SettingsButton from "@/Components/SettingsButton";
import { SvgColor } from "@/Components/SvgColor";
import { Box, IconButton, Typography } from "@mui/material";
import { INode } from "../folder.type";

const chipSx = {
  fontSize: "12px",
  fontWeight: "500",
  display: "flex",
  alignItems: "center",
  gap: ".25rem",
  border: "solid 1px",
  borderRadius: "4px",
  p: "2px 6px",
};

type Props = {
  folder: INode;
  onEdit?: () => void;
  onDelete?: () => void;
  onOpen?: () => void;
};

export default function FolderCard({ folder, onEdit, onDelete, onOpen }: Props) {
  const filesCount =
    folder.children?.filter((child) => child.type?.value === "file").length ??
    0;

  const menuItems = [
    ...(folder?.abilities?.update && onEdit
      ? [
          {
            label: "تعديل",
            icon: "/assets/images/icons/edit.svg",
            onClick: onEdit,
          },
        ]
      : []),
    ...(folder?.abilities?.delete && onDelete
      ? [
          {
            label: "حذف",
            icon: "/assets/images/icons/delete.svg",
            color: "#B42318",
            onClick: onDelete,
          },
        ]
      : []),
  ];

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        p: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
        borderRadius: "16px",
        height: 1,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            backgroundColor: "#ECFDF3",
            display: "grid",
            placeItems: "center",
          }}
        >
          <SvgColor
            color="#067647"
            width={22}
            src="/assets/images/icons/document.svg"
          />
        </Box>

        {menuItems.length > 0 && <SettingsButton menuItems={menuItems} />}
      </Box>

      <Typography sx={{ color: "#1F2A37", fontSize: "18px", fontWeight: "700" }}>
        {folder.name}
      </Typography>

      <Box sx={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
        {folder.department_name && (
          <Typography
            component="span"
            sx={{
              ...chipSx,
              color: "#1849A9",
              backgroundColor: "#EFF8FF",
              borderColor: "#B2DDFF",
            }}
          >
            <SvgColor
              color="#1849A9"
              width={12}
              src="/assets/images/icons/nav/building.svg"
            />
            {folder.department_name}
          </Typography>
        )}

        <Typography
          component="span"
          sx={{
            ...chipSx,
            color: "#1F2A37",
            backgroundColor: "#F9FAFB",
            borderColor: "#E5E7EB",
          }}
        >
          <SvgColor
            color="#1F2A37"
            width={12}
            src="/assets/images/icons/document.svg"
          />
          {filesCount} ملف
        </Typography>
      </Box>

      <IconButton
        onClick={onOpen}
        disabled={!onOpen}
        sx={{ width: "32px", height: "32px", mt: "auto", alignSelf: "flex-end" }}
      >
        <img src="/assets/images/icons/arrow-nav.svg" alt="" width={20} />
      </IconButton>
    </Box>
  );
}
