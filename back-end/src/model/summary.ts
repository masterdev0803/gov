export interface SummaryData {
    noticeId: string,
    summary: string
}

export class Summary {
    name: any
    constructor() {
        this.name = "api::summary.summary"
    }
    async find(noticeId: string): Promise<string | undefined> {
        let data = await strapi.entityService.findMany(this.name, {
            fields: "summary",
            filters: {
                notice_id: noticeId
            }
        })
        if (data.length > 0) {
            return data[0].summary
        }
        return undefined
    }
    async insert(data: SummaryData) {
        await strapi.entityService.create(this.name, {
            data: {
                notice_id: data.noticeId,
                summary: data.summary
            }
        })
    }
}

export default new Summary()