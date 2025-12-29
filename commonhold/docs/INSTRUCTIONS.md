# Farmers Center API Instructions

This document provides instructions for setting up, running, and using the Farmers Center API.

## Project Structure

The Farmers Center API is built using NestJS and follows a modular architecture:

```
apps/
  farmers-center/          # Main API application
    src/
      app/
        controllers/       # API endpoint controllers
        entities/         # Data models/entities
        services/         # Business logic services
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx nx serve farmers-center
   ```

The API will be available at: http://localhost:3000/api

## API Documentation (Swagger)

The API is documented using Swagger/OpenAPI. You can access the interactive documentation at:
http://localhost:3000/api/docs

### Available Endpoints

All API endpoints are prefixed with `/api`

#### Farmers Endpoints

- `GET /api/farmers` - List all farmers
- `GET /api/farmers/:id` - Get a specific farmer
- `POST /api/farmers` - Create a new farmer
- `PUT /api/farmers/:id` - Update a farmer
- `DELETE /api/farmers/:id` - Delete a farmer

### API Models

#### Farmer

```typescript
{
  id: string;           // Unique identifier
  name: string;         // Farmer's name
  location: string;     // Farmer's location/address
  products: string[];   // List of products
  contactNumber: string; // Contact information
  registrationDate: Date; // Registration date
}
```

## Development Guidelines

1. **Adding New Endpoints**
   - Create a new controller in `controllers/` directory
   - Add corresponding service in `services/` directory
   - Add entity definitions in `entities/` directory
   - Use Swagger decorators for documentation

2. **Swagger Documentation**
   - Use `@ApiProperty()` decorators on entity properties
   - Use `@ApiOperation()` for endpoint descriptions
   - Use `@ApiResponse()` to document responses
   - Group related endpoints using `@ApiTags()`

3. **Testing**
   - Write unit tests in `.spec.ts` files
   - Run tests using:
     ```bash
     npx nx test farmers-center
     ```
   - E2E tests are in the `farmers-center-e2e` project

## Configuration

The application configuration is managed through:
- `main.ts` - Server and Swagger setup
- `app.module.ts` - Application module configuration
- Environment variables (PORT defaults to 3000)

## Maintenance

To update dependencies:
```bash
npm update
```

To add new dependencies:
```bash
npm install <package-name>
```

## Common Issues

1. **Server Port Already in Use**
   - Change the port using environment variable:
     ```bash
     PORT=3001 npx nx serve farmers-center
     ```

2. **Swagger Documentation Not Loading**
   - Ensure all entities have proper Swagger decorators
   - Check that the SwaggerModule is properly configured in `main.ts`

## Best Practices

1. Use TypeScript decorators for API documentation
2. Follow RESTful API conventions
3. Implement proper error handling
4. Keep the code modular and maintainable
5. Document all API changes in Swagger

## Support

For additional help:
1. Check the NestJS documentation: https://docs.nestjs.com/
2. Review the Swagger documentation: https://docs.nestjs.com/openapi/introduction
3. Consult the Nx documentation: https://nx.dev/getting-started/intro
