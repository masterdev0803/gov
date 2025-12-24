import googleConfig from "../../../config/google";
import { env } from "process";
import { GoogleConfig, SubContractor } from "./type";
import { Transaction } from "../usaspending/type";
import { backOff } from "exponential-backoff";
import { agent } from "../agent";
import { sendRequest } from "../api/axios";

const google = googleConfig({ env })

class GoogleClient {
    googleConfig: GoogleConfig
    constructor() {
        this.googleConfig = google
    }
    async getSubContractor(transaction: Transaction): Promise<SubContractor> {
        const { googleAPIKey } = this.googleConfig
        const link = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${transaction["Recipient Name"]}&inputtype=textquery&fields=place_id&key=${googleAPIKey}`
        const options = {
            method: 'GET',
            url: link,
            headers: { 'content-type': 'application/json' },
            agent
        }
        try {
            const result = await backOff(() => sendRequest(options));
            if (result.status === 200 && result.data.candidates.length > 0) {
                const placeId = result.data.candidates[0].place_id
                const detailsLink = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,formatted_address,international_phone_number,website,rating,user_ratings_total,opening_hours&key=${googleAPIKey}`
                const detailsOptions = {
                    method: 'GET',
                    url: detailsLink,
                    headers: { 'content-type': 'application/json' },
                    agent
                }
                const detailsResult = await sendRequest(detailsOptions);
                if (detailsResult.status === 200 && detailsResult?.data?.result) {
                    return detailsResult.data.result
                }
            }
        } catch (error) {
            throw new Error("An error occurred on the google place server")
        }
    }
}

export default new GoogleClient()