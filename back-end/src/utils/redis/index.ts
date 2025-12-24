import { createClient } from "redis";
import { error } from "../log";
import redisConfig from "../../../config/redis";
import { env } from "process";

const RedisConfig = redisConfig({ env });
const redis = createClient({
    url: RedisConfig.host
})

redis.on("error", (err) => {
    error(`Redis Client Error: ${err}`);
})

redis.connect()

export default redis