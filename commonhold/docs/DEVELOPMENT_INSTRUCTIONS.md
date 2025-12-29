# Commonhold Development Instructions

This document contains important development guidelines and instructions for the Commonhold project.

## Meta-Instruction: Keep This Document Updated

**📝 ALWAYS UPDATE INSTRUCTIONS**: Whenever you discover valuable insights, solve problems, or learn important lessons during development, immediately add them to this document.

**🚫 NEVER START SERVERS AUTOMATICALLY**: AI assistants should never start development servers, build processes, or any long-running commands without explicit user permission. The user controls when and how servers are started.

**What to Document:**
- **Mistakes made** and how they were resolved
- **Better approaches** discovered during development
- **Common pitfalls** to avoid in the future
- **Useful patterns** or code structures found
- **API integration lessons** learned
- **Architecture decisions** and their reasoning
- **Performance optimizations** discovered
- **Security considerations** encountered

**How to Document:**
1. Add specific examples with context
2. Explain both the problem and the solution
3. Include code snippets or file paths when relevant
4. Use clear, actionable language
5. Update the "Lessons Learned" section with new incidents

**Why This Matters:**
- Prevents repeating the same mistakes
- Builds institutional knowledge
- Helps new developers understand the codebase
- Creates a living documentation that evolves with the project

## Development Guidelines

### Check for Existing Components First

**⚠️ ALWAYS CHECK FOR DUPLICATES**: Before creating new components, pages, or features, thoroughly search the codebase to avoid duplicating existing functionality.

**Search Process:**
1. Use file search patterns: `**/Component*`, `**/Page*`, `**/*feature*`
2. Check feature-based directories: `/features/auth/`, `/features/developer/`, etc.
3. Look for existing implementations with similar functionality
4. Verify existing components meet requirements before creating new ones

**Common Duplicate Scenarios:**
- LoginPage in both `/pages/` and `/features/auth/`
- Dashboard components in multiple locations
- Similar API service functions
- Duplicate CSS files or styling

**Project follows feature-based architecture:**
```
src/app/
├── features/           # Feature-specific components
│   ├── auth/          # Authentication (LoginPage, RegisterPage)
│   ├── developer/     # Developer features
│   ├── broker/        # Broker features
│   └── buyer/         # Buyer features
├── components/        # Shared/reusable components
├── pages/            # Top-level page containers
└── services/         # API and utility services
```

### Data and Content Rules

**❌ NO MOCK DATA**: This project should not contain any mock data, dummy content, or placeholder data. All data should be:
- Real data from APIs
- User-generated content
- Actual business data
- Empty states when no data is available

**Examples of what to avoid:**
- Mock user profiles with fake names/emails
- Placeholder project data
- Hardcoded sample content
- Dummy statistics or numbers

**What to use instead:**
- API calls to fetch real data
- User authentication with actual user data
- Empty states with proper messaging
- Loading states while fetching data
- Error states when data unavailable

### Project Structure

This is a Nx monorepo with the following structure:

```
commonhold/
├── web/                    # React frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Reusable UI components
│   │   │   ├── pages/       # Page components
│   │   │   └── styles/      # CSS files
├── api/                    # NestJS backend application
└── docs/                   # Documentation
```

### Lessons Learned

**LoginPage Duplication Incident:**
- Found duplicate LoginPage components in `/pages/LoginPage.tsx` and `/features/auth/LoginPage.tsx`
- The `/features/auth/LoginPage.tsx` was the proper implementation with:
  - Real authentication via `useAuth` hook
  - Google OAuth integration
  - Role-based routing
  - API service integration
  - Translation support
- The `/pages/LoginPage.tsx` was redundant and contained mock data
- **Resolution:** Removed duplicate, use existing feature-based component

**Key Takeaway:** Always search existing codebase before creating new components to prevent duplicates and leverage existing functionality.

**User Authentication State Visibility:**
- **Problem:** Users need clear indication they are logged in
- **Solution:** Display user info prominently in header with:
  - User's name and role (e.g., "John Doe - Developer")
  - Visual indicator icon (user avatar, role icon, or status indicator)
  - Logout button easily accessible
- **Implementation:** Update GlobalHeader to show authenticated user state
- **UX Benefit:** Removes confusion about login status and provides role context

**Authentication Status Implementation:**
- **Completed:** GlobalHeader now shows user authentication status
- **Features Implemented:**
  - Conditional rendering: login button when logged out, user info when logged in
  - User name display with proper typography
  - Role-based icons: 🏗️ Developer, 🤝 Broker, 🏠 Buyer, 👤 Default
  - Compact logout button for easy access
  - Clean visual design with proper spacing and colors
- **CSS Classes Added:** user-info, user-details, user-role-icon, user-text, user-name, user-role, logout-button-small
- **Integration:** Uses useAuth hook for authentication state management

**Developer Landing Page Routing:**
- **Problem:** GlobalHeader developer link pointed to `/developer` but no route existed
- **Solution:** Added route for `/developer` pointing to DeveloperPage component
- **Implementation:** Updated app.tsx routing configuration
- **UX Flow:** Developer link → DeveloperPage (landing) → Login → DeveloperDashboard (after auth)
- **Route Structure:** 
  - `/developer` - Landing page with login CTA
  - `/developer/submit` - New project submission (requires auth)
  - `/developer/status` - Project status updates (requires auth)

**Access Control Implementation:**
- **Problem:** Non-developer users could access developer pages without proper role validation
- **Solution:** Added role-based access control to DeveloperPage
- **Implementation:** 
  - Uses useAuth hook to check user role
  - Redirects non-developer users to `/access-denied` page
  - Shows loading state while checking authentication
  - Passes role information to access denied page for better UX
- **Components Created:** 
  - AccessDenied.tsx - Displays access denied message with role info
  - AccessDenied.css - Styling for access denied page
- **Access Flow:** 
  - Logged-in developer: Access granted to developer pages
  - Logged-in non-developer: Redirected to access denied page
  - Not logged in: Can view landing page, prompted to login

### Styling Guidelines

- Use external CSS files for styling (no inline styles)
- Extract all CSS classes to separate `.css` files
- Follow BEM naming convention when possible
- Ensure responsive design for mobile/desktop
- Use proper semantic HTML elements

### Component Guidelines

- Create reusable components in `/components` folder
- Page-level components go in `/pages` folder
- Import CSS files at the top of component files
- Use TypeScript interfaces for prop types
- Handle loading and error states properly

### Authentication Flow

- All developer features require authentication
- Role-based routing (developer, broker, buyer)
- Redirect users to appropriate dashboards based on role
- Implement proper logout functionality
- No hardcoded user credentials in production code

### API Integration

- Use real API endpoints (no mock data)
- Handle loading states while fetching data
- Implement proper error handling
- Show appropriate messages when no data available
- Use environment variables for API URLs

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development servers:
   ```bash
   # Start web application
   npx nx run web:serve
   
   # Start API server (in separate terminal)
   npx nx run api:serve
   ```

3. Access the application:
   - Web: http://localhost:4200
   - API: http://localhost:3000

## Available Scripts

- `npx nx run web:serve` - Start web development server
- `npx nx run api:serve` - Start API development server
- `npx nx run web:build` - Build web application for production
- `npx nx run api:build` - Build API application for production
- `npx nx graph` - View project dependency graph

## Important Notes

- **Always use real data sources**
- **No mock or placeholder content**
- **Implement proper error handling**
- **Ensure responsive design**
- **Follow TypeScript best practices**