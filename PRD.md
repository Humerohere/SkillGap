# PRODUCT REQUIREMENTS DOCUMENT

## EXECUTIVE SUMMARY

**Product Name:** SkillGap

**Product Vision:** SkillGap helps job seekers and career switchers see exactly which skills they need to learn for their target job role through clear visual comparisons and actionable insights.

**Core Purpose:** Eliminates the confusion of "what should I learn next?" by showing users the precise gap between their current skills and their target role requirements, making career transitions and upskilling decisions clear and actionable.

**Target Users:** College students (final-year), career switchers, entry-level professionals, and freelancers looking to upskill for better roles. These users are actively exploring career paths and need clarity on learning priorities without being overwhelmed by complex market data.

**Key MVP Features:**
- User Authentication - System/Configuration
- Role Selection from Curated List - Configuration
- Current Skills Input - User-Generated
- Visual Skill Gap Display - System Data
- Skill Detail Cards - System Data
- Multiple Role Comparison Tracking - User-Generated

**Platform:** Web application (responsive, accessible via browser on all devices including mobile, tablet, and desktop)

**Complexity Assessment:** Simple
- State Management: Backend with localStorage cache for performance
- External Integrations: None (all data self-contained)
- Business Logic: Simple (skill matching, percentage calculations, progress tracking)

**MVP Success Criteria:**
- Users complete end-to-end workflow: register → select role → input skills → view gap → save comparison
- 70% of users complete at least one skill gap analysis
- Visual gap display renders correctly with progress bars/radar chart
- Users can save and view multiple role comparisons
- Skill detail cards provide actionable learning context
- Responsive design functions on mobile and desktop

---

## 1. USERS & PERSONAS

**Primary Persona:**
- **Name:** "Maya the Career Switcher"
- **Context:** 28-year-old marketing professional wanting to transition into UX Design. Has some self-taught design skills but unsure what else she needs to be job-ready. Feels overwhelmed by conflicting advice online about what to learn.
- **Goals:** Understand exactly what skills she's missing for UX Designer roles, prioritize learning based on difficulty and time investment, track progress as she learns new skills, explore alternative roles (UI Designer, Product Designer) to compare requirements.
- **Pain Points:** Doesn't know if she's "ready enough" to apply, wastes time learning skills that aren't critical for target roles, can't compare multiple career paths objectively, loses motivation without seeing progress.

**Secondary Persona:**
- **Name:** "Raj the Final-Year Student"
- **Context:** Computer Science student graduating in 6 months, knows academic programming but unsure which industry role fits his skills. Wants to identify gaps before job hunting starts.
- **Goals:** Match his academic skills to real job requirements, see which roles he's closest to being qualified for, focus final semester learning on high-impact skills.
- **Pain Points:** Job descriptions feel vague and inconsistent, doesn't know if his coursework translates to industry needs, worried about wasting time on irrelevant skills.

---

## 2. FUNCTIONAL REQUIREMENTS

### 2.1 Core MVP Features (Priority 0)

**FR-001: User Authentication**
- **Description:** Secure user registration, login, profile management, and session persistence
- **Entity Type:** System/Configuration
- **Operations:** Register, Login, View profile, Edit profile (name, email), Reset password, Logout
- **Key Rules:** Passwords hashed and stored securely, sessions persist across browser sessions, email must be unique
- **Acceptance:** Users can register with email/password, login to access saved data, edit profile details, and logout securely

**FR-002: Role Selection from Curated List**
- **Description:** Browse and select target job roles from pre-loaded, categorized list of 15-20 common tech and business roles
- **Entity Type:** Configuration
- **Operations:** View roles (categorized), Search roles, Select role, View role details (required skills preview)
- **Key Rules:** Roles organized into categories (Frontend, Backend, Data, Design, Business), popular roles highlighted, each role has 8-15 required skills
- **Acceptance:** Users can browse roles by category, search by keyword, see popular roles first, and select a target role to analyze

**FR-003: Current Skills Input**
- **Description:** Users declare their current skills by selecting from a checklist of all skills across all roles
- **Entity Type:** User-Generated
- **Operations:** Create (initial input), View (see selected skills), Edit (add/remove skills), List (see all available skills)
- **Key Rules:** Skills presented as multi-select checklist, users can select any skill regardless of target role, skill selections saved to user profile
- **Acceptance:** Users can check off skills they currently have, see their selections persist, and edit their skill list anytime

