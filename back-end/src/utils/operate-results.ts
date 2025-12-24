export async function operationResults({ strapi }, results: any) {
    const allNewAlerts = await strapi.entityService.findMany('api::new-alert.new-alert');
    let allResults = [...results];

    const filteredResults = [];

    for (const result of allResults) {
        let isDuplicate = false;

        for (const existingAlert of allNewAlerts) {
            if (result.solicitationNumber === existingAlert.solicitation_number) {
                isDuplicate = true;
                break;
            }
        }

        if (!isDuplicate) {
            filteredResults.push(result);
        }
    }

    return filteredResults;
}