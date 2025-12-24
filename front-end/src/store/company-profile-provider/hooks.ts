import { CompanyProfileContextType } from "./context";
import { calcProgress, CompanyProfileData } from "@/model/company_profile/schema";
import { createProfile, getProfile, updateProfile } from "@/model/company_profile/model";
import { useStoreState } from "zustand-x";
import { CompanyProfileStore } from "./store";
import { Auth } from "@/auth/context";
import { useNavigate } from "react-router-dom";

export const useCompanyProfile = (): CompanyProfileContextType => {
    const navigate = useNavigate()
    const [companyProfile, setCompanyProfile] = useStoreState(CompanyProfileStore, "companyProfile")
    const [loading, setLoading] = useStoreState(CompanyProfileStore, "loading")
    const [error, setError] = useStoreState(CompanyProfileStore, "error")
    const createCompanyProfile = (auth: Auth) => {
        setLoading(true)
        if (auth.user) {
            getProfile(auth.user.id)
                .then((result: any) => {
                    if (result.data.data.length === 0) {
                        if (auth.user) {
                            createProfile(auth.user.id).then((result: any) => {
                                setCompanyProfile(result.data.data)
                            })
                        }
                    } else {
                        setCompanyProfile(result.data.data[0])
                    }
                }).catch((err: any) => {
                    setError(err.message || "Something went wrong")
                }).finally(() => {
                    setLoading(false)
                })
        }
    }

    const moveCompanyProfile = (companyProfile: CompanyProfileData) => {
        const progress = calcProgress(companyProfile)
        if (1 - progress > 0) {
            navigate("/dashboard/company-profile/register")
        }
    }

    const updateCompanyProfile = (data: any, callback?: (result: any) => void) => {
        setLoading(true)
        if (companyProfile && companyProfile.documentId) {
            const companyDocumentId = companyProfile.documentId
            updateProfile(companyDocumentId, data).then((result: any) => {
                if (result.err) {
                    setError(result.err)
                } else {
                    setCompanyProfile(result.data.data)
                }
                if (callback) {
                    callback(result)
                }
            }).catch((err: any) => {
                setError(err.message || "Something went wrong")
            }).finally(() => {
                setLoading(false)
            })
        }
    }

    return {
        companyProfile,
        loading,
        error,
        createCompanyProfile,
        moveCompanyProfile,
        updateCompanyProfile
    }
}