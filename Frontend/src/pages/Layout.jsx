import React, { useEffect } from "react";
import { Outlet, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import Loader from "../components/Loader";

const Layout = () => {
  const { user, loading } = useSelector((state) => state.auth);

  // ✅ If loading, show loader
  if (loading) {
    return <Loader />;
  }

  // ✅ If no user after loading is done, redirect to login
  if (!user && !loading) {
    return <Navigate to="/login" replace />;
  }

  // ✅ If user exists, show the dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default Layout;
