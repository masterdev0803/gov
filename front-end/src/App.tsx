import { ReactNode, useEffect } from "react";
import { useAuth } from "@/auth/hooks";
import { ThemeProvider } from "@/components/core/theme-provider.tsx";
import { HelmetProvider, Helmet } from "react-helmet-async";
import I18nProvider from "@/components/core/i18n-provider";
import config from "@/config";
import { useCompanyProfile } from "./store/company-profile-provider/hooks";
import { useSettings } from "./store/settings-provider/hooks";
import { ToastContainer } from "react-toastify";
import { useLocation } from "react-router-dom";

function App({ children }: { children: ReactNode }) {
  const location = useLocation()
  const { auth, loading: loadingAuth, updateAuth } = useAuth()
  const { companyProfile, loading: loadingCompanyProfile, createCompanyProfile, moveCompanyProfile } = useCompanyProfile()
  const { settings, loading: loadingSettings, loadSettings } = useSettings()
  useEffect(() => {
    if (!settings && !loadingSettings) {
      loadSettings()
    }
  })
  useEffect(() => {
    if (!loadingCompanyProfile) {
      if (companyProfile) {
        if (location.pathname !== "/dashboard/company-profile/register") {
          moveCompanyProfile(companyProfile)
        }
      } else if (auth && !loadingCompanyProfile) {
        createCompanyProfile(auth)
      }
    }
  })
  useEffect(() => {
    if (!auth && !loadingAuth) {
      updateAuth()
    }
  })
  return (
    <HelmetProvider>
      <Helmet>
        <title>{config.app.name}</title>
        <meta content={config.app.themeColor} name="theme-color" />
      </Helmet>
      <I18nProvider>
        <ThemeProvider>
          {
            children
          }
        </ThemeProvider>
      </I18nProvider>
      <ToastContainer />
    </HelmetProvider>
  )
}

export default App
