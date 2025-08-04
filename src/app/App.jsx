// App startup (routing, theming, auth guards)
import React from "react";
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../styles/theme';

import AppRoutes from './routes';
import UniqueLayout from '../presentation/components/UniqueLayout';
import { FaBoxOpen, FaShoppingCart, FaTags, FaTruck, FaUsers } from 'react-icons/fa';
import Login from '../presentation/pages/Login';
import { useEffect, useState } from 'react';
import { auth } from '../infrastructure/firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';

const navLinks = [
  { to: '/products', label: 'Products', icon: <FaBoxOpen /> },
  { to: '/orders', label: 'Orders', icon: <FaShoppingCart /> },
  { to: '/categories', label: 'Categories', icon: <FaTags /> },
  { to: '/delivery-partners', label: 'Delivery Partners', icon: <FaTruck /> },
  { to: '/users', label: 'Users', icon: <FaUsers /> },
];

// SidebarNavLink is no longer needed; replaced with MUI ListItem below.

function App() {
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      setAuthUser(user);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);
  if (authLoading) return null;
  if (!authUser) return <Login onLogin={() => setAuthUser(auth.currentUser)} />;
  // Use the new UniqueLayout for a custom original look
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UniqueLayout>
        <AppRoutes />
      </UniqueLayout>
    </ThemeProvider>
  );
}

const navLinkStyle = {
  display: 'block',
  padding: '16px 32px',
  color: '#fff',
  textDecoration: 'none',
  fontSize: 18,
  borderRadius: 8,
  margin: '4px 0',
  transition: 'background 0.2s',
};


export default App;
