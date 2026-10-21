import SettingsButton from "@/Components/SettingsButton";
import { SvgColor } from "@/Components/SvgColor";
import { Avatar, Box, Tooltip, Typography } from "@mui/material";
import { INode } from "../folder.type";
import { blueChipSx, cardIconSx, cardSx, greyChipSx } from "./cardStyles";
import useDownloadNode from "./useDownloadNode";

type Props = {
  file: INode;
  onView?: () => void;
  onShare?: () => void;
  onDelete?: () => void;
};

export default function FileCard({ file, onView, onShare, onDelete }: Props) {
  const { download, isDownloading } = useDownloadNode(file);

  const menuItems = [
    ...(file?.abilities?.view
      ? [
          {
            label: "عرض",
            icon: "/assets/images/icons/eye.svg",
            onClick: onView,
          },
        ]
      : []),
    ...(file?.abilities?.download
      ? [
          {
            label: "تحميل",
            icon: "/assets/images/icons/download.svg",
            onClick: () => download(),
            loading: isDownloading,
          },
        ]
      : []),
    ...(file?.abilities?.share
      ? [
          {
            label: "مشاركة",
            icon: "/assets/images/icons/sent.svg",
            onClick: onShare,
          },
        ]
      : []),
    ...(file?.abilities?.delete && onDelete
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
    <Box sx={cardSx}>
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
            src="/assets/images/icons/file.svg"
          />
        </Box>

        {menuItems.length > 0 && <SettingsButton menuItems={menuItems} />}
      </Box>

      <Typography sx={{ color: "#1F2A37", fontSize: "18px", fontWeight: "700" }}>
        {file.name}
      </Typography>

      <Box sx={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
        <Typography component="span" sx={{ ...blueChipSx, direction: "ltr" }}>
          <SvgColor
            color="#1849A9"
            width={12}
            src="/assets/images/icons/drive.svg"
          />
          {file.size?.human}
        </Typography>

        {file.extension && (
          <Typography
            component="span"
            sx={{ ...greyChipSx, textTransform: "uppercase" }}
          >
            <SvgColor
              color="#1F2A37"
              width={12}
              src="/assets/images/icons/document.svg"
            />
            {file.extension}
          </Typography>
        )}
      </Box>

      {file.owner && (
        <Tooltip title={file.owner.name}>
          <Avatar
            src={file.owner.avatar?.url}
            alt={file.owner.name}
            sx={{ width: 32, height: 32, mt: "auto" }}
          />
        </Tooltip>
      )}
    </Box>
  );
}
