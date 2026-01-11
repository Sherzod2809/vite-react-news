import React, { use, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthStorе } from "../store/auth-store";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuthStorе();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/admin/login");
    }
  }, [isLoggedIn, navigate]);

  return <>{children}</>;
};

export default ProtectedRoute;
