import { basicDetailContextType, Profile } from "./context";
import { createProfile, updateProfile, getProfile } from "@/model/generate-proposal/model";
import { getUserInfo, updateUserInfo } from "@/model/user/model";
import { useStoreState } from "zustand-x";
import { basicDetailStore } from "./store";
import { GeneralProposal } from "@/model/generate-proposal/schema";
import { getFileUrl } from "@/model/media/model";

export const useProposal = (): basicDetailContextType => {
    const [setting, setbasicDetailBasicContextType] = useStoreState(basicDetailStore, "setting");
    const [loading, setLoading] = useStoreState(basicDetailStore, "loading");
    const [error, setError] = useStoreState(basicDetailStore, "error");

    const fetchBasicDetail = async (userId: number): Promise<void> => {
        setLoading(true);
        try {
            const [profileData, userData] = await Promise.all([
                getProfile(userId),
                getUserInfo(userId),
            ]);

            let avatarId = undefined;
            if (profileData?.avatar_id) {
                const avatar_url = await getFileUrl(profileData.avatar_id);
                avatarId = avatar_url
            }
            const mergedData: Profile = {
                full_name: userData.username ?? '',
                email: userData.email ?? '',
                country: profileData?.country ?? '',
                phone_number: profileData?.phone_number ?? '',
                title: profileData?.title ?? '',
                company: profileData?.company ?? '',
                department: profileData?.department ?? '',
                documentId: profileData?.documentId ?? undefined,
                avatarId
            };
            setbasicDetailBasicContextType(mergedData);
        } catch (err: any) {
            setError(err.message || "Failed to fetch profile");
        } finally {
            setLoading(false);
        }
    };

    const updatebasicDetail = async (data: Profile, userId: number) => {
        setLoading(true);
        try {
            if (setting) {
                const userInfo = {
                    username: data.full_name,
                    email: data.email
                };
                const userData = await updateUserInfo(userId, userInfo)
                let profileData;
                let mostProfileData: GeneralProposal = {
                    country: data.country,
                    phone_number: data.phone_number,
                    title: data.title,
                    company: data.company,
                    department: data.department
                };
                if (typeof data.avatarId === 'number') {
                    mostProfileData = {
                        ...mostProfileData,
                        avatar_id: data.avatarId
                    }
                }
                if (data.documentId) {
                    profileData = await updateProfile(data.documentId, mostProfileData);
                } else {
                    mostProfileData = {
                        ...mostProfileData,
                        users_permissions_user: userId
                    }
                    profileData = await createProfile(mostProfileData);
                }
                if (profileData) {
                    let avatarId = undefined;
                    if (profileData?.avatar_id) {
                        const avatar_url = await getFileUrl(profileData.avatar_id);
                        avatarId = avatar_url
                    }
                    setbasicDetailBasicContextType({
                        email: userData.email,
                        full_name: userData.username,
                        country: profileData.country,
                        company: profileData.company,
                        department: profileData.department,
                        phone_number: profileData.phone_number,
                        title: profileData.title,
                        documentId: profileData.documentId,
                        avatarId
                    })
                }
            }
        } catch (e: any) {
            setError(e)
        } finally {
            setLoading(false);
        }
    };

    return {
        setting,
        loading,
        error,
        updatebasicDetail,
        fetchBasicDetail,
    };
};
