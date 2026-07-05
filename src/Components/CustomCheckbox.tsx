import { Box, Checkbox, CheckboxProps } from "@mui/material";

type Props = { isDisabled?: boolean } & CheckboxProps;

const CheckboxIcon = ({ icon }: { icon: string }) => (
  <Box
    width={24}
    height={24}
    display="grid"
    sx={{ placeItems: "center" }}
    className="MuiSvgIcon-root"
  >
    <img width={18} src={`/assets/images/icons/checkbox/${icon}.svg`} alt="" />
  </Box>
);

export default function CustomCheckbox({
  isDisabled,
  disabled,
  sx,
  onClick,
  onChange,
  ...props
}: Props) {
  return (
    <Checkbox
      {...props}
      checkedIcon={<CheckboxIcon icon={disabled ? "readonly" : "checked"} />}
      disabled={isDisabled}
      sx={{
        cursor: disabled ? "default" : "pointer",
        ...sx,
      }}
      disableRipple={disabled}
      readOnly={disabled}
      onClick={(e, ...p) => {
        if (disabled) e.preventDefault();
        onClick?.(e, ...p);
      }}
      onChange={(e, v, ...p) => {
        if (disabled) e.preventDefault();
        if (!disabled) {
          onChange?.(e, v, ...p);
        }
      }}
      disableFocusRipple
      disableTouchRipple
    />
  );
}
