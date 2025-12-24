import { operationResults } from "./operate-results";


export async function updateForUser({ strapi }) {
    const gsaService = strapi.service("api::gsa.gsa");
    const users = await strapi.entityService.findMany('plugin::users-permissions.user');

    for (const user of users) {
        const bidAlerts = await strapi.entityService.findMany('api::bid-alert.bid-alert', {
            filters: { user_id: user.id, active: true }
        });
        for (const bidAlert of bidAlerts) {
            let gsaResults = await gsaService.search({
                search: bidAlert.search_query,
                platform: "",
                type: bidAlert.notice_types,
                due_date: "",
                elevation: 0,
                sort_by: [
                    "sort_by_date_posted"
                ],
                posted_date: "past_day",
                contract_type: [],
                set_aside_code: "",
                naics_codes: [],
                department_agency: [],
                offset: 0,
                limit: 10
            });
            const result = await operationResults({ strapi }, gsaResults.opportunitiesData);
            for (let nJ = 0; nJ < result.length; nJ++) {
                await strapi.entityService.create('api::new-alert.new-alert', {
                    data: {
                        user_id: bidAlert.user_id,
                        title: result[nJ].title,
                        solicitation_number: result[nJ].solicitationNumber,
                        type: result[nJ].type,
                        posted_date: result[nJ].postedDate,
                        response_deadline: result[nJ].responseDeadLine,
                        archive_date: result[nJ].archiveDate,
                        read: false,
                        schedule_alert_id: bidAlert.id
                    }
                });
            }
        }
    }
}