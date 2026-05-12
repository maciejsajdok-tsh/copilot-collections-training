# MVP Work-Log App - Jira Tasks

---

## Epic: MVP Work-Log Application

**Jira Key**: KAN-1
**Status**: To Do
**Priority**: Highest

**Description**:
```
h2. Overview

Deliver a minimum viable work-log application that allows users to register, manage projects, create and track tasks with status workflows, and collaborate through comments. The application provides both a Kanban board and a filterable list view for task management.

h2. Business Value

A lightweight project management tool enables teams to organise and track work without the complexity of full-scale solutions. This MVP validates core task-tracking workflows and provides a foundation for future feature expansion.

h2. Success Metrics

* Users can register, log in, and manage projects and tasks end-to-end
* Tasks can be tracked through a To Do → In Progress → Done workflow via drag-and-drop on a Kanban board
* Team members can collaborate on tasks through comments and assignee tracking
```

**Acceptance Criteria**:
```
(/) Users can create an account, log in, and access the application
(/) Users can create, view, edit, and delete projects
(/) Users can create, view, edit, and delete tasks within projects
(/) Tasks are displayed on a Kanban board with drag-and-drop status updates
(/) Tasks are displayed in a filterable list view
(/) Users can add, edit, and delete comments on tasks
```

**Labels**: `mvp`, `workshop-2026-05-12`

---

### Story 1.1: User can register a new account

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-2
**Status**: To Do
**Priority**: Highest
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It enables new users to create an account and gain access to the application.

h2. User Story

As a new user, I want to create an account with my credentials so that I can access the work-log application.

h2. Requirements

# User can navigate to a registration page
# User provides email and password to register
# Password must meet minimum strength requirements (8+ characters)
# Duplicate email addresses are rejected with a clear error message
# After successful registration, user is redirected to the login page or automatically logged in

h2. Technical Notes

JWT-based authentication discussed. Backend: Node.js + Express + TypeScript. Database: SQLite via Prisma.
```

**Acceptance Criteria**:
```
(/) User can navigate to a registration page
(/) User provides email and password to register
(/) Password must meet minimum strength requirements (8+ characters)
(/) Duplicate email addresses are rejected with a clear error message
(/) After successful registration, user is redirected to the login page or automatically logged in
```

**Labels**: `mvp`, `auth`

---

### Story 1.2: User can log in and log out

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-3
**Status**: To Do
**Priority**: Highest
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It enables registered users to securely access and leave the application.

h2. User Story

As a registered user, I want to log in with my credentials and log out when done so that my account remains secure.

h2. Requirements

# User can log in with email and password
# Invalid credentials show a clear error message
# Successful login redirects to the projects dashboard
# User can log out from any page
# After logout, protected pages are no longer accessible

h2. Technical Notes

JWT tokens for session management. Frontend: React + Vite.
```

**Acceptance Criteria**:
```
(/) User can log in with email and password
(/) Invalid credentials show a clear error message
(/) Successful login redirects to the projects dashboard
(/) User can log out from any page
(/) After logout, protected pages are no longer accessible
```

**Labels**: `mvp`, `auth`

---

### Story 1.3: User can create a project

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-4
**Status**: To Do
**Priority**: High
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It enables users to create projects as containers for their tasks.

h2. User Story

As a logged-in user, I want to create a new project so that I can organise my tasks under it.

h2. Requirements

# User can create a project by providing a project name
# Project name is required and cannot be empty
# Newly created project appears in the projects list immediately

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can create a project by providing a project name
(/) Project name is required and cannot be empty
(/) Newly created project appears in the projects list immediately
```

**Labels**: `mvp`, `projects`

---

### Story 1.4: User can view list of projects

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-5
**Status**: To Do
**Priority**: High
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It gives users an overview of all their projects for navigation.

h2. User Story

As a logged-in user, I want to see all my projects in a list so that I can navigate to the one I want to work on.

h2. Requirements

# User sees a list of all projects they have access to
# Each project entry shows the project name
# User can click a project to navigate to its task board
# When the user has no projects, an empty state message is shown with guidance to create one

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User sees a list of all projects they have access to
(/) Each project entry shows the project name
(/) User can click a project to navigate to its task board
(/) When the user has no projects, an empty state message is shown with guidance to create one
```

