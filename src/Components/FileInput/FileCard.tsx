import { IAttachment } from "@/types/attachment.type";
import { Box, IconButton, Typography } from "@mui/material";
import { SvgColor } from "../SvgColor";

type Props = {
  file: IAttachment | File;
  readOnly?: boolean;
  onDelete?: () => void;
};

export default function FileCard({ file, readOnly, onDelete }: Props) {
  return (
    <Box
      sx={{
        backgroundColor: "#F9FAFB",
        borderRadius: "4px",
        m: 2,
        p: 2,
        width: "274px",
      }}
    >
      <img width={242} src="/assets/images/icons/doc-preview.svg" />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
          }}
        >
          <SvgColor src="/assets/images/icons/file.svg" color="black" />
          <Typography
            variant="button"
            sx={{
              WebkitLineClamp: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              wordBreak: "break-word",
              whiteSpace: "pre-line",
              width: 1,
              flexGrow: 1,
            }}
          >
            {file instanceof File ? file?.name : file?.file_name}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
          }}
        >
          <IconButton size="small" sx={{ p: "6px" }}>
            <SvgColor
              width={20}
              src="/assets/images/icons/eye.svg"
              color="black"
            />
          </IconButton>

          <IconButton size="small" sx={{ p: "6px" }}>
            <SvgColor
              width={20}
              src="/assets/images/icons/download.svg"
              color="black"
            />
          </IconButton>

          {!readOnly && (
            <IconButton size="small" sx={{ p: "6px" }} onClick={onDelete}>
              <SvgColor
                width={20}
                src="/assets/images/icons/delete.svg"
                color="red"
              />
            </IconButton>
          )}
        </Box>
      </Box>
    </Box>
  );
}
