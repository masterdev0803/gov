import { useNavigate } from "react-router-dom";
import { useAuth } from "@/auth/hooks"
import { JSX, useEffect } from "react"

export const HomePage = (): JSX.Element => {
    const navigate = useNavigate()
    const { auth } = useAuth()
    useEffect(() => {
        if (auth) {
            navigate("/dashboard")
        }
    })
    return (
        <div>
        </div>
    )
}