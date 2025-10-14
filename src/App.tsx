import "./App.css";
import MuiThemeProvider from "./Providers/MuiThemeProvider/MuiThemeProvider";
import Router from "./Router/Router";

function App() {
  return (
    <MuiThemeProvider>
      <Router />
    </MuiThemeProvider>
  );
}

export default App;
