import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { UserProvider } from "./context/UserContext.tsx";
import { Catalogue } from "./pages/Catalogue.tsx";
import { Saved } from "./pages/Saved.tsx";
import "./App.css";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <nav>
          <Link to="/catalogue">Catálogo</Link> |{" "}
          <Link to="/saved">Guardadas</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Navigate to="/catalogue" replace />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="*" element={<Navigate to="/catalogue" replace />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
