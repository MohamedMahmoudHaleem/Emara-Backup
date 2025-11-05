import { Box, Typography } from "@mui/material";
import { SvgColor } from "../SvgColor";

type Props = { file: File; readOnly?: boolean };

export default function FileCard({ file, readOnly }: Props) {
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
            {file.name}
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
          <SvgColor src="/assets/images/icons/eye.svg" color="black" />
          <SvgColor src="/assets/images/icons/download.svg" color="black" />
          {!readOnly && (
            <SvgColor src="/assets/images/icons/delete.svg" color="red" />
          )}
        </Box>
      </Box>
    </Box>
  );
}