**Labels**: `mvp`, `projects`

---

### Story 1.5: User can delete a project

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-6
**Status**: To Do
**Priority**: Medium
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It allows users to remove projects they no longer need.

h2. User Story

As a project owner, I want to delete a project so that I can remove projects I no longer need.

h2. Requirements

# User can delete a project from the projects list
# A confirmation prompt is shown before deletion
# Deleting a project removes all associated tasks and comments
# Deleted project no longer appears in the projects list

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can delete a project from the projects list
(/) A confirmation prompt is shown before deletion
(/) Deleting a project removes all associated tasks and comments
(/) Deleted project no longer appears in the projects list
```

**Labels**: `mvp`, `projects`

---

### Story 1.6: User can create a task in a project

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-7
**Status**: To Do
**Priority**: High
**Sizing Guidance**: Medium (5-8)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It enables users to create work items within a project.

h2. User Story

As a logged-in user, I want to create a task within a project so that I can track a piece of work.

h2. Requirements

# User can create a task with a title (required), description (optional), priority, and assignee
# New tasks default to "To Do" status
# Priority options are available (Low, Medium, High, Critical)
# Assignee can be selected from registered users
# If no other users are registered, the assignee field is empty or shows only the current user
# Newly created task appears on the Kanban board and list view immediately

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can create a task with a title (required), description (optional), priority, and assignee
(/) New tasks default to "To Do" status
(/) Priority options are available (Low, Medium, High, Critical)
(/) Assignee can be selected from registered users
(/) If no other users are registered, the assignee field is empty or shows only the current user
(/) Newly created task appears on the Kanban board and list view immediately
```

**Labels**: `mvp`, `tasks`

---

### Story 1.7: User can view and edit task details

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-8
**Status**: To Do
**Priority**: High
**Sizing Guidance**: Medium (5-8)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It provides a detailed view for managing task information.

h2. User Story

As a logged-in user, I want to view a task's full details and edit its fields so that I can keep task information up to date.

h2. Requirements

# User can open a task detail view showing title, description, status, priority, assignee, and comments
# User can edit the task title, description, priority, and assignee
# User can change the task status from the detail view
# Changes are saved and reflected immediately in board and list views

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can open a task detail view showing title, description, status, priority, assignee, and comments
(/) User can edit the task title, description, priority, and assignee
(/) User can change the task status from the detail view
(/) Changes are saved and reflected immediately in board and list views
```

**Labels**: `mvp`, `tasks`

---

### Story 1.8: User can delete a task

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-9
**Status**: To Do
**Priority**: Medium
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It allows users to remove tasks that are no longer needed.

h2. User Story

As a logged-in user, I want to delete a task so that I can remove tasks that are no longer relevant.

h2. Requirements

# User can delete a task from the task detail view or list view
# A confirmation prompt is shown before deletion
# Deleted task is removed from both Kanban board and list view
# Associated comments are deleted with the task

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can delete a task from the task detail view or list view
(/) A confirmation prompt is shown before deletion
(/) Deleted task is removed from both Kanban board and list view
(/) Associated comments are deleted with the task
```

**Labels**: `mvp`, `tasks`

---

### Story 1.9: User can view tasks on a Kanban board

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-10
**Status**: To Do
**Priority**: High
**Sizing Guidance**: Medium (5-8)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It provides a visual workflow overview of all tasks in a project.

h2. User Story

As a logged-in user, I want to see all tasks in a project displayed as a Kanban board so that I can visualise the workflow at a glance.

h2. Requirements

# Tasks are displayed in three columns: To Do, In Progress, Done
# Each task card shows the title, priority, and assignee
# The board updates in real time when tasks are added, moved, or deleted
# When a project has no tasks, the board shows an empty state with guidance to create the first task

h2. Technical Notes