**FR-004: Visual Skill Gap Display**
- **Description:** Graphical comparison showing skills user has vs. skills required for target role with percentage match
- **Entity Type:** System Data
- **Operations:** View (graphical display), View (list fallback), Export (download as PDF/image)
- **Key Rules:** Primary view is progress bar or radar chart, secondary list view available, shows: Skills You Have (green), Skills You Need (red), Skills Matched (percentage)
- **Acceptance:** Users see clear visual representation of their skill gap, understand percentage match instantly, can toggle between graphical and list views

**FR-005: Skill Detail Cards**
- **Description:** Detailed information about each skill including description, difficulty, learning time, and free resources
- **Entity Type:** System Data
- **Operations:** View (click any skill to see details), List (browse all skills), Search (find specific skills)
- **Key Rules:** Each skill has: description (why it matters), difficulty level (Beginner/Intermediate/Advanced), estimated learning time (hours/weeks), 2-3 free resource links
- **Acceptance:** Users can click any missing skill to see actionable details, understand learning investment required, and access curated free resources

**FR-006: Multiple Role Comparison Tracking**
- **Description:** Save and manage multiple skill gap analyses to compare different career paths
- **Entity Type:** User-Generated
- **Operations:** Create (save comparison), View (see saved comparisons), Edit (update skills and auto-refresh), Delete (remove comparison), List (dashboard of all saved comparisons)
- **Key Rules:** Each saved comparison includes: target role, skill gap snapshot, date created, percentage match; comparisons auto-update when user adds new skills; optional historical snapshots preserved for progress tracking
- **Acceptance:** Users can save multiple role analyses, see them in a dashboard, watch progress update automatically, and optionally view historical snapshots

---

## 3. USER WORKFLOWS

### 3.1 Primary Workflow: Complete Skill Gap Analysis

**Trigger:** User wants to understand their skill gap for a target role
**Outcome:** User sees clear visual gap, understands what to learn next, and saves comparison for tracking

**Steps:**
1. User registers/logs in to SkillGap
2. System displays role selection screen with categories and search
3. User selects target role (e.g., "Frontend Developer")
4. System shows current skills input form with all available skills as checklist
5. User checks off skills they currently have and submits
6. System calculates gap and displays visual comparison (progress bar/radar chart) showing matched skills (green), missing skills (red), and percentage match
7. User clicks on missing skills to view detail cards with learning resources
8. User saves comparison to their dashboard for future tracking
9. System confirms save and shows option to analyze another role

### 3.2 Key Supporting Workflows

**Register Account:** User navigates to signup → enters email/password/name → submits → receives confirmation → redirected to role selection

**Login:** User enters credentials → system validates → redirects to dashboard (if saved comparisons exist) or role selection (if new user)

**Update Current Skills:** User navigates to profile → clicks "Edit Skills" → adds/removes skills from checklist → saves → all saved comparisons auto-update with new percentage matches

**Compare Multiple Roles:** User completes first analysis → clicks "Analyze Another Role" → selects different role → inputs same skills → sees new gap → saves second comparison → views both in dashboard side-by-side

**View Historical Progress:** User navigates to saved comparison → clicks "View History" → sees timeline of percentage match improvements with dates → understands learning progress over time

**Explore Skill Details:** User viewing gap analysis → clicks any red (missing) skill → modal opens with description, difficulty, time estimate, and resource links → user bookmarks resources → closes modal

---

## 4. BUSINESS RULES

### 4.1 Entity Lifecycle Rules

| Entity | Type | Who Creates | Who Edits | Who Deletes | Delete Action |
|--------|------|-------------|-----------|-------------|---------------|
| User Profile | System/Configuration | User (registration) | User | User | Hard delete (account deletion) |
| Current Skills | User-Generated | User | User | User | Soft delete (skill removal) |
| Saved Comparison | User-Generated | User | System (auto-update) | User | Soft delete (archive 30 days) |
| Historical Snapshot | System Data | System (on skill update) | None | User | Hard delete (with comparison) |
| Role Data | Configuration | Admin (pre-loaded) | Admin | Admin | Not allowed (MVP) |
| Skill Data | Configuration | Admin (pre-loaded) | Admin | Admin | Not allowed (MVP) |

