# AI Agent Guidelines for Farmers Center API

This document serves as a guideline for AI agents working with the Farmers Center API project.

## Project Overview

This is a NestJS-based REST API built with:
- Nx 21.2.0 workspace
- TypeScript
- Swagger/OpenAPI documentation
- Jest for testing

## Guidelines for AI Assistance

### 1. Initial Context Gathering

Before making any changes:
- Use semantic search to understand related code
- Check for existing implementations
- Review test files for behavior specifications
- Analyze package.json for available dependencies

### 2. Code Modifications

When modifying code:
- Use `insert_edit_into_file` for additive changes
- Use `replace_string_in_file` for replacements
- Ensure Swagger decorators are present on entities and controllers
- Follow existing patterns in the codebase
- Maintain consistent error handling patterns

### 2. Modifying Existing Code

Request format:
```
I need to modify [file/component] to [describe change]. The current implementation is [describe current state].
```

Example:
```
I need to modify the Farmer entity to include a new field for certification status. The current implementation only has basic farmer details.
```

### 3. Documentation Updates

Request format:
```
Could you update the Swagger documentation for [endpoint/entity] to include [new information]?
```

Example:
```
Could you update the Swagger documentation for the farmers endpoint to include response examples and better descriptions?
```

### 4. Testing

Request format:
```
Could you help me write tests for [component/feature]? The tests should verify [specific behaviors].
```

Example:
```
Could you help me write tests for the farmer creation endpoint? The tests should verify input validation and proper response formatting.
```

## Best Practices for AI Interaction

1. **Provide Context**
   - Share relevant file contents when asking for modifications
   - Mention any related components or dependencies
   - Explain the broader goal, not just the immediate task

2. **Be Specific**
   - Use precise terminology
   - Reference specific files, endpoints, or features
   - Include any requirements or constraints

3. **Iterative Development**
   - Break down large changes into smaller steps
   - Review and verify each change before moving to the next
   - Ask for explanations if the changes aren't clear

4. **Error Resolution**
   - Share error messages completely
   - Provide stack traces when available
   - Mention any recent changes that might be related

## Project-Specific Guidelines

### File Organization
When requesting new files, follow the project structure:
- Controllers go in `src/app/controllers/`
- Services go in `src/app/services/`
- Entities go in `src/app/entities/`
- Tests go alongside their implementation files

### Code Style
Request code that follows these patterns:
- Use decorators for Swagger documentation
- Follow NestJS conventions
- Include proper TypeScript types
- Add meaningful comments

### Documentation
When requesting documentation updates:
- Ask for both inline code documentation and Swagger annotations
- Request README updates when adding new features
- Include usage examples in documentation

## Common Requests Examples

1. **Adding a New Feature**
```
Could you help me add a feature to track farmer ratings? I need:
1. A new entity for ratings
2. CRUD endpoints
3. Swagger documentation
4. Unit tests
```

2. **Modifying Existing Features**
```
Could you help me update the farmer entity to include:
- Location coordinates (latitude/longitude)
- Operating hours
- Available delivery options
```

3. **Adding Validation**
```
Could you add validation to the farmer creation endpoint to ensure:
- Required fields are present
- Phone numbers are properly formatted
- Email addresses are valid
```

4. **Improving Error Handling**
```
Could you enhance the error handling for the farmer update endpoint to:
- Handle validation errors
- Provide meaningful error messages
- Log errors appropriately
```

## Getting Help

When stuck, you can ask the AI agent:
1. To explain any part of the codebase
2. To suggest best practices
3. To review your code
4. To help debug issues

Example:
```
Could you explain how the farmer creation flow works, starting from the controller through to the service?
```

## Maintenance Tasks

When requesting maintenance:
1. **Dependencies**
   ```
   Could you help me update the project dependencies safely?
   ```

2. **Testing**
   ```
   Could you help me ensure all tests are passing after these changes?
   ```

3. **Documentation**
   ```
   Could you help me ensure all new changes are properly documented?
   ```

## Limitations & Workarounds

Remember that AI agents:
1. Can't directly modify files outside their scope
2. Need context for complex changes
3. Should be asked to verify their changes
4. May need guidance on project-specific patterns

Always review generated code and suggestions before implementing them.
