# I4I Contact Form

A single-page contact form built for the I4I Sciences Web Developer Internship assignment.

## Assignment requirements covered

- A form with **name**, **email**, and **message** fields.
- Server-side input validation.
- Save valid submissions to Supabase.
- Display the latest saved entries on the page.
- Keep credentials outside the source code.
- Use synthetic data while testing.

## Technology

- Next.js App Router
- React
- TypeScript
- Supabase PostgreSQL
- Zod validation
- Vitest for validation tests

## Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project

## 1. Extract the project

Extract the ZIP file to a normal folder before opening it in VS Code. Do not edit files while browsing inside the ZIP archive.

## 2. Install dependencies

Open CMD in the extracted `i4i-contact-form-complete` folder and run:

```cmd
npm install
```

## 3. Configure Supabase

1. Create a Supabase project.
2. Open **Project Settings -> API**.
3. Copy the Project URL.
4. Copy the service-role key from the API keys section.
5. In the project folder, create `.env.local` from the example:

```cmd
copy .env.example .env.local
```

6. Open `.env.local` and replace the example values:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Do not add `NEXT_PUBLIC_` to either variable. Do not paste real credentials into source files, screenshots, GitHub, or chat.

## 4. Create the database table

1. Open your Supabase project.
2. Open **SQL Editor**.
3. Create a new query.
4. Paste the contents of `supabase/schema.sql`.
5. Run the query.

The SQL creates the `contact_messages` table and enables Row Level Security. It does not create public read or insert policies. Database access is performed on the Next.js server with the service-role key.

## 5. Start the application

```cmd
npm run dev
```

Open http://localhost:3000.

## 6. Run checks

Run each command from the project folder:

```cmd
npm test
npm run lint
npm run typecheck
npm run build
```

Do not mark a check as passed until the command completes successfully on your machine.

## How the application works

1. The browser submits the form to a Next.js Server Action.
2. The Server Action reads the submitted `FormData`.
3. Zod validates and trims the values on the server.
4. Invalid values are returned to the form with field-level messages.
5. Valid values are inserted into Supabase from the server.
6. The page is revalidated and reads the latest 50 records from Supabase.
7. React renders saved records as text; submitted content is not inserted as raw HTML.

## Project structure

```text
src/
  app/
    actions.ts            # Server Action: validate and save submissions
    contact-form.tsx      # Client-side form and status messages
    globals.css           # Responsive styling
    layout.tsx            # Root layout and page metadata
    page.tsx              # Reads and displays saved records
  lib/
    form-state.ts         # Shared form state type
    supabase.ts           # Server-only Supabase client
    validation.ts         # Zod schema
    validation.test.ts    # Validation unit tests
supabase/
  schema.sql              # Database table and access configuration
```

## Manual test checklist

- [ ] Application opens at `http://localhost:3000`.
- [ ] Submit a valid name, email, and message.
- [ ] A success message appears.
- [ ] The row appears in the Supabase `contact_messages` table.
- [ ] The saved entry appears on the page after submission.
- [ ] Refresh the page and confirm the entry remains visible.
- [ ] Try an invalid email address.
- [ ] Try a name shorter than 2 characters.
- [ ] Try a message shorter than 10 characters.
- [ ] Confirm no credentials are committed to Git.

## AI assistance disclosure

AI assistance generated the initial draft of the following files:

- Project configuration: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.ts`, and `.gitignore`.
- Application code: `src/app/actions.ts`, `src/app/contact-form.tsx`, `src/app/page.tsx`, `src/app/layout.tsx`, and `src/app/globals.css`.
- Supporting code: `src/lib/form-state.ts`, `src/lib/supabase.ts`, `src/lib/validation.ts`, and `src/lib/validation.test.ts`.
- Database and documentation: `supabase/schema.sql` and `README.md`.

The developer should record their own subsequent design decisions, code changes, debugging, and test results accurately. Only checks that have actually been run successfully should be marked as passed.

## Security notes

- The Supabase service-role key is used only by server-side code in `src/lib/supabase.ts`.
- The key must never be placed in a `NEXT_PUBLIC_` variable or imported into a client component.
- `.env.local` is excluded by `.gitignore`.
- Row Level Security is enabled, with no public policies.
- Use only made-up data for the assessment.
- This is a small assessment project. Before production use, add abuse protection such as rate limiting and an appropriate monitoring strategy.