### 4.2 Data Validation Rules

| Entity | Required Fields | Key Constraints |
|--------|-----------------|-----------------|
| User Profile | email, password, name | Email unique, password min 8 chars |
| Current Skills | userId, skillIds | At least 1 skill selected |
| Saved Comparison | userId, roleId, skillIds, percentageMatch | Role must exist, percentage 0-100 |
| Historical Snapshot | comparisonId, percentageMatch, date | Date not future, linked to comparison |
| Role Data | name, category, requiredSkillIds | 8-15 skills per role |
| Skill Data | name, description, difficulty, learningTime, resources | 2-3 resources minimum |

### 4.3 Access & Process Rules
- Users can only view/edit their own profile, skills, and saved comparisons
- Saved comparisons automatically update percentage match when user adds/removes current skills
- Historical snapshots created only when percentage match changes by 5% or more
- Users can save maximum 10 role comparisons (prevents database bloat)
- Deleted comparisons archived for 30 days before permanent deletion
- Role and skill data read-only for users (admin-managed in MVP)
- Skill detail cards always show 2-3 free resources (no paid content in MVP)

---

## 5. DATA REQUIREMENTS

### 5.1 Core Entities

**User**
- **Type:** System/Configuration | **Storage:** Backend (MongoDB)
- **Key Fields:** id, email, password (hashed), name, createdAt, updatedAt, lastLoginAt
- **Relationships:** has many CurrentSkills, has many SavedComparisons
- **Lifecycle:** Full CRUD with account deletion and data export

**CurrentSkills**
- **Type:** User-Generated | **Storage:** Backend (MongoDB)
- **Key Fields:** id, userId, skillIds (array), updatedAt
- **Relationships:** belongs to User, references Skills (many-to-many)
- **Lifecycle:** Create (initial input), View, Edit (add/remove skills), no delete (edit to empty array)

**SavedComparison**
- **Type:** User-Generated | **Storage:** Backend (MongoDB)
- **Key Fields:** id, userId, roleId, skillIds (snapshot), percentageMatch, createdAt, updatedAt, isArchived
- **Relationships:** belongs to User, references Role, has many HistoricalSnapshots
- **Lifecycle:** Create (save analysis), View, Edit (auto-update on skill changes), Delete (soft delete/archive)

**HistoricalSnapshot**
- **Type:** System Data | **Storage:** Backend (MongoDB)
- **Key Fields:** id, comparisonId, percentageMatch, skillIds (snapshot), createdAt
- **Relationships:** belongs to SavedComparison
- **Lifecycle:** Create (auto-generated on 5%+ change), View, Delete (with parent comparison)

**Role**
- **Type:** Configuration | **Storage:** Backend (MongoDB)
- **Key Fields:** id, name, category, description, requiredSkillIds (array), isPopular, createdAt
- **Relationships:** has many required Skills (many-to-many)
- **Lifecycle:** View only (admin-managed, pre-loaded 15-20 roles)

**Skill**
- **Type:** Configuration | **Storage:** Backend (MongoDB)
- **Key Fields:** id, name, description, difficulty (enum), learningTimeHours, resources (array of {title, url}), createdAt
- **Relationships:** belongs to many Roles
- **Lifecycle:** View only (admin-managed, pre-loaded ~100 skills)

### 5.2 Data Storage Strategy
- **Primary Storage:** Backend MongoDB database for all persistent data
- **Caching:** localStorage for current session data (selected role, skill input progress) to improve UX
- **Capacity:** MongoDB handles unlimited users and comparisons; localStorage used only for session state
- **Persistence:** All user data persists across sessions and devices via backend
- **Audit Fields:** All entities include createdAt, updatedAt; SavedComparison and HistoricalSnapshot track timestamps for progress visualization

---

## 6. INTEGRATION REQUIREMENTS

No external integrations required for MVP. All functionality is self-contained with pre-loaded role and skill data managed internally.

---

## 7. VIEWS & NAVIGATION

