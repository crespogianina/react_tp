import { Routes, Route } from "react-router-dom";
import ListaPage from "./pages/ListaPage";
import FormularioPage from "./pages/FormularioPage";
import EditarPage from "./pages/EditarPage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/NavBar";
import PrivateRoute from "./routes/PrivateRoute";
import { useAuth } from "./context/AuthContext";
import PublicaPage from "./pages/PublicaPage";

function App() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/publica" element={<PublicaPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/lista"
          element={
            <PrivateRoute>
              <ListaPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/nuevo"
          element={
            <PrivateRoute rol="admin">
              <FormularioPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/editar/:id"
          element={
            <PrivateRoute rol="admin">
              <EditarPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
