import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Home from "./Home";
import Electronics from "./Electronics";
import Kids from "./Kids";
import Mens from "./Mens";
import Footer from "./Footer";
import Women from "./Women";
import { useState, useEffect } from "react";
import Signup from "./Signup";
import Login from "./Login";
import ForgotPassword from "./ForgotPassword";
import ProtectedRoute from "./ProtectedRoute";
import Cart from "./Cart";
import Wishlist from "./Wishlist";
import { useLocation } from "react-router-dom";
import HelpSupport from "./HelpSupport";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
};

function App() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Header
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
      />

      <Routes>
        <Route path="/Signup" element={<Signup />} />

        <Route path="/Login" element={<Login />} />

        <Route path="/ForgotPassword" element={<ForgotPassword />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Electronics"
          element={
            <ProtectedRoute>
              <Electronics search={search} sort={sort} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Kids"
          element={
            <ProtectedRoute>
              <Kids search={search} sort={sort} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Mens"
          element={
            <ProtectedRoute>
              <Mens search={search} sort={sort} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Women"
          element={
            <ProtectedRoute>
              <Women search={search} sort={sort} />
            </ProtectedRoute>
          }
        />

        <Route path="/Cart" element={<Cart />} />

        <Route path="/Wishlist" element={<Wishlist />} />
        <Route path="/HelpSupport" element={<HelpSupport />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
