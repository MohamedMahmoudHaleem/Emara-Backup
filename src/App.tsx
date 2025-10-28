import "./App.css";
import Router from "./Router/Router";
import { ErrorBoundary } from "./utils/Providers/ErrorBoundry/ErrorBoundry";
import MuiThemeProvider from "./utils/Providers/MuiThemeProvider/MuiThemeProvider";
import QueryProvider from "./utils/Providers/QueryProvider/QueryProvider";
import CustomSnackbarProvider from "./utils/Providers/SnackbarProvider/SnackbarProvider";

function App() {
  return (
    <QueryProvider>
      <MuiThemeProvider>
        <ErrorBoundary>
          <CustomSnackbarProvider>
            <Router />
          </CustomSnackbarProvider>
        </ErrorBoundary>
      </MuiThemeProvider>
    </QueryProvider>
  );
}

export default App;
