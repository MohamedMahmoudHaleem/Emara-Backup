import { Suspense } from "react";
import "./App.css";
import RenderFallback from "./Components/RenderFallback";
import Router from "./Router/Router";
import { ErrorBoundary } from "./utils/Providers/ErrorBoundry/ErrorBoundry";
import MuiThemeProvider from "./utils/Providers/MuiThemeProvider/MuiThemeProvider";
import QueryProvider from "./utils/Providers/QueryProvider/QueryProvider";
import CustomSnackbarProvider from "./utils/Providers/SnackbarProvider/SnackbarProvider";

function App() {
  return (
    <Suspense fallback={<RenderFallback />}>
      <QueryProvider>
        <MuiThemeProvider>
          <ErrorBoundary>
            <CustomSnackbarProvider>
              <Router />
            </CustomSnackbarProvider>
          </ErrorBoundary>
        </MuiThemeProvider>
      </QueryProvider>
    </Suspense>
  );
}

export default App;
