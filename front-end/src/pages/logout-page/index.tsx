import { useAuth } from "@/auth/hooks"

export const LogoutPage = () => {
    const { logout } = useAuth()
    logout()
    return (
        <></>
    )
}