import type { ReactNode } from "react";

export function Flag({ children }: { children: ReactNode }) {
  return <span className="ml-flag">{children}</span>;
}

export function DraftBanner() {
  return (
    <p className="ml-note">
      Draft for review. This is not a published policy. The last-updated date
      will be the day these pages go live. Highlighted{" "}
      <Flag>[brackets]</Flag> still need a decision. Do not merge this to
      production until the remaining dashboard items at the end are answered
      and a lawyer has reviewed the text.
    </p>
  );
}

export function OpenQuestions() {
  return (
    <>
      <h2 id="questions">Remaining dashboard and decision items</h2>
      <p>
        Operator identity, contact inbox, 18+ eligibility, and ordinary courts
        (no arbitration, no class waiver) are set. What is still open:
      </p>
      <ol>
        <li>
          Mailing address (and phone, if any) for the contact block. There is
          no DPO, EEA representative, or UK representative in the repo.
        </li>
        <li>
          Governing law and court venue (state and county). Disputes go to
          ordinary courts; the location is not chosen yet.
        </li>
        <li>
          Liability cap: a dollar amount, fees paid in a lookback period, or
          none because Mocha is free.
        </li>
        <li>
          Google Cloud / Gemini billing for this project: paid or unpaid. Unpaid
          Gemini API use may allow Google to train on prompts and audio; paid
          use is covered by Google’s paid data-protection terms and shorter
          abuse-log retention. Gemini also requires 18+ and Paid Services for
          EEA, UK, and Switzerland users. Confirm in Google AI Studio / Cloud.
        </li>
        <li>
          Whether production Vercel has <code>KV_REST_API_URL</code> and{" "}
          <code>KV_REST_API_TOKEN</code> set. The code stores IP counters at 25
          requests per day with a 24-hour TTL if they are. Team env listing was
          not readable from this agent.
        </li>
        <li>
          Keep Google Analytics (<code>G-SPLL85SBFX</code>) on the static HTML
          pages? Add a cookie banner or “Do Not Sell or Share” link? App Router
          pages do not load that tag.
        </li>
        <li>
          In-product account deletion that actually deletes Supabase{" "}
          <code>sessions</code> rows. Sign-out today only clears{" "}
          <code>mocha_sb_session</code> in the browser.
        </li>
        <li>
          EEA/UK representative, Standard Contractual Clauses, or a Google DPA,
          if Mocha will serve those regions.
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
        Filled from the current UseMocha codebase and from production checks on{" "}
        <a href="https://usemocha.app">usemocha.app</a>. Anything not listed
        here was left as a highlighted placeholder or dropped because the
        product does not do it.
      </p>
      <ul>
        <li>
          Operator: Mocha is an independent project operated by Barney J.
          Smith. Contact:{" "}
          <a href="mailto:help@usemocha.app">help@usemocha.app</a> (the inbox
          used on live Pro and university pages and by the ambassador form).
        </li>
        <li>
          Microphone: <code>getUserMedia</code> in{" "}
          <code>components/interview/geminiLive.ts</code> and{" "}
          <code>components/interview/roomAudio.ts</code>. Live voice sends 16
          kHz PCM to Gemini over WebSocket. Fallback voice uses the browser
          Speech Recognition API (Chrome sends that audio to Google, not to
          Mocha). Typed answers never use the microphone.
        </li>
        <li>
          Production Gemini is live.{" "}
          <code>GET https://usemocha.app/api/voice/live</code> returned{" "}
          <code>configured: true</code>, voice Charon, model{" "}
          <code>gemini-3.8-live</code>. <code>POST /api/grade</code> with
          synthetic turns returned <code>graded: true</code>. Both use the same{" "}
          <code>GEMINI_API_KEY</code> on Vercel.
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
          questions.
        </li>
        <li>
          Google’s Gemini API additional terms: unpaid use may let Google train
          on prompts and outputs; paid use is covered by Google’s paid
          data-protection terms, with abuse-monitoring logs typically retained
          about 55 days. This repo cannot show whether Mocha’s Google Cloud
          project is on a paid plan.
        </li>
        <li>
          Server logs record industry, word count, scores, and request ids — not
          the answer text (<code>lib/server/interview.js</code>). Rate limits
          may store IP counters in Vercel KV (25 per day, TTL 86400 seconds) if
          those env vars are set.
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
          date, role). The Next.js interview room does not. Production{" "}
          <code>https://xfwsnshhlfjzflobuoxd.supabase.co/rest/v1/sessions</code>{" "}
          exists; anonymous SELECT is blocked by RLS. There is no sessions
          DELETE in this repo. Sign-out only clears the local token.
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
          Microphone audio is treated as audio information, not a stored
          voiceprint.
        </li>
      </ul>
    </>
  );
}
