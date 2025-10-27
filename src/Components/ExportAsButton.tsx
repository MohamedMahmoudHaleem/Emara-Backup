import { Box, MenuItem, Select } from "@mui/material";
import { SvgColor } from "./SvgColor";

const CustomSelectIcon = (props: { className?: string }) => {
  return (
    <Box {...props} id="select-icon">
      <SvgColor
        src="/assets/images/icons/chevron-down.svg"
        width={20}
        color="black"
      />
    </Box>
  );
};

export default function ExportAsButton() {
  return (
    <Select
      id="residence-select"
      // value={residence}
      // onChange={handleChangeResidence}
      IconComponent={CustomSelectIcon}
      sx={{
        "& #select-icon": {
          left: 8,
          right: "auto",
          pointerEvents: "none",
          top: "calc(50% - 10px)",
          transform: "none",
        },
        "& #residence-select": { pr: 2 },
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": { border: "none" },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        pl: 2.5,
        backgroundColor: "#F3F4F6",
        fontWeight: 900,
        border: "none",
      }}
      displayEmpty
      renderValue={(selected: string) => {
        if (!selected) {
          return (
            <em
              style={{
                color: "black",
                display: "flex",
                alignItems: "center",
                gap: ".5rem",
              }}
            >
              <SvgColor src="/assets/images/icons/arrow-c.svg" color="black" />
              تصدير كـ
            </em>
          );
        }

        return selected;
      }}
    >
      <MenuItem value={10}> الخبر 1</MenuItem>
      <MenuItem value={20}> الخبر 2</MenuItem>
      <MenuItem value={30}> الخبر 3</MenuItem>
    </Select>
  );
}
