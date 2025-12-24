import { RouteObject, Outlet } from "react-router-dom";
import HomeLayout from "@/layouts/home-layout";
import { dashboardRoutes } from "./dashboard";

export const routes: RouteObject[] = [
    {
        element: (
            <HomeLayout>
                <Outlet />
            </HomeLayout>
        ),
        children: [
            {
                index: true,
                lazy: async () => {
                    const { HomePage } = await import("@/pages/home-page")
                    return {
                        Component: HomePage
                    }
                }
            }
        ]
    },
    {
        path: "register",
        lazy: async () => {
            const { RegisterPage } = await import("@/pages/register-page")
            return {
                Component: RegisterPage
            }
        }
    },
    {
        path: "login",
        lazy: async () => {
            const { LoginPage } = await import("@/pages/login-page")
            return {
                Component: LoginPage
            }
        }
    },
    {
        path: "logout",
        lazy: async () => {
            const { LogoutPage } = await import("@/pages/logout-page")
            return {
                Component: LogoutPage
            }
        }
    },
    {
        path: "*",
        lazy: async () => {
            const { NotFoundPage } = await import("@/pages/not-found-page")
            return {
                Component: NotFoundPage
            }
        }
    },
    dashboardRoutes
]