import { Stack, Switch, Typography } from "@mui/material";
import { type ReactNode } from "react";

/**
 * Label sitting above a field inside the settings panel (14px, right aligned).
 */
export function SettingsFieldLabel({ children }: { children: ReactNode }) {
  return (
    <Typography
      sx={{
        fontSize: 14,
        lineHeight: "20px",
        color: "rgba(22, 22, 22, 1)",
        textAlign: "start",
      }}
    >
      {children}
    </Typography>
  );
}

export function SettingsField({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <Stack gap="8px">
      <SettingsFieldLabel>{label}</SettingsFieldLabel>
      {children}
    </Stack>
  );
}

/**
 * Label on the reading-start side with the switch pushed to the far end,
 * matching the "السماح بأنواع ملفات محددة" / "العنصر مطلوب" rows.
 */
export function SettingsSwitchRow({
  label,
  checked,
  onChange,
  disabled = false,
}: {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between">
      <Typography
        sx={{
          fontSize: 16,
          lineHeight: "24px",
          color: "rgba(22, 22, 22, 1)",
        }}
      >
        {label}
      </Typography>

      <Switch
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        disabled={disabled}
      />
    </Stack>
  );
}
