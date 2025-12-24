import { LogLevel } from "@/lib/logger";
import { dashboardConfig } from "./dashboard";

export default {
    server: {
        baseUrl: "http://localhost:1337",
        url: "http://localhost:1337/api"
    },
    auth0: {
        serverUrl: "http://localhost:1337/api/connect/auth0",
        domain: "dev-k6z4uv3db2ujk410.us.auth0.com",
        clientId: "weCa8eXkoYz2k86FElcAoasiyULVWQLD"
    },
    app: {
        name: "GSA",
        theme: "light",
        themeColor: "#20484A",
        settings: {
            direction: "ltr",
            primaryColor: "kepple",
            language: "en",
            dashboardNavColor: dashboardConfig.navColor
        },
        logLevel: LogLevel.ALL,
    },
}