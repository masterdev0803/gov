export interface SystemConfigData {
    summaryPrompt: string,
    awardedContractSummaryPrompt: string
}

export class SystemConfig {
    name: any
    constructor() {
        this.name = "api::system-config.system-config"
    }
    async find(): Promise<SystemConfigData | undefined> {
        let systemConfig = await strapi.entityService.findMany(this.name, {
            fields: ["summary_prompt", "awarded_contract_summary_prompt"]
        })
        if (systemConfig.length > 0) {
            return {
                summaryPrompt: systemConfig[0].summary_prompt,
                awardedContractSummaryPrompt: systemConfig[0].awarded_contract_summary_prompt
            }
        }
        return undefined
    }
    async insert(data: SystemConfigData) {
        await strapi.entityService.create("api::system-config.system-config", {
            data: {
                summary_prompt: data.summaryPrompt,
                awarded_contract_summary_prompt: data.awardedContractSummaryPrompt
            }
        })
    }
}

export default new SystemConfig()