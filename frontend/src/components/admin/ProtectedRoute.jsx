import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { adminApi } from "../../lib/adminApi";

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const run = async () => {
      const token = localStorage.getItem("admin_token");
      if (!token) {
        setStatus("unauthorized");
        return;
      }

      try {
        await adminApi.verify();
        setStatus("authorized");
      } catch {
        localStorage.removeItem("admin_token");
        setStatus("unauthorized");
      }
    };

    run();
  }, []);

  if (status === "checking") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-lg">Checking admin access...</div>
      </div>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}