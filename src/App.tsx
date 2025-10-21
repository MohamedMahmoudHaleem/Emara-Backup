import "./App.css";
import MuiThemeProvider from "./utils/Providers/MuiThemeProvider/MuiThemeProvider";
import CustomSnackbarProvider from "./utils/Providers/SnackbarProvider/SnackbarProvider";
import Router from "./Router/Router";

function App() {
  return (
    <MuiThemeProvider>
      <CustomSnackbarProvider>
        <Router />
      </CustomSnackbarProvider>
    </MuiThemeProvider>
  );
}

export default App;
