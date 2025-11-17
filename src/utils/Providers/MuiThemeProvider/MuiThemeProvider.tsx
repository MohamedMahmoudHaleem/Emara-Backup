import { useSettings } from "@/Contexts/SettingsContext";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import rtlPlugin from "@mui/stylis-plugin-rtl";
import React from "react";
import { prefixer } from "stylis";
import getTheme from "./theme";

const rtlCache = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

type Props = { children: React.ReactNode };

export default function MuiThemeProvider({ children }: Props) {
  const { settings } = useSettings();
  return (
    <CacheProvider value={rtlCache}>
      <ThemeProvider theme={getTheme(settings?.["appearance.font_size"])}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}
