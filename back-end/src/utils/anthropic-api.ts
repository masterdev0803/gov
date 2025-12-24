import { env } from "process";
import authropicConfig from "../../config/anthropic-api";
import Authropic from "@anthropic-ai/sdk";
import SystemConfig from "../model/system-config";
import Summary from "../model/summary";

const authropic = authropicConfig({ env })

class AnthropicAPI {
    client: Authropic
    constructor() {
        this.client = new Authropic({
            apiKey: authropic.anthropicAPIKey
        })
    }
    async summarize(noticeId: string, text: string, summaryPrompt: string): Promise<string> {
        const tmpSummaryText = await Summary.find(noticeId)
        if (tmpSummaryText) {
            return tmpSummaryText
        }
        let summaryText: string = ""
        try {
            let message = await this.client.messages.create({
                max_tokens: 1024,
                messages: [
                    {
                        role: 'user',
                        content: `${summaryPrompt}:\n\n[${text}]`
                    }
                ],
                model: 'claude-3-5-sonnet-latest'
            })
            if (message?.content?.length > 0) {
                const contentBlock: any = message.content[0]
                summaryText = contentBlock.text
            }
        } catch (error) {
            throw Error("An error occurred on the Anthropic server")
        }
        if (summaryText !== "") {
            await Summary.insert({
                noticeId,
                summary: summaryText
            })
        }
        return summaryText
    }
}

export default new AnthropicAPI()