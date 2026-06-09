import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import {
  onAuthStateChanged,
  signOut
} from "firebase/auth";

import {
  ref,
  onValue
} from "firebase/database";

import { auth, db } from "./firebase";

import Navbar from "./components/Navbar";
import NotificationPanel from "./components/NotificationPanel";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import AddProduct from "./pages/AddProduct";
import MyProducts from "./pages/MyProducts";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Inbox from "./pages/Inbox";
import Chat from "./pages/Chat";
import Admin from "./pages/Admin";
import EditProduct from "./pages/EditProduct";
import SellerProfile from "./pages/SellerProfile";

function MainApp() {
  const [darkMode, setDarkMode] =
    useState(false);

  const [user, setUser] =
    useState(null);

  const [notifications,
    setNotifications] =
    useState([]);

  const [showNotif,
    setShowNotif] =
    useState(false);

  useEffect(() => {
    const saved =
      localStorage.getItem(
        "darkMode"
      );

    if (saved) {
      setDarkMode(
        JSON.parse(saved)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "darkMode",
      JSON.stringify(
        darkMode
      )
    );
  }, [darkMode]);

  useEffect(() => {
    const unsubscribe =
      onAuthStateChanged(
        auth,
        (currentUser) => {
          setUser(
            currentUser
          );
        }
      );

    return () =>
      unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }

    const notifRef =
      ref(
        db,
        "notifications/" +
          user.uid
      );

    onValue(
      notifRef,
      (snapshot) => {
        const data =
          snapshot.val();

        if (!data) {
          setNotifications(
            []
          );
          return;
        }

        const arr =
          Object.keys(data).map(
            (key) => ({
              id: key,
              ...data[key]
            })
          );

        setNotifications(
          arr.reverse()
        );
      }
    );
  }, [user]);

  const logout =
    async () => {
      await signOut(auth);
    };

  return (
    <div
      style={{
        background:
          darkMode
            ? "#121212"
            : "#F3E7D1",
        minHeight:
          "100vh",
        color:
          darkMode
            ? "#ffffff"
            : "#000000",
        transition:
          "0.3s"
      }}
    >
      <Navbar
        user={user}
        logout={logout}
        notifications={
          notifications
        }
        showNotif={
          showNotif
        }
        setShowNotif={
          setShowNotif
        }
        darkMode={
          darkMode
        }
        setDarkMode={
          setDarkMode
        }
      />

      {showNotif && (
        <NotificationPanel
          notifications={
            notifications
          }
        />
      )}

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={
            <Login />
          }
        />

        <Route
          path="/add"
          element={
            <AddProduct />
          }
        />

        <Route
          path="/my"
          element={
            <MyProducts />
          }
        />

        <Route
          path="/wishlist"
          element={
            <Wishlist />
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails />
          }
        />

        <Route
          path="/inbox"
          element={
            <Inbox />
          }
        />

        <Route
          path="/chat/:chatId"
          element={
            <Chat />
          }
        />
        <Route
          path="/edit/:id"
          element={
            <EditProduct />
          }
        />

        <Route
          path="/admin"
          element={
            <Admin />
          }
        />
        <Route
          path="/seller/:sellerId"
          element={
            <SellerProfile />
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}