Frontend: React + Vite.
```

**Acceptance Criteria**:
```
(/) Tasks are displayed in three columns: To Do, In Progress, Done
(/) Each task card shows the title, priority, and assignee
(/) The board updates in real time when tasks are added, moved, or deleted
(/) When a project has no tasks, the board shows an empty state with guidance to create the first task
```

**Labels**: `mvp`, `tasks`, `kanban`

---

### Story 1.10: User can move tasks between columns via drag-and-drop

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-11
**Status**: To Do
**Priority**: High
**Sizing Guidance**: Medium (5-8)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It enables quick status updates through an intuitive drag-and-drop interaction.

h2. User Story

As a logged-in user, I want to drag a task card from one column to another on the Kanban board so that I can quickly update its status.

h2. Requirements

# User can drag a task card from one status column to another
# Dropping a task in a new column updates its status in the database
# The status change is reflected immediately on the board
# The task detail view and list view also reflect the updated status

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can drag a task card from one status column to another
(/) Dropping a task in a new column updates its status in the database
(/) The status change is reflected immediately on the board
(/) The task detail view and list view also reflect the updated status
```

**Labels**: `mvp`, `tasks`, `kanban`

---

### Story 1.11: User can view tasks in a filterable list view

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-12
**Status**: To Do
**Priority**: High
**Sizing Guidance**: Medium (5-8)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It provides an alternative, data-dense view for finding and managing tasks.

h2. User Story

As a logged-in user, I want to view tasks in a list format with filters so that I can find specific tasks quickly.

h2. Requirements

# User can switch between Kanban board view and list view
# List view shows task title, status, priority, and assignee
# User can filter tasks by status
# User can filter tasks by priority
# User can filter tasks by assignee
# When active filters match no tasks, a "no results" message is shown with option to clear filters

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can switch between Kanban board view and list view
(/) List view shows task title, status, priority, and assignee
(/) User can filter tasks by status
(/) User can filter tasks by priority
(/) User can filter tasks by assignee
(/) When active filters match no tasks, a "no results" message is shown with option to clear filters
```

**Labels**: `mvp`, `tasks`

---

### Story 1.12: User can add comments to a task

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-13
**Status**: To Do
**Priority**: Medium
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It enables team communication within the context of a specific task.

h2. User Story

As a logged-in user, I want to add comments to a task so that I can communicate about the work with my team.

h2. Requirements

# User can add a text comment from the task detail view
# Comments display the author name and timestamp
# Comments are listed in chronological order
# New comments appear immediately after submission
# When a task has no comments, an empty state message is shown (e.g., "No comments yet")

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can add a text comment from the task detail view
(/) Comments display the author name and timestamp
(/) Comments are listed in chronological order
(/) New comments appear immediately after submission
(/) When a task has no comments, an empty state message is shown (e.g., "No comments yet")
```

**Labels**: `mvp`, `comments`

---

### Story 1.13: User can edit project details

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-14
**Status**: To Do
**Priority**: Medium
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It allows users to update project information after creation.

h2. User Story

As a project owner, I want to edit my project's name so that I can correct mistakes or reflect changes in scope.

h2. Requirements

# User can edit the project name from the project settings or project list
# Project name is required and cannot be empty
# Updated project name is reflected everywhere immediately

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can edit the project name from the project settings or project list
(/) Project name is required and cannot be empty
(/) Updated project name is reflected everywhere immediately
```

**Labels**: `mvp`, `projects`

---

### Story 1.14: User can edit and delete own comments

**Parent**: MVP Work-Log Application
**Jira Key**: KAN-15
**Status**: To Do
**Priority**: Medium
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [MVP Work-Log Application] epic. It gives users control over their own comment contributions.

h2. User Story

As a logged-in user, I want to edit or delete my own comments so that I can fix typos or remove outdated information.

h2. Requirements

# User can edit their own comments on a task
# User can delete their own comments on a task
# Users cannot edit or delete comments authored by other users
# A confirmation prompt is shown before deleting a comment
# Edited comments show an "edited" indicator

h2. Technical Notes

No specific technical considerations discussed.
```

**Acceptance Criteria**:
```
(/) User can edit their own comments on a task
(/) User can delete their own comments on a task
(/) Users cannot edit or delete comments authored by other users
(/) A confirmation prompt is shown before deleting a comment
(/) Edited comments show an "edited" indicator
```

**Labels**: `mvp`, `comments`

---

## Epic: Project Setup & Infrastructure

**Jira Key**: KAN-16
**Status**: To Do
**Priority**: Highest

**Description**:
```
h2. Overview

Set up the technical foundation for the MVP work-log application, including project scaffolding, database configuration, and authentication infrastructure. This epic must be completed before any feature work can begin.

h2. Business Value

Without a properly configured development environment, database, and authentication layer, no feature stories can be implemented. This epic unblocks all feature development across the MVP.

h2. Success Metrics

* Backend and frontend projects are runnable locally with a single command
* Database schema supports all planned entities (users, projects, tasks, comments)
* Authentication middleware is functional and can protect API routes
```

**Acceptance Criteria**:
```
(/) Backend and frontend projects are initialised and runnable
(/) Database schema and migrations are defined and applied
(/) JWT authentication infrastructure is functional
(/) All developers can set up the project locally following a README
```

**Labels**: `mvp`, `infrastructure`, `workshop-2026-05-12`

---

### Story 2.1: Project scaffolding and dev environment

**Parent**: Project Setup & Infrastructure
**Jira Key**: KAN-17
**Status**: To Do
**Priority**: Highest
**Sizing Guidance**: Medium (5-8)

**Description**:
```
h2. Context

This story is part of the [Project Setup & Infrastructure] epic. It creates the initial project structure so developers can start building features.

h2. User Story

As a developer, I want the backend and frontend projects initialised with proper tooling so that I can start building features immediately.

h2. Requirements

# Backend project initialised with Node.js, Express, and TypeScript
# Frontend project initialised with React and Vite
# Linting and formatting configured (ESLint, Prettier)
# Both projects run locally with a single command
# Project structure follows standard conventions

h2. Technical Notes

Monorepo or separate repos — team decision. Node.js + Express + TypeScript backend, React + Vite frontend.
```

**Acceptance Criteria**:
```
(/) Backend project initialised with Node.js, Express, and TypeScript
(/) Frontend project initialised with React and Vite
(/) Linting and formatting configured (ESLint, Prettier)
(/) Both projects run locally with a single command
(/) Project structure follows standard conventions
```

**Labels**: `mvp`, `infrastructure`

---

### Story 2.2: Database schema and migrations

**Parent**: Project Setup & Infrastructure
**Jira Key**: KAN-18
**Status**: To Do
**Priority**: Highest
**Sizing Guidance**: Small (1-3)

**Description**:
```
h2. Context

This story is part of the [Project Setup & Infrastructure] epic. It sets up the data layer so that feature stories can persist and query data.

h2. User Story

As a developer, I want the database schema defined and migrations runnable so that the data layer is ready for feature development.

h2. Requirements

# Prisma schema defined with models for User, Project, Task, and Comment
# Relationships between models are correctly configured
# Migrations can be generated and applied with a single command
# SQLite database file is created and usable locally
# Seed script available for development data (optional)

h2. Technical Notes

SQLite via Prisma ORM as discussed.
```

**Acceptance Criteria**:
```
(/) Prisma schema defined with models for User, Project, Task, and Comment
(/) Relationships between models are correctly configured
(/) Migrations can be generated and applied with a single command
(/) SQLite database file is created and usable locally
(/) Seed script available for development data (optional)
```

**Labels**: `mvp`, `infrastructure`, `database`

---

### Story 2.3: Authentication infrastructure

**Parent**: Project Setup & Infrastructure
**Jira Key**: KAN-19
**Status**: To Do
**Priority**: Highest
**Sizing Guidance**: Medium (5-8)

**Description**:
```
h2. Context

This story is part of the [Project Setup & Infrastructure] epic. It provides the authentication layer that protects all API routes and identifies users.

h2. User Story

As a developer, I want JWT-based authentication middleware in place so that I can protect API routes and identify users.

h2. Requirements

# JWT token generation on login/registration is implemented
# Authentication middleware validates tokens on protected routes
# Invalid or expired tokens return appropriate error responses
# Password hashing is implemented securely
# Token refresh or expiry strategy is defined

h2. Technical Notes

JWT auth as discussed. Secure password hashing (bcrypt or similar).
```

**Acceptance Criteria**:
```
(/) JWT token generation on login/registration is implemented
(/) Authentication middleware validates tokens on protected routes
(/) Invalid or expired tokens return appropriate error responses
(/) Password hashing is implemented securely
(/) Token refresh or expiry strategy is defined
```

**Labels**: `mvp`, `infrastructure`, `auth`
