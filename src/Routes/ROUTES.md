# API Routes — Step by step

This file lists available routes, HTTP method, path, expected request body, authentication, and required roles.

## Auth
- POST /api/auth/register
  - Purpose: Create a new user (admin creates doctors or patients).
  - Auth: Protected — only an `admin` should call this endpoint (the controller assumes admin creation).
  - Body (JSON): { name, email, password, role }
  - Response: 201 with created user info (id, name, email, role)

- POST /api/auth/login
  - Purpose: Authenticate user and return JWT
  - Auth: Public
  - Body (JSON): { email, password }
  - Response: { token, user: { _id, name, role } }

## Doctors
- POST /api/doctors/
  - Purpose: Create a doctor
  - Auth: Required (JWT) + role: `admin`
  - Body (JSON): { name, specialization, experience }
  - Response: 201 with created doctor

- GET /api/doctors/
  - Purpose: List all doctors
  - Auth: Required (JWT) + roles: `admin`, `doctor`
  - Response: { doctors: [...] }

## Patients
- POST /api/patients/
  - Purpose: Create a patient
  - Auth: Required (JWT) + roles: `admin`, `doctor`
  - Body (JSON): { name, age, gender, phone, disease }
  - Response: 201 with created patient

- GET /api/patients/
  - Purpose: List all patients
  - Auth: Required (JWT) + roles: `admin`, `doctor`
  - Response: { patients: [...] }

- GET /api/patients/:id
  - Purpose: Get single patient by id
  - Auth: Required (JWT) + roles: `admin`, `doctor`
  - Response: { patient }

- PUT /api/patients/:id
  - Purpose: Update patient
  - Auth: Required (JWT) + roles: `admin`, `doctor`
  - Body: fields to update
  - Response: updated patient

- DELETE /api/patients/:id
  - Purpose: Delete patient
  - Auth: Required (JWT) + role: `admin`
  - Response: { message }

## Notes / Next steps
- Middleware `authenticateToken` and `authorize` are used on protected routes. Ensure your JWT signing environment variable matches (controllers use `process.env.JWT_SEC`, middleware references `process.env.JWT_SECRET`).
- There are some filename / export inconsistencies in models/controllers (e.g., `Docter.js` vs imports from `Doctor.js`). If you see runtime import errors, align model filenames and their exports with controller imports.
