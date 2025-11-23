import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import ResumeBuilder from "./pages/ResumeBuilder";
import Preview from "./pages/Preview";
import Login from "./pages/Login.jsx"; // <-- UNCOMMENT THIS
import { useDispatch } from "react-redux";
import api from "./configs/api";
import { login, setLoading } from "./app/features/AuthSlice.js";
import { Toaster } from "react-hot-toast";

const App = () => {
  const dispatch = useDispatch();

  React.useEffect(() => {
    const getUserData = async () => {
      const token = localStorage.getItem("token");
      try {
        if (token) {
          const { data } = await api.get("/api/users/data", {
            headers: { Authorization: token },
          });
          if (data.user) {
            dispatch(login({ token, user: data.user }));
          }
        } else {
          dispatch(setLoading(false));
        }
      } catch (error) {
        console.error("getUserData error:", error);
        dispatch(setLoading(false));
      }
    };

    getUserData();
  }, [dispatch]);

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Login Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="builder/:resumeId" element={<ResumeBuilder />} />
        </Route>

        <Route path="/view/:resumeId" element={<Preview />} />
      </Routes>
    </>
  );
};

export default App;
