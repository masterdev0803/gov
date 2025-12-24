import http from "http";

export const agent = new http.Agent({ keepAlive: true, keepAliveMsecs: 15000, family: 4 })