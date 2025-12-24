export const existingProposal = async (user_id: any): Promise<any> => {
    const db = strapi.db.connection

    const tableExists = await db.schema.hasTable('generate_proposal')
    if (!tableExists)
        throw new Error("generate_proposal table does not exist")

    const existingProposal = await strapi.entityService.findMany(
        "api::generate-proposal.generate-proposal",
        // {
        //     filters: {
        //         users_permissions_user: user_id
        //     }
        // }
    )
    return existingProposal
}