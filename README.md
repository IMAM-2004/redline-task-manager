NAME : NUR IMAMULHAQ BIN ANWARUL HAQ
STUDENT ID : 2025172817

REDLINE Task Management System 

- Project Overview

REDLINE is a modern, responsive, and robust web application designed specifically for students to manage their academic workload efficiently. Built with a sleek Red & Black aesthetic featuring Glassmorphism UI elements, it helps students track tasks and projects before they hit the "red line" (deadline).

- Key Features

1. Advanced Authentication & Security

User Registration: New users can create personal accounts (stored locally via localStorage).

Secure Login: Access control ensures only registered users can enter.

Password Toggle: Improved UX with a "Show/Hide" password eye icon.

Data Isolation: Each user has their own private workspace. User A cannot see User B's tasks or profile.

2. Interactive Dashboard

Personalized Student Banner: Displays the student's profile picture, ID, and Course code upon login.

Real-time Analytics (Chart.js):

Task Status (Polar Area Chart): Visualizes Pending, In Progress, and Completed tasks using traffic-light colors.

Project Priority (Doughnut Chart): Breaks down projects by High, Medium, and Low priority.

Dynamic Stats: Counters for total tasks and projects update instantly.

3. Task Management (CRUD)

Create: Add new tasks with title, subject code, and specific deadlines.

Read: View tasks in a responsive table with search filtering.

Update: Edit task details or quickly toggle status using the Checkmark (✅) button.

Delete: Remove unwanted tasks with confirmation prompts.

Overdue Logic: Dates automatically turn RED and display an alert icon if the deadline has passed.

4. Project Management

Priority Tracking: Categorize projects by Low, Medium, or High priority.

Status Tracking: Mark projects as "Active" or "Completed".

Visual Cues: Completed projects are visually distinguished (grayed out with strikethrough text).

5. Customization & UI/UX

Theme Switcher: Fully functional Dark/Light Mode toggle.

Dark Mode: Cyberpunk-inspired Red/Black gradient with Neon glow effects.

Light Mode: Clean, professional white/pastel layout for readability.

Profile Management:

Update Full Name, Student ID, and Course.

Profile Picture: Upload custom images (stored as Base64) or use the "Remove Picture" feature to reset to the default avatar.

- Technologies Used

HTML5: Semantic structure.

CSS3: Custom animations (Pulse), Glassmorphism effects, and Gradient backgrounds.

Bootstrap 5.3: Responsive grid system, modals, and components.

JavaScript (Vanilla): Core logic, DOM manipulation, and LocalStorage management.

Chart.js: Interactive data visualization.

Bootstrap Icons: Visual iconography.

- How to Run

Clone this repository or download the files.

Open index.html in your web browser (Google Chrome recommended).

To Test:

Register: Click "Create New Account" to register a new user.

Login: Use your newly created credentials.

Admin Access (Optional): Username: admin, Password: admin.

- Localization

Designed with a Malaysian context, featuring a localized footer for REDLINE SYSTEMS MALAYSIA.

© 2024 REDLINE Task Management System. All Rights Reserved.
