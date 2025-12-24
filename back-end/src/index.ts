import type { Core } from '@strapi/strapi';
import { updateForUser } from './utils/server-updater';

export default {
    /**
     * An asynchronous register function that runs before
     * your application is initialized.
     *
     * This gives you an opportunity to extend code.
     */
    register(/* { strapi }: { strapi: Core.Strapi } */) { },

    /**
     * An asynchronous bootstrap function that runs before
     * your application gets started.
     *
     * This gives you an opportunity to set up your data model,
     * run jobs, or perform some special logic.
     */
    bootstrap({ strapi }: { strapi: Core.Strapi }) {

        setInterval(async () => {
            try {
                await updateForUser({ strapi });
            } catch (error) {
                console.error("Error in updateForUser:", error);
            }
        }, 24 * 3600 * 1000);
    },
};