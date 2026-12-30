import ContactForm from "./contact-form";
import { getSupabaseServerClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

type MessageResult =
  | { messages: ContactMessage[]; error: false }
  | { messages: []; error: true };

async function getSavedMessages(): Promise<MessageResult> {
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("contact_messages")
      .select("id, name, email, message, created_at")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      console.error("Supabase read failed:", error.message);
      return { messages: [], error: true };
    }

    return { messages: data ?? [], error: false };
  } catch (error) {
    console.error(
      "Could not load saved messages:",
      error instanceof Error ? error.message : "Unknown server error"
    );
    return { messages: [], error: true };
  }
}

export default async function HomePage() {
  const result = await getSavedMessages();

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">CONTACT PORTAL</p>
        <h1>Let&apos;s start a conversation.</h1>
        <p className="hero-copy">
          Send a message using the form below. Your saved submissions appear in
          the entries section.
        </p>
      </header>

      <section className="panel" aria-labelledby="form-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">NEW SUBMISSION</p>
            <h2 id="form-heading">Contact form</h2>
          </div>
          <span className="step-indicator">01 / FORM</span>
        </div>
        <ContactForm />
      </section>

      <section className="entries-section" aria-labelledby="entries-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DATABASE RECORDS</p>
            <h2 id="entries-heading">Saved entries</h2>
          </div>
          {!result.error && (
            <span className="entry-count">{result.messages.length} shown</span>
          )}
        </div>

        {result.error ? (
          <div className="empty-state" role="status">
            <h3>Entries are unavailable</h3>
            <p>
              Check the Supabase settings in your local environment and try
              again.
            </p>
          </div>
        ) : result.messages.length === 0 ? (
          <div className="empty-state">
            <h3>No saved entries yet</h3>
            <p>Submit the form to create the first entry.</p>
          </div>
        ) : (
          <div className="entries-list">
            {result.messages.map((entry) => (
              <article className="entry-card" key={entry.id}>
                <div className="entry-topline">
                  <h3>{entry.name}</h3>
                  <time dateTime={entry.created_at}>
                    {new Date(entry.created_at).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                      timeZone: "Asia/Kolkata"
                    })}
                  </time>
                </div>
                <a className="entry-email" href={`mailto:${entry.email}`}>
                  {entry.email}
                </a>
                <p className="entry-message">{entry.message}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        Built with Next.js, TypeScript and Supabase.
      </footer>
    </main>
  );
}
