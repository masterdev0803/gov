
export interface GeneralProposal {
    id?: number,
    createdAt?: string,
    documentId?: string,
    publishedAt?: string,
    updatedAt?: string,
    avatar_id?: number,
    company: string,
    country: string,
    department: string,
    phone_number: string,
    title: string,
    users_permissions_user?: number
}