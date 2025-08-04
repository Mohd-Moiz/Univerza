// Routing configuration
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProductsPage from '../presentation/pages/Products';
import OrdersPage from '../presentation/pages/Orders';
import CategoriesPage from '../presentation/pages/Categories';
import DeliveryPartnersPage from '../presentation/pages/DeliveryPartners';
import UsersPage from '../presentation/pages/Users';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/delivery-partners" element={<DeliveryPartnersPage />} />
      <Route path="/users" element={<UsersPage />} />
    </Routes>
  );
}

export default AppRoutes;
