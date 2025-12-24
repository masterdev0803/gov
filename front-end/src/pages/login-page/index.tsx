import { useAuth } from "@/auth/hooks";

export const LoginPage = () => {
    const { loginWithAuth } = useAuth()
    loginWithAuth()
    return (
        <></>
    )
}