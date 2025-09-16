import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { HomePage } from "./pages/HomePage/HomePage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";
import { ShoppingCartPage } from "./pages/ShoppingCartPage/ShoppingCartPage";
import { ProductPage } from "./pages/ProductPage/ProductPage";
import { ProductDetailsPage } from "./pages/ProductDetailsPage/ProductDetailsPage";

export const Root = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route path="favorites" element={<FavoritesPage />} />
        
        <Route path="cart" element={<ShoppingCartPage />} />

        <Route path="phones">
          <Route index element={<ProductPage category="phones" />} />
          <Route path=":productId" element={<ProductDetailsPage />} />
        </Route>

        <Route path="tablets">
          <Route index element={<ProductPage category="tablets" />} />
          <Route path=":productId" element={<ProductDetailsPage />} />
        </Route>

        <Route path="accessories">
          <Route index element={<ProductPage category="accessories" />} />
          <Route path=":productId" element={<ProductDetailsPage />} />
        </Route>

      </Route>
    </Routes>
  </Router>
);
