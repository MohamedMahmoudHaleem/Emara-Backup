import "./App.css";
import Router from "./Router/Router";
import { ErrorBoundary } from "./utils/Providers/ErrorBoundry/ErrorBoundry";
import MuiThemeProvider from "./utils/Providers/MuiThemeProvider/MuiThemeProvider";
import CustomSnackbarProvider from "./utils/Providers/SnackbarProvider/SnackbarProvider";

function App() {
  return (
    <MuiThemeProvider>
      <ErrorBoundary>
        <CustomSnackbarProvider>
          <Router />
        </CustomSnackbarProvider>
      </ErrorBoundary>
    </MuiThemeProvider>
  );
}

export default App;
