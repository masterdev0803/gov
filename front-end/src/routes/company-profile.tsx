import CompanyProfileLayout from "@/layouts/company-profile-layout";
import RegisterLayout from "@/layouts/company-profile-layout/register-layout";
import { Outlet, RouteObject } from "react-router-dom";

export const companyProfileRoutes: RouteObject = {
    path: "company-profile",
    element: (
        <CompanyProfileLayout>
            <Outlet />
        </CompanyProfileLayout>
    ),
    children: [
        {
            path: "register",
            element: (
                <RegisterLayout>
                    <Outlet />
                </RegisterLayout>
            ),
            children: [
                {
                    index: true,
                    lazy: async () => {
                        const { RegisterPage } = await import("@/pages/dashboard-page/company-profile-page/register-page")
                        return {
                            Component: RegisterPage
                        }
                    }
                }
            ]
        },
        {
            path: "profile-information",
            lazy: async () => {
                const { ProfileInformationPage } = await import("@/pages/dashboard-page/company-profile-page/profile-information")
                return {
                    Component: ProfileInformationPage
                }
            }
        },
        {
            path: "business-description",
            lazy: async () => {
                const { BusinessDecriptionPage } = await import("@/pages/dashboard-page/company-profile-page/business-description")
                return {
                    Component: BusinessDecriptionPage
                }
            }
        },
        {
            path: "documents",
            lazy: async () => {
                const { DocumentsPage } = await import("@/pages/dashboard-page/company-profile-page/documents")
                return {
                    Component: DocumentsPage
                }
            }
        }
    ]
}