# Configuration Guide

## Frontend Configuration (web/public/config.json)

The frontend loads configuration from `public/config.json` at runtime. This allows the same build to work in different environments.

### Required Configuration:

```json
{
  "API_URL": "http://localhost:3333/api",
  "WS_URL": "ws://localhost:3333", 
  "ENVIRONMENT": "development",
  "APP_NAME": "Commonhold Platform",
  "VERSION": "1.0.0",
  "GOOGLE_CLIENT_ID": "your-google-client-id.apps.googleusercontent.com"
}
```

### Environment-Specific Examples:

#### Development:
```json
{
  "API_URL": "http://localhost:3333/api",
  "GOOGLE_CLIENT_ID": "dev-client-id.apps.googleusercontent.com"
}
```

#### Production:
```json
{
  "API_URL": "https://api.commonhold.com/api",
  "GOOGLE_CLIENT_ID": "prod-client-id.apps.googleusercontent.com"
}
```

## Backend Configuration (api/.env)

Copy `api/.env.example` to `api/.env` and fill in your values:

```bash
cp api/.env.example api/.env
```

### Google OAuth Setup:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create project or select existing
3. Enable Google+ API or People API
4. Create OAuth 2.0 credentials
5. Add your domain to authorized origins
6. Copy Client ID to both frontend config.json and backend .env
7. Copy Client Secret to backend .env only

### Security Notes:

- **Client ID**: Safe to expose in frontend (goes in config.json)
- **Client Secret**: Never expose (goes in .env only)
- **Environment Variables**: Never commit .env files to git