import { Navigate } from "react-router-dom"

function PublicRoutes({ currentUser, children }) {
    if (currentUser) {
        return <Navigate to="/Post" replace />
    }
    return children
}
export default PublicRoutes