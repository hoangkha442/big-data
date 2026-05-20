import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import Frame from "@pigdata/components/Frame";
import { sideMenu } from "@pigdata/config";

const PrivateRoute = () => {
  const user = useAuth();
  console.log('tokenChecked', user.token)

  if (!user.token) return <Navigate to="/login" />;

  return <Frame config={sideMenu} />;
};

export default PrivateRoute;