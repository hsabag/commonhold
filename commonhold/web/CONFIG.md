# Environment Configuration System

This project uses a runtime configuration system that fetches environment settings from a JSON file at application startup.

## How it works

1. **Configuration Files**: Located in `/public/` directory
   - `config.json` - Active configuration (deployed)
   - `config.development.json` - Development environment
   - `config.staging.json` - Staging environment  
   - `config.prod.json` - Production environment

2. **Configuration Service**: `src/app/services/configService.ts`
   - Fetches configuration from `/config.json` at runtime
   - Provides fallback to development settings if fetch fails
   - Caches configuration after first load

3. **API Service**: `src/app/services/apiService.ts`
   - Centralized HTTP client that uses configuration service
   - Automatically applies the correct API URL for all requests

## Configuration Schema

```json
{
  "API_URL": "string - Base URL for API requests",
  "WS_URL": "string - WebSocket URL for real-time features",
  "ENVIRONMENT": "string - Environment name (development|staging|production)",
  "APP_NAME": "string - Application display name",
  "VERSION": "string - Application version"
}
```

## Usage in Components

### Using the API Service (Recommended)
```typescript
import { apiService } from '../services/apiService';

// GET request
const users = await apiService.get<User[]>('/users');

// POST request
const newUser = await apiService.post<User>('/users', userData);
```

### Using Configuration Service Directly
```typescript
import { configService } from '../services/configService';

const config = await configService.getConfig();
console.log('Current environment:', config.ENVIRONMENT);

// Or get specific values
const apiUrl = await configService.getApiUrl();
```

## Deployment

### Manual Deployment
Copy the appropriate config file:
```bash
cp public/config.production.json public/config.json
```

### Using Deploy Script
```bash
# Deploy development config
./deploy-config.sh development

# Deploy staging config  
./deploy-config.sh staging

# Deploy production config
./deploy-config.sh production
```

### Docker/Kubernetes Deployment
Mount the appropriate config file as a volume:
```yaml
volumes:
  - name: app-config
    configMap:
      name: app-config-production
volumeMounts:
  - name: app-config
    mountPath: /app/public/config.json
    subPath: config.json
```

## Environment-Specific Settings

### Development
- API URL: `http://localhost:3333/api`
- Full error messages and debug info
- CORS enabled for local development

### Staging  
- API URL: `https://staging-api.commonhold.com/api`
- Similar to production but with staging data
- May include additional debugging

### Production
- API URL: `/api` (relative - served from same domain)
- Optimized for performance and security
- Error messages sanitized

## Benefits

1. **No Rebuild Required**: Change configuration without rebuilding the application
2. **Environment Agnostic**: Same build works across all environments  
3. **Runtime Flexibility**: Configuration can be changed at deployment time
4. **Centralized Management**: All URLs and settings in one place
5. **Type Safety**: TypeScript interfaces ensure configuration validity
6. **Fallback Support**: Graceful degradation if configuration fetch fails

## Security Considerations

- Configuration files are served publicly (don't include secrets)
- Use environment variables on the server side for sensitive data
- API endpoints should validate all requests regardless of client configuration