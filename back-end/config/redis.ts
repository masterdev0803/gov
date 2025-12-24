export default ({ env }) => ({
    host: env.REDIS_HOST || '',
})