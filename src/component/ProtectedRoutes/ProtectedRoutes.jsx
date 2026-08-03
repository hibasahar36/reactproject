import { Navigate } from "react-router-dom"

function ProtectedRoutes({ currentUser, children }) {
    if (!currentUser) {
        return <Navigate to="/" replace />
    }
    return children
}
export default ProtectedRoutes