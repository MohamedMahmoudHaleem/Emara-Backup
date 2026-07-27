import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { Box, InputAdornment, MenuItem, Select } from "@mui/material";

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

export default function FilterSelect({
  value = "monthly",
  setValue,
}: {
  value?: string;
  setValue: React.Dispatch<React.SetStateAction<string | undefined>>;
}) {
  const { enums } = useEnums();

  return (
    <Select
      id="residence-select"
      value={value}
      onChange={(e) => setValue(e?.target?.value)}
      IconComponent={CustomSelectIcon}
      startAdornment={
        <InputAdornment position="start">
          <img src="/assets/images/icons/table/filter.svg" alt="" />
        </InputAdornment>
      }
    >
      {enums?.statistics?.period?.map((p: { label: string; value: string }) => (
        <MenuItem key={p?.value} value={p?.value}>
          {p?.label}
        </MenuItem>
      ))}
    </Select>
  );
}
