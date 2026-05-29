import { Navigate } from "react-router-dom";
import { getCookie } from "../utils/getCookies"; 
import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
    const token = getCookie("access");
console.log("Token in ProtectedRoute:", token);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;