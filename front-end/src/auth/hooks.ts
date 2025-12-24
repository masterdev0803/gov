import { Auth, AuthContextType } from "./context";
import { fetchData } from "@/api/axiosInstance";
import { useLocation, useNavigate } from "react-router-dom";
import { useStoreState } from "zustand-x";
import { AuthStore } from "./store";
import config from "@/config";

const useAuth = (): AuthContextType => {
    const location = useLocation()
    const navigate = useNavigate()
    const [auth, setAuth] = useStoreState(AuthStore, "auth")
    const [loading, setLoading] = useStoreState(AuthStore, "loading")
    const [error, setError] = useStoreState(AuthStore, "error")

    const loginWithAuth = () => {
        window.location.href = config.auth0.serverUrl
    }

    const logout = () => {
        globalThis.location.href = `https://${config.auth0.domain}/v2/logout?client_id=${config.auth0.clientId}`
        localStorage.removeItem("authToken")
    }

    const updateAuth = () => {
        if (location.search.startsWith("?id_token=")) {
            setLoading(true)
            fetchData<Auth>(`/auth/auth0/callback${location.search}`).then(({ data, err }) => {
                if (err) {
                    navigate("/")
                    setError(err)
                } else {
                    if (data) {
                        if (data.jwt) {
                            localStorage.setItem("authToken", JSON.stringify(data))
                            setAuth(data)
                        }
                    } else {
                        const token = localStorage.getItem("authToken")
                        if (token) {
                            setAuth(JSON.parse(token))
                        }
                    }
                }
            }).catch((err) => {
                setError(err)
            }).finally(() => {
                setLoading(false)
            })
        } else {
            const token = localStorage.getItem("authToken")
            if (token) {
                setAuth(JSON.parse(token))
            }
        }
    }
    return {
        auth,
        loading,
        error,
        loginWithAuth,
        logout,
        updateAuth
    }
}

export {
    useAuth
}