### 7.1 Primary Views

**Landing/Login Page** (`/`) - Hero section explaining value, login form, link to register, responsive design with mobile-first approach

**Registration Page** (`/register`) - Signup form (email, password, name), validation messages, link back to login

**Dashboard** (`/dashboard`) - Saved comparisons displayed as cards with role name, percentage match, last updated date; "Analyze New Role" button; quick stats (total roles analyzed, average match percentage)

**Role Selection** (`/roles`) - Categorized role cards (Frontend, Backend, Data, Design, Business), search bar at top, popular roles highlighted with badge, each card shows role name and skill count preview

**Skills Input** (`/roles/:roleId/skills`) - Multi-select checklist of all skills (grouped by category for easier scanning), progress indicator showing "X of Y skills selected", submit button to generate analysis

**Gap Analysis** (`/analysis/:comparisonId`) - Visual display (progress bar or radar chart toggle), percentage match prominently displayed, two sections: "Skills You Have" (green list) and "Skills You Need" (red list with click-to-detail), save/update comparison button

**Skill Detail Modal** (overlay on Gap Analysis) - Skill name, description (why it matters for role), difficulty badge, estimated learning time, 2-3 resource links with titles, close button

**Profile/Settings** (`/settings`) - Edit name/email, change password, view/edit current skills master list, export data, delete account

### 7.2 Navigation Structure

**Main Nav (logged in):** Dashboard | Analyze Role | My Skills | Settings | Logout
**Main Nav (logged out):** Home | Login | Register
**Default Landing:** Dashboard (if logged in) or Landing Page (if logged out)
**Mobile:** Hamburger menu with same navigation items, bottom nav bar for primary actions (Dashboard, Analyze, Profile)

---

## 8. MVP SCOPE & CONSTRAINTS

### 8.1 MVP Success Definition

The MVP is successful when:
- ✅ Users complete full workflow: register → select role → input skills → view gap → save comparison
- ✅ 70% of users complete at least one skill gap analysis within first session
- ✅ Visual gap display (progress bar/radar chart) renders correctly and updates in real-time
- ✅ Users can save and view multiple role comparisons in dashboard
- ✅ Saved comparisons auto-update when user adds new skills to profile
- ✅ Skill detail cards provide actionable context (description, difficulty, time, resources)
- ✅ Responsive design works seamlessly on mobile, tablet, and desktop
- ✅ All data persists across sessions and devices

### 8.2 In Scope for MVP

Core features included:
- FR-001: User Authentication (register, login, profile management)
- FR-002: Role Selection (browse 15-20 curated roles by category)
- FR-003: Current Skills Input (multi-select checklist)
- FR-004: Visual Skill Gap Display (progress bar/radar chart with percentage match)
- FR-005: Skill Detail Cards (description, difficulty, learning time, resources)
- FR-006: Multiple Role Comparison Tracking (save, auto-update, historical snapshots)

Additional MVP inclusions:
- Dashboard showing all saved comparisons
- Search functionality for roles
- Category-based role organization
- Popular roles highlighting
- Mobile-responsive design
- Data export (user profile and comparisons)
- Account deletion

### 8.3 Technical Constraints

- **Data Storage:** Backend MongoDB database for all persistent data; localStorage for session state only
- **Concurrent Users:** Expected 100-500 users in MVP phase
- **Performance:** Page loads <2s, skill gap calculations instant (<500ms), visual rendering <1s
- **Browser Support:** Chrome, Firefox, Safari, Edge (last 2 versions)
- **Mobile:** Responsive design supporting iOS Safari and Android Chrome
- **Offline:** Not supported in MVP (requires backend connection for all operations)
- **Data Limits:** Max 10 saved comparisons per user, ~100 total skills in database, 15-20 roles

### 8.4 Known Limitations

**For MVP:**
- No AI-powered role recommendations (users manually select roles)
- No live job market data integration (roles and skills are static, admin-curated)
- No personalized learning paths (users get generic resources for each skill)
- No social features (no sharing comparisons, no community)
- No multi-device real-time sync (data syncs on page load, not live)
- No advanced analytics (basic percentage match only, no trend predictions)
- Limited to 15-20 pre-loaded roles (no custom role creation)
- Resources are free links only (no paid course integrations)

**Future Enhancements:**
- V2 will add AI-powered role matching based on current skills
- V3 will integrate live job market data to update role requirements dynamically
- V4 will provide personalized learning paths with estimated timelines
- V5 will add social features (share progress, compare with peers)

---

## 9. ASSUMPTIONS & DECISIONS

### 9.1 Platform Decisions
- **Type:** Full-stack web application (React frontend + Node.js/Express backend + MongoDB)
- **Storage:** Backend database (MongoDB) for all persistent data; localStorage for session state caching only
- **Auth:** Backend JWT-based authentication with secure password hashing (bcrypt)

### 9.2 Entity Lifecycle Decisions

**User Profile:** Full CRUD with account deletion
- **Reason:** Users need complete control over their account and data per privacy standards

**CurrentSkills:** Create/View/Edit (no delete, edit to empty array instead)
- **Reason:** User-generated content that needs flexibility; removing all skills is same as deleting

**SavedComparison:** Create/View/Edit (auto-update)/Delete (soft delete)
- **Reason:** User-generated content with auto-update feature; soft delete preserves data for 30 days in case of accidental deletion

**HistoricalSnapshot:** Create (auto)/View/Delete (with parent)
- **Reason:** System-generated data for progress tracking; users don't manually create/edit, only view

**Role & Skill Data:** View only (admin-managed)
- **Reason:** Configuration data that must remain consistent across all users; prevents data corruption

### 9.3 Key Assumptions

1. **Users will explore 2-3 roles on average before committing to one**
   - Reasoning: Target users (career switchers, students) are in exploration phase and need to compare options before deciding on a learning path

2. **Visual representation (progress bar/radar chart) is more engaging than list view**
   - Reasoning: User preference indicated graphical view; visual feedback increases motivation and clarity compared to text-only lists

3. **Auto-updating saved comparisons is more valuable than static snapshots**
   - Reasoning: Users want to see progress reflected immediately; historical snapshots available for those who want to track growth over time

4. **15-20 curated roles cover 80% of target user needs**
   - Reasoning: Focusing on common tech and business roles (Frontend Dev, Data Analyst, UX Designer, etc.) serves majority of job seekers and career switchers without overwhelming them

5. **Free learning resources are sufficient for MVP validation**
   - Reasoning: Users need direction, not comprehensive courses; 2-3 quality free resources per skill validate if users find the gap analysis actionable before investing in paid integrations

### 9.4 Clarification Q&A Summary

**Q:** When users input their current skills, should they see a list of skills specific to their selected target role to check off, or should they select from a global list of all possible skills first?
**A:** Users select from a global list of all possible skills (not role-specific)
**Decision:** Skills input form shows all ~100 skills across all roles, allowing users to declare any skill they have regardless of target role; this enables accurate gap analysis and supports multi-role comparison

**Q:** When a user learns a new skill and updates their profile, should their previously saved role comparisons automatically update to reflect this progress, or are saved comparisons meant to be static snapshots of that moment in time?
**A:** Automatically update role comparisons to reflect progress, while optionally keeping historical snapshots for users who want to track growth over time
**Decision:** SavedComparison entities auto-update percentage match when CurrentSkills changes; HistoricalSnapshot entities created when percentage changes by 5%+ to preserve progress timeline

**Q:** For the visual skill gap display, do you prefer a simple list view (Green/Red lists), or a more graphical representation like a progress bar or radar chart?
**A:** A graphical view (progress bars or radar chart) is preferred, with a simple list view as a secondary option for clarity and quick scanning
**Decision:** Primary view is progress bar (simpler to implement and understand) with toggle to radar chart (more engaging visual); list view available as fallback for accessibility and quick scanning

**Q:** How would you like the 15-20 curated roles to be organized on the selection screen?
**A:** Organize roles into clear categories (e.g., Frontend, Backend, Data, Design, Business) with a search bar and popular roles highlighted for quick selection
**Decision:** Role selection screen uses card-based layout with category filters (Frontend, Backend, Data, Design, Business), search bar at top, and "Popular" badge on high-demand roles (Frontend Dev, Data Analyst, UX Designer)

---

**PRD Complete - Ready for Development**
