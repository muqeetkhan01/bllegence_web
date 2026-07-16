# Bllegence Web

Frontend app plus Firebase-backed authentication and user-management foundation.

## Getting Started

Run the development server:

```bash
npm run dev
```

## Firebase Auth Setup

The app uses Firebase Auth and Firestore project `bllegance-app`.

For immediate local testing, click **Open Demo Super Admin** on the login
screen. Demo mode stores schools, grades, users, roll numbers, and parent-child
links in browser local storage. Generated demo accounts can log in with their
generated email and the default password below.

Before using `/admin`, create the first Super Admin Auth account in Firebase
Console, then create a matching Firestore document:

Collection: `users`
Document ID: Firebase Auth UID

```json
{
  "uid": "<Firebase Auth UID>",
  "email": "superadmin@example.com",
  "fullName": "Super Admin",
  "role": "super-admin",
  "status": "active",
  "defaultPasswordChangeRequired": false
}
```

After that, the Super Admin can create schools. School creation automatically
creates the first School Admin account and generated credentials.

## Auth Model

- `schools`: one record per school.
- `grades`: school-scoped grades/classes.
- `users`: all login profiles with role and school scope.
- `students`: student records keyed by student Auth UID.
- `parents`: parent records keyed by parent Auth UID.
- `teacherGradeAssignments`: many-to-many teacher-grade links.
- `parentStudentLinks`: many-to-many parent-student links.
- `studentSerialCounters`: transactional roll-number counters per school/grade.

## Checks

```bash
npm run lint
npm test
npm run build
```
