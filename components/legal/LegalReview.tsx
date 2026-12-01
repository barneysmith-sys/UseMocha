import type { ReactNode } from "react";

export function Flag({ children }: { children: ReactNode }) {
  return <span className="ml-flag">{children}</span>;
}

export function DraftBanner() {
  return (
    <p className="ml-note">
      Draft for review. This is not a published policy. Highlighted{" "}
      <Flag>[brackets]</Flag> still need a decision. Do not merge this to
      production until the questions at the end are answered and a lawyer has
      reviewed the text.
    </p>
  );
}

export function OpenQuestions() {
  return (
    <>
      <h2 id="questions">Questions still needed</h2>
      <ol>
        <li>
          Legal entity name, mailing address, and phone? The repo names Barney J.
          Smith as founder, not an LLC or Inc.
        </li>
        <li>
          Effective / last-updated date for both documents?
        </li>
        <li>
          Contact email: <code>help@usemocha.app</code> (universities and Pro
          pages) or <code>hello@usemocha.app</code> (legacy legal footer)? Is
          there a DPO?
        </li>
        <li>
          Age: 18 only, or 13+ with parental consent? There is no age gate in
          the product. University students can be under 18.
        </li>
        <li>
          Governing law and venue (state and county)?
        </li>
        <li>
          Disputes: state courts, informal negotiation then AAA arbitration, or
          arbitration only? Class-action waiver?
        </li>
        <li>
          Liability cap: a dollar amount, fees paid in the prior months, or
          none because the product is free?
        </li>
        <li>
          Keep Google Analytics (<code>G-SPLL85SBFX</code>) on the static HTML
          pages? Add a cookie banner? The Next.js App Router pages do not load
          that tag today.
        </li>
        <li>
          Confirm Gemini’s data-use terms for Mocha’s Google Cloud / API
          project, including whether Google may train on audio or transcripts
          and how long Google retains them.
        </li>
        <li>
          Confirm the live Supabase <code>sessions</code> table is still in
          use, what is stored there in production, and how a user can delete
          it.
        </li>
        <li>
          Confirm whether Vercel KV is enabled in production (IP rate-limit
          counters in <code>lib/server/interview.js</code>).
        </li>
        <li>
          Confirm Pro is waitlist-only with no payments. The Termly payment and
          advertiser clauses were dropped for that reason.
        </li>
        <li>
          Treat live microphone audio as “audio information” (CCPA category H),
          not a biometric voiceprint (category E)? Mocha does not store
          voiceprints.
        </li>
        <li>
          EEA/UK representative, Standard Contractual Clauses, or Binding
          Corporate Rules? None of those exist in the repo.
        </li>
      </ol>
    </>
  );
}

export function PrivacyRepoNotes() {
  return (
    <>
      <h2>Repo notes used for this draft</h2>
      <p>
        Filled from the current UseMocha codebase. Anything not listed here was
        left as a highlighted placeholder or dropped because the product does
        not do it.
      </p>
      <ul>
        <li>
          Microphone: <code>getUserMedia</code> in{" "}
          <code>components/interview/geminiLive.ts</code> and{" "}
          <code>components/interview/roomAudio.ts</code>. Live voice sends 16
          kHz PCM to Gemini over WebSocket. Fallback voice uses the browser
          Speech Recognition API. Typed answers never use the microphone.
        </li>
        <li>
          The room copy in <code>components/interview/InterviewRoom.tsx</code>{" "}
          says this prototype does not save anything to Mocha. Session state,
          transcripts, scores, and debrief live in React memory for that tab.
        </li>
        <li>
          Transcripts and scores: after a round,{" "}
          <code>InterviewRoom.tsx</code> POSTs turns to{" "}
          <code>/api/grade</code>, which builds a text prompt in{" "}
          <code>lib/interview/grade.ts</code> and calls Gemini in{" "}
          <code>lib/server/interview.js</code>. Mocha’s API does not write that
          payload to a database.
        </li>
        <li>
          Gemini models in code: <code>gemini-3.8-flash</code> /{" "}
          <code>gemini-2.5-flash</code> for grading,{" "}
          <code>gemini-3.8-live</code> for live voice, Charon TTS for spoken
          questions. Key: <code>GEMINI_API_KEY</code>.
        </li>
        <li>
          Server logs record industry, word count, scores, and request ids — not
          the answer text (<code>lib/server/interview.js</code>). Rate limits
          may store IP counters in Vercel KV if those env vars are set.
        </li>
        <li>
          Accounts: Google OAuth and email magic link via Supabase in{" "}
          <code>public/signin.html</code> and{" "}
          <code>app/auth/finish/page.tsx</code>. Tokens sit in{" "}
          <code>localStorage</code> as <code>mocha_sb_session</code>.
        </li>
        <li>
          Legacy <code>public/app.html</code> also writes practice history to{" "}
          <code>localStorage</code> (<code>mocha_hist</code>) and, when signed
          in, to the Supabase <code>sessions</code> table (question, score,
          date, role). The Next.js interview room does not.
        </li>
        <li>
          Google Analytics <code>G-SPLL85SBFX</code> is on{" "}
          <code>signin.html</code>, <code>dashboard.html</code>,{" "}
          <code>pro.html</code>, <code>universities.html</code>, and{" "}
          <code>app.html</code>. It is not in <code>app/layout.tsx</code>.
        </li>
        <li>
          No Stripe, no card form, no billed Pro. <code>public/pro.html</code>{" "}
          is a waitlist. Formspree collects name/email on the legacy signup in{" "}
          <code>public/app.html</code>.
        </li>
        <li>
          No Cookie Notice page, no DSAR form, no DPO, no EEA/UK representative.
        </li>
      </ul>
    </>
  );
}
