import { existingProfile } from "./model";

export default {
    async beforeCreate(event) {
        const { data } = event.params
        const profile = await existingProfile(data.users_permissions_user)
        if (profile.length > 0) {
            console.log("profile=", profile.length)
            // throw new Error("User already has a company profile.")
        }
    }
}