import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import Footer from "./components/Footer";

function AppContent() {
  const location = useLocation();

  return (
    <>
      {/* TOPBAR */}
      {location.pathname !== "/login" && (
        <div className="topbar">
          Grupo 2 | Desarrollo Web | Proyecto React
        </div>
      )}

      {/* NAVBAR */}
      {location.pathname !== "/login" && <Navbar />}

      <main>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          <Route
            path="/product/:id"
            element={
              <PrivateRoute>
                <ProductDetail />
              </PrivateRoute>
            }
          />

          <Route
            path="/add"
            element={
              <PrivateRoute>
                <AddProduct />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>

      {/* FOOTER */}
      {location.pathname !== "/login" && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;