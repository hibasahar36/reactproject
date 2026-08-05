import { Navigate } from "react-router-dom";

function ProtectedRoutes({ currentUser, children }) {
    return currentUser ? children : <Navigate to="/" replace />;
}

export default ProtectedRoutes;