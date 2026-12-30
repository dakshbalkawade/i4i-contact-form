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

- Next.js 15 App Router
- React 19
- TypeScript
- Supabase PostgreSQL
- Zod validation
- Vitest for validation tests

## Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project

## 1. Extract and install

Extract the project ZIP to a normal folder. Open CMD in the extracted `i4i-contact-form-complete` folder and run:

```cmd
npm install
```

## 2. Configure Supabase

1. Create a Supabase project.
2. Open **Project Settings -> API Keys**.
3. Copy the **Project URL**.
4. Under **Secret keys**, create or copy a server-side secret key. Do not use a publishable key for this server-only connection.
5. In the project folder, create `.env.local` from the example:

```cmd
copy .env.example .env.local
```

6. Edit `.env.local` and set the values:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SECRET_KEY=your-supabase-secret-key
```

Do not prefix either variable with `NEXT_PUBLIC_`. The secret key must only be used by server-side code. Never commit `.env.local`, paste the key into source files, or share it in screenshots or chat. The `.env.local` file is excluded by `.gitignore`.

## 3. Create the database table

1. Open your Supabase project.
2. Open **SQL Editor** and create a new query.
3. Paste the contents of `supabase/schema.sql`.
4. Run the query once.

The SQL creates `public.contact_messages`, enables Row Level Security, and grants table access to the `service_role` database role. There are no public `anon` or `authenticated` read/insert policies. The Next.js server uses the secret key to perform database operations; the key is not sent to the browser.

## 4. Run the application

```cmd
npm run dev
```

Open http://localhost:3000.

## 5. Run project checks

Run these commands from the project folder:

```cmd
npm test
npm run lint
npm run typecheck
npm run build
npm audit
```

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

## Verification status

The following checks were run locally and passed:

- `npm test` — 8 tests passed.
- `npm run lint` — passed with no reported errors or warnings.
- `npm run typecheck` — passed.
- `npm run build` — passed.
- `npm audit` — 0 vulnerabilities reported.

The form was also opened locally, a valid submission was saved to Supabase, the saved entry appeared on the page, and the entry remained visible after refreshing the page.

## Manual checks before submission

- [ ] Replace any personal test record with synthetic assessment data.
- [ ] Test invalid email, too-short name, and too-short message through the form UI.
- [ ] Confirm the final GitHub repository does not contain `.env.local` or any secret.
- [ ] Rotate the Supabase secret key if it has been exposed or shared.

## AI assistance disclosure

AI tools were used to generate portions of the project's application code and configuration and to assist with troubleshooting. I configured the Supabase project, ran the database setup, connected the application locally, verified a successful submission and data persistence, and ran the project's automated checks. I am responsible for reviewing the final implementation and being able to explain how it works.

## Security notes

- `SUPABASE_SECRET_KEY` is used only by server-side code in `src/lib/supabase.ts`.
- Never expose the secret key through a `NEXT_PUBLIC_` variable or import the server-only client into a client component.
- `.env.local` is excluded by `.gitignore`.
- Row Level Security is enabled, with no public `anon` or `authenticated` table policies.
- Use synthetic data for the assessment.
- This is an assessment project. Before production use, add abuse protection such as rate limiting and an appropriate monitoring strategy.
