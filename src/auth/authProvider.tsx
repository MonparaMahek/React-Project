import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { RootState } from "../redux/loginStore";

interface props {
    children: React.ReactNode;
}

export default function authProvider({ children }: props) {
    const isAuth = useSelector((state: RootState) => state.loginauth.isAuthenticated);
    if (!isAuth) {
        return <Navigate to='/' replace />
    }
    return (
        <>
            {children}
        </>
    )
}