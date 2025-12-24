export const existingProfile = async (user_id: any): Promise<any> => {
    const db = strapi.db.connection

    const tableExists = await db.schema.hasTable('company_profiles')
    if (!tableExists)
        throw new Error("company_profiles table does not exist")

    const existingProfile = await strapi.entityService.findMany(
        "api::company-profile.company-profile",
        // {
        //     filters: {
        //         users_permissions_user: user_id
        //     }
        // }
    )
    return existingProfile
}