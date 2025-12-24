export default ({ env }) => (
    {
        anthropicAPIKey: env.ANTHROPIC_API_KEY || ''
    }
)