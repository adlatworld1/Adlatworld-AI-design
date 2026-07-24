# Custom LMS Architecture & Development Roadmap: Tech Safety Courses

## Executive Summary
This document serves as the architectural blueprint and development roadmap for the new custom Learning Management System (LMS) for **Tech Safety Courses**. Transitioning from WordPress (Tutor LMS) to a custom Laravel & Vue 3 SPA architecture will provide maximum performance, robust security, scalability, and lay the foundation for future mobile applications.

---

## 1. Database Schema & ERD Architecture
To facilitate a seamless cross-database migration from WordPress and accommodate the new LMS requirements, the database schema is highly normalized.

### Core Tables
*   **`users`**: `id`, `name`, `email`, `password` (supports WP phpass temporarily), `role` (admin, student), `current_session_id` (for concurrent login prevention), `created_at`, `updated_at`.
*   **`courses`**: `id`, `title`, `slug`, `description`, `price_ngn`, `price_usd`, `status` (draft, published), `thumbnail_path`, `created_at`, `updated_at`.
*   **`modules`**: `id`, `course_id`, `title`, `order`, `created_at`, `updated_at`.
*   **`lessons`**: `id`, `module_id`, `title`, `content_text`, `type` (video, text, resource, live_link), `video_url`, `video_provider` (youtube, vimeo, local), `drip_delay_days`, `order`, `created_at`.
*   **`enrollments`**: `id`, `user_id`, `course_id`, `status` (active, completed, suspended), `enrolled_at`, `completed_at`.
*   **`lesson_progress`**: `id`, `user_id`, `lesson_id`, `status` (started, completed), `completed_at`.
*   **`quizzes`**: `id`, `lesson_id`, `title`, `passing_score_percentage`.
*   **`questions`**: `id`, `quiz_id`, `question_text`, `type` (multiple_choice, boolean).
*   **`answers`**: `id`, `question_id`, `answer_text`, `is_correct` (boolean).
*   **`quiz_attempts`**: `id`, `user_id`, `quiz_id`, `score`, `is_passed`, `created_at`.
*   **`transactions`**: `id`, `user_id`, `course_id`, `amount`, `currency`, `gateway` (paystack, flutterwave, manual), `reference`, `proof_of_payment_path`, `status` (pending, verified, failed).
*   **`certificates`**: `id`, `user_id`, `course_id`, `pdf_path`, `issued_at`.

---

## 2. Vue 3 + Inertia.js Architectural Design (Mobile-Ready)
To ensure the backend is ready for future iOS/Android apps, we will adopt a **Service-Oriented Architecture (SOA)** for the backend and a component-driven SPA for the frontend.

### Backend Strategy (Thin Controllers, Fat Services)
Controllers should handle HTTP requests and responses only. Business logic will live in Service classes.
*   **Web Flow:** `CourseController` -> `CourseService` -> Inertia Vue Page.
*   **Future API Flow:** `Api\CourseController` -> `CourseService` -> JSON Response.

### Frontend Structure & State Management
*   **Framework:** Vue 3 (Composition API) + Inertia.js.
*   **Styling:** Tailwind CSS with a custom configuration for the corporate Blue branding and Glassmorphism effects (utilizing `backdrop-blur` and semi-transparent `bg-white/30` layers).
*   **State Management:** Since Inertia handles server state, **Pinia** will be strictly used for client-side ephemeral state (e.g., Sidebar toggles, Video Player volume, Theme preferences).

**Directory Structure:**
```
resources/js/
├── Components/
│   ├── UI/ (Buttons, Inputs, GlassCard)
│   ├── LMS/ (CourseGrid, LessonSidebar, UnifiedVideoPlayer)
├── Layouts/
│   ├── AdminLayout.vue
│   ├── StudentDashboardLayout.vue
├── Pages/
│   ├── Auth/
│   ├── Admin/
│   ├── Student/ (Dashboard, CourseView, LessonView)
```

---

## 3. Step-by-Step Data Migration Strategy
We will utilize Laravel's `DB` facade to connect to the existing WordPress database directly from the same server.

**Configuration:** Add a `wordpress` connection in `config/database.php`.
**Execution:** Create an Artisan Command: `php artisan migrate:wp-lms`

### Migration Pipeline Steps:
1.  **Users & Passwords:** Query `wp_users` and `wp_usermeta`. Move records to the `users` table.
    *   *Password Handling:* WordPress uses `phpass`. We will integrate a custom Laravel Hash Driver (e.g., `jgrossi/corcel` or a custom implementation of `wp_check_password()`). Upon a user's first successful login, the system will transparently rehash their password to Laravel's native `bcrypt` for future use.
2.  **Courses & Hierarchy:** Map `wp_posts` (post_type = 'courses') to the `courses` table. Extract Tutor LMS meta fields for pricing and settings. Map `wp_posts` (topics and lessons) to `modules` and `lessons`.
3.  **Media Links:** Parse WordPress `post_content` and meta fields to extract YouTube/Vimeo URLs or local attachments, populating the `video_provider` and `video_url` columns.
4.  **Enrollments & Progress:** Query Tutor LMS custom tables or `wp_postmeta` to reconstruct the `enrollments` and `lesson_progress` tables.

---

## 4. Unified Video Player Component
The frontend will feature a unified `<UnifiedVideoPlayer>` Vue component to seamlessly handle different video sources while tracking progress.

### Architecture:
```vue
<template>
  <div class="video-container relative rounded-xl overflow-hidden shadow-glass">
    <!-- Local Video -->
    <video v-if="provider === 'local'" ref="localPlayer" @ended="handleComplete" controls>
      <source :src="url" type="video/mp4">
    </video>

    <!-- YouTube -->
    <div v-else-if="provider === 'youtube'" id="yt-player"></div>

    <!-- Vimeo -->
    <div v-else-if="provider === 'vimeo'" id="vimeo-player"></div>
  </div>
</template>
```
*   **YouTube:** Utilize the YouTube IFrame Player API. Listen for `YT.PlayerState.ENDED` to trigger lesson completion.
*   **Vimeo:** Utilize `@vimeo/player` NPM package. Listen for the `ended` event.
*   **Security:** For local videos stored on cPanel, routes will be protected via Laravel signed URLs or middleware that checks enrollment before streaming the file.

---

## 5. Account Security & Session Management
To prevent students from sharing accounts (concurrent logins):
1.  Set `SESSION_DRIVER=database` in `.env`.
2.  In Laravel Auth Event `Login`, update the `current_session_id` on the `users` table.
3.  Implement a custom Middleware `EnsureSingleSession` that compares the active session ID with the database. If they don't match, log the user out and redirect with an error: *"Your account has been accessed from another device."*

---

## 6. cPanel Deployment Guide
Shared/VPS cPanel environments require specific configurations for Laravel applications.

### 1. Directory Setup
*   Place the Laravel application folder outside `public_html` (e.g., `/home/user/lms_app`).
*   Symlink or configure the subdomain (e.g., `lms.techsafetycourses.com`) document root to point to `/home/user/lms_app/public`.

### 2. Environment & Email
*   Configure `.env` with cPanel SMTP credentials to route system emails natively.
```env
MAIL_MAILER=smtp
MAIL_HOST=mail.techsafetycourses.com
MAIL_PORT=465
MAIL_ENCRYPTION=ssl
```

### 3. Automations (Cron Jobs)
Drip content and email queues require Laravel's Scheduler and Queue Worker. Add the following to cPanel's Cron Jobs interface:
*   **Scheduler (Every minute):**
    `/usr/local/bin/php /home/user/lms_app/artisan schedule:run >> /dev/null 2>&1`
*   **Queue Worker (Every minute):** (Since cPanel usually doesn't have Supervisor, we run the worker to process existing jobs and exit).
    `/usr/local/bin/php /home/user/lms_app/artisan queue:work --stop-when-empty >> /dev/null 2>&1`

### 4. File Permissions
Ensure the `storage` and `bootstrap/cache` directories are writable by the web server process.
```bash
chmod -R 775 storage bootstrap/cache
```

---

## Development Roadmap
*   **Phase 1:** Core Setup, DB Architecture, and Authentication (Custom WP Hash driver, Session Control).
*   **Phase 2:** Admin Dashboard (Course CRUD, Lesson management, Approving Manual Bank Transfers).
*   **Phase 3:** Student Application (UI/UX, Unified Video Player, Quiz Engine).
*   **Phase 4:** Migration Scripts (Writing and testing the cross-database Artisan commands on a staging clone).
*   **Phase 5:** Integrations (Paystack, Flutterwave, PDF Certificate generation via snappy/dompdf).
*   **Phase 6:** UAT, Migration Execution (Zero-downtime cutover), and Go-Live.
