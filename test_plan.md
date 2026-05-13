# TaskSync SaaS MVP Test Plan

## 1. Overview
This document outlines the testing strategy and key test cases for the TaskSync SaaS MVP.

## 2. Key User Flows
### 2.1 Authentication
- [ ] User can sign up with email and password.
- [ ] User can log in with valid credentials.
- [ ] User cannot log in with invalid credentials.
- [ ] User can log out.

### 2.2 Workspace Management
- [ ] User can create a new workspace.
- [ ] User can view a list of workspaces.
- [ ] User can rename a workspace.
- [ ] User can delete a workspace.

### 2.3 Board & Task CRUD
- [ ] User can create a board within a workspace.
- [ ] User can rename a board.
- [ ] User can create a task in a board.
- [ ] User can edit task details (title, description).
- [ ] User can change task status (e.g., move between columns).
- [ ] User can delete a task.
- [ ] User can delete a board.

## 3. Testing Strategy
### 3.1 Unit Testing
- **Backend**: Focus on business logic in services and utility functions.
  - Framework: **Vitest** (modern, fast alternative to Jest).
- **Frontend**: Focus on UI components and custom hooks.
  - Framework: **React Testing Library** + **Vitest**.

### 3.2 Integration Testing
- **Backend API**: Test API endpoints with a real/mock database.
  - Framework: **Supertest** for HTTP assertions.
  - Database: Use a separate SQLite database for integration tests to ensure isolation.
- **Frontend**: Integration of components with mocked API calls.
  - Tool: **MSW (Mock Service Worker)** for intercepting network requests.

### 3.3 End-to-End (E2E) Testing
- Focus on critical happy paths across the full stack.
  - Framework: **Playwright**.
  - Key scenarios:
    - User sign up -> Create workspace -> Create board -> Add task.
    - Workspace switching and authorization checks.

## 4. Test Environment
- **Database**: Use a dedicated test database (SQLite for development/CI).
- **CI/CD**: Tests should run on every pull request.

## 5. Bug Reporting
- Bugs should be reported as tasks in the team-db.
- A failing test case should be provided for every reported bug.
