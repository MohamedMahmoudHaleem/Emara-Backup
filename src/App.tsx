import { Suspense } from "react";
import "./App.css";
import RenderFallback from "./Components/RenderFallback";
import { SettingsContextProvider } from "./Contexts/SettingsContext";
import Router from "./Router/Router";
import { ErrorBoundary } from "./utils/Providers/ErrorBoundry/ErrorBoundry";
import MuiThemeProvider from "./utils/Providers/MuiThemeProvider/MuiThemeProvider";
import QueryProvider from "./utils/Providers/QueryProvider/QueryProvider";
import CustomSnackbarProvider from "./utils/Providers/SnackbarProvider/SnackbarProvider";

function App() {
  return (
    <MuiThemeProvider>
      <Suspense fallback={<RenderFallback />}>
        <QueryProvider>
          <SettingsContextProvider>
            <ErrorBoundary>
              <CustomSnackbarProvider>
                <Router />
              </CustomSnackbarProvider>
            </ErrorBoundary>
          </SettingsContextProvider>
        </QueryProvider>
      </Suspense>
    </MuiThemeProvider>
  );
}

export default App;
