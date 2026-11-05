import SettingsButton from "@/Components/SettingsButton";
import { SvgColor } from "@/Components/SvgColor";
import { Box, IconButton, Typography } from "@mui/material";
import { useMemo } from "react";
import { INode } from "../folder.type";
import { blueChipSx, cardIconSx, cardSx, greyChipSx } from "./cardStyles";

type Props = {
  folder: INode;
  onEdit?: () => void;
  onDelete?: () => void;
  onShare?: () => void;
  onOpen?: () => void;
};

const countFiles = (folder: INode): number => {
  return (
    folder.children?.reduce((count, child) => {
      if (child.type?.value === "file") {
        return count + 1;
      }

      return count + countFiles(child);
    }, 0) ?? 0
  );
};


export default function FolderCard({
  folder,
  onEdit,
  onDelete,
  onShare,
  onOpen,
}: Props) {
const filesCount = useMemo(() => countFiles(folder), [folder]);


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
    ...(folder?.abilities?.share && onShare
      ? [
          {
            label: "مشاركة",
            icon: "/assets/images/icons/sent.svg",
            onClick: onShare,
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
      onClick={onOpen}
      sx={{ ...cardSx, cursor: onOpen ? "pointer" : "default" }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={cardIconSx}>
          <SvgColor
            color="#067647"
            width={22}
            src="/assets/images/icons/folder.svg"
          />
        </Box>

        {menuItems.length > 0 && <SettingsButton menuItems={menuItems} />}
      </Box>

      <Typography sx={{ color: "#1F2A37", fontSize: "18px", fontWeight: "700" }}>
        {folder.name}
      </Typography>

      <Box sx={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
        {folder.department_name && (
          <Typography component="span" sx={blueChipSx}>
            <SvgColor
              color="#1849A9"
              width={12}
              src="/assets/images/icons/nav/building.svg"
            />
            {folder.department_name}
          </Typography>
        )}

        {filesCount !== undefined && (
          <Typography component="span" sx={greyChipSx}>
            <SvgColor
              color="#1F2A37"
              width={12}
              src="/assets/images/icons/document.svg"
            />
            {filesCount} ملف
          </Typography>
        )}
      </Box>

      <IconButton
        disabled={!onOpen}
        sx={{ width: "32px", height: "32px", mt: "auto", alignSelf: "flex-end" }}
      >
        <img src="/assets/images/icons/arrow-nav.svg" alt="" width={20} />
      </IconButton>
    </Box>
  );
}
