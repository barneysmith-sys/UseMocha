import { DraftBanner, Flag, OpenQuestions, PrivacyRepoNotes } from "./LegalReview";
import { LegalEndNav } from "./LegalDoc";

export function PrivacyBody() {
  return (
    <>
      <p className="ml-kicker">
        Last updated{" "}
        <Flag>[publication date — set when these pages go live]</Flag> · Draft
        for review
      </p>
      <DraftBanner />

      <p>
        Mocha is an independent project operated by Barney J. Smith (“Company,”
        “we,” “us,” or “our”). This privacy notice describes how and why we
        might collect, store, use, and/or share (“process”) your information
        when you use our services (“Services”), such as when you:
      </p>
      <ul>
        <li>
          Visit our website at{" "}
          <a href="https://usemocha.app">https://usemocha.app</a>, or any
          website of ours that links to this privacy notice
        </li>
        <li>Practice an interview on Mocha, by voice or by text</li>
        <li>
          Create an account, join the Pro waitlist, or contact us about
          universities or partnerships
        </li>
      </ul>
      <p>
        Mocha does not currently offer a mobile application or a Facebook
        application. Those Termly options were not used.
      </p>
      <p>
        Questions or concerns? Reading this privacy notice will help you
        understand your privacy rights and choices. If you do not agree with our
        policies and practices, please do not use our Services. If you still
        have any questions or concerns, please contact us at{" "}
        <a href="mailto:help@usemocha.app">help@usemocha.app</a>.
      </p>
      <p>
        This draft was prepared from Termly’s Privacy Policy Generator and
        filled in from Mocha’s current product. It is not legal advice.
      </p>

      <h2>Summary of key points</h2>
      <p>
        This summary provides key points from our privacy notice, but you can
        find out more details about any of these topics by using the table of
        contents below.
      </p>
      <ul>
        <li>
          <strong>What personal information do we process?</strong> Account
          details if you sign in, optional role and company labels you type on
          setup, interview transcripts and scores while a round is in progress,
          and technical data such as IP address on some pages.
        </li>
        <li>
          <strong>Do we process any sensitive personal information?</strong> We
          process microphone audio during a voice interview in order to
          transcribe it. We treat that as audio information, not a stored
          voiceprint. We do not collect health data, government IDs, precise
          GPS, or payment card numbers.
        </li>
        <li>
          <strong>Do you receive any information from third parties?</strong> If
          you sign in with Google, we receive the profile Google provides
          (typically name, email, and avatar). We do not buy marketing lists.
        </li>
        <li>
          <strong>How do you process my information?</strong> To run the
          interview, generate follow-ups and scores through Google Gemini,
          operate accounts, keep the service secure, and understand how the
          product is used.
        </li>
        <li>
          <strong>In what situations and with which types of parties do we
          share personal information?</strong> With the processors that run
          Mocha: Google Gemini, Google Analytics on some pages, Supabase for
          accounts, Vercel for hosting, and Formspree on the legacy signup
          form. Practice is not shared with employers.
        </li>
        <li>
          <strong>How do we keep your information safe?</strong> We use HTTPS,
          restrict API keys to the server, and keep the current interview room
          in browser memory. No method of transmission is 100% secure.
        </li>
        <li>
          <strong>How do I exercise my rights?</strong> Email{" "}
          <a href="mailto:help@usemocha.app">help@usemocha.app</a>. There is no
          DSAR form in the product today.
        </li>
      </ul>

      <h2>Table of contents</h2>
      <ol className="ml-toc">
        <li>
          <a href="#collect">What information do we collect?</a>
        </li>
        <li>
          <a href="#process">How do we process your information?</a>
        </li>
        <li>
          <a href="#bases">What legal bases do we rely on?</a>
        </li>
        <li>
          <a href="#share">When and with whom do we share your personal information?</a>
        </li>
        <li>
          <a href="#third-parties">What is our stance on third-party websites?</a>
        </li>
        <li>
          <a href="#cookies">Do we use cookies and other tracking technologies?</a>
        </li>
        <li>
          <a href="#social">How do we handle your social logins?</a>
        </li>
        <li>
          <a href="#transfer">Is your information transferred internationally?</a>
        </li>
        <li>
          <a href="#retain">How long do we keep your information?</a>
        </li>
        <li>
          <a href="#safe">How do we keep your information safe?</a>
        </li>
        <li>
          <a href="#minors">Do we collect information from minors?</a>
        </li>
        <li>
          <a href="#rights">What are your privacy rights?</a>
        </li>
        <li>
          <a href="#dnt">Controls for Do-Not-Track features</a>
        </li>
        <li>
          <a href="#california">Do California residents have specific privacy rights?</a>
        </li>
        <li>
          <a href="#virginia">Do Virginia residents have specific privacy rights?</a>
        </li>
        <li>
          <a href="#updates">Do we make updates to this notice?</a>
        </li>
        <li>
          <a href="#contact">How can you contact us about this notice?</a>
        </li>
        <li>
          <a href="#review-data">How can you review, update, or delete the data we collect from you?</a>
        </li>
      </ol>

      <PrivacyRepoNotes />

      <h2 id="collect">1. What information do we collect?</h2>
      <h3>Personal information you disclose to us</h3>
      <p className="ml-short">
        <em>In Short:</em> We collect personal information that you provide to
        us.
      </p>
      <p>
        We collect personal information that you voluntarily provide when you
        register on the Services, practice an interview, express an interest in
        Mocha Pro or university partnerships, or otherwise contact us.
      </p>
      <p>
        The personal information we collect depends on how you use Mocha. It may
        include:
      </p>
      <ul>
        <li>Name and email address, if you sign in</li>
        <li>Google account profile (name, email, avatar) if you use Google sign-in</li>
        <li>University or college, if you choose one on the legacy app</li>
        <li>
          Optional role and company labels you type on interview setup (they
          appear on the room header)
        </li>
        <li>
          Interview answers, whether typed or transcribed from speech, plus the
          scores and feedback Mocha generates from them
        </li>
        <li>Pro waitlist interest stored locally as <code>mocha_pro_waitlist</code></li>
      </ul>
      <p>
        <strong>Sensitive information.</strong> During a voice interview we
        process microphone audio long enough to transcribe your answer. We do
        not create or store a voiceprint. We do not otherwise process sensitive
        personal information such as health data, racial or ethnic origin,
        precise GPS, government identification, or payment card numbers.
      </p>
      <p>
        <strong>Payment data.</strong> Mocha does not collect payment instrument
        numbers. Pro is a waitlist. There is no payment processor in the
        product.
      </p>
      <p>
        <strong>Social login data.</strong> If you register with Google, we
        collect the information described in “How do we handle your social
        logins?” below. Mocha does not offer Facebook or X / Twitter login.
      </p>
      <p>
        All personal information that you provide to us must be true, complete,
        and accurate, and you must notify us of any changes to such personal
        information.
      </p>

      <h3>Information automatically collected</h3>
      <p className="ml-short">
        <em>In Short:</em> Some information — such as your Internet Protocol
        (IP) address and/or browser and device characteristics — is collected
        automatically when you visit our Services.
      </p>
      <p>
        We automatically collect certain information when you visit, use, or
        navigate the Services. This may include IP address, browser and device
        characteristics, operating system, referring URLs, and information about
        how and when you use the Services. This information is primarily needed
        to keep the Services running and, on some pages, for analytics.
      </p>
      <p>The information we collect includes:</p>
      <ul>
        <li>
          <strong>Log and usage data.</strong> Our servers may record request
          metadata. Interview grading logs industry, word count, scores, and a
          request id. They are not written to log the full answer text.
        </li>
        <li>
          <strong>Device data.</strong> Browser type, device type, and similar
          technical data, including through Google Analytics on some static
          pages.
        </li>
        <li>
          <strong>Location data.</strong> We do not request GPS. Analytics and
          logs may infer a coarse location from IP address.
        </li>
      </ul>
      <p>
        There is no separate Cookie Notice page. Cookie use is described in
        section 6.
      </p>

      <h3>What Mocha processes versus what Mocha stores</h3>
      <p>
        This distinction matters for interview practice:
      </p>
      <ul>
        <li>
          <strong>Processed, not stored by Mocha (current interview room).</strong>{" "}
          Microphone audio is captured in the browser. In live voice mode it is
          streamed as 16 kHz PCM to Google Gemini over a WebSocket to produce a
          transcript. If live voice is unavailable, the browser’s Speech
          Recognition API transcribes in the browser; in Chrome that audio is
          sent to Google’s speech service, not to Mocha. Typed answers never
          use the microphone. Typed or transcribed answers, follow-up
          questions, scores, and feedback sit in the page’s memory for that
          round. Closing the tab ends that copy on Mocha’s side. Gemini still
          receives live audio or, after the round, the transcript text posted
          to <code>/api/grade</code>.
        </li>
        <li>
          <strong>Stored in your browser.</strong> If you sign in, Mocha keeps
          a session token in <code>localStorage</code> (
          <code>mocha_sb_session</code>). The legacy practice app may also keep
          score history, streak, and a local user profile.
        </li>
        <li>
          <strong>Stored on Mocha’s account database if you use the legacy
          app while signed in.</strong> Question text, score, date, and role
          may be written to the Supabase <code>sessions</code> table. That
          table exists in production. The Next.js interview room does not write
          it. There is no in-product delete for those rows; signing out only
          clears the local session token.
        </li>
      </ul>

      <h3>Information collected from other sources</h3>
      <p className="ml-short">
        <em>In Short:</em> We may receive limited data from your Google account
        if you choose that sign-in. We do not buy records from public databases
        or marketing partners.
      </p>
      <p>
        If you interact with us using Google sign-in, we receive personal
        information such as your name, email address, and profile photo, subject
        to your Google account settings. We do not operate a Facebook
        application.
      </p>

      <h2 id="process">2. How do we process your information?</h2>
      <p className="ml-short">
        <em>In Short:</em> We process your information to provide, improve, and
        administer our Services, communicate with you, for security and fraud
        prevention, and to comply with law.
      </p>
      <p>We process your personal information to:</p>
      <ul>
        <li>
          Facilitate account creation and authentication and otherwise manage
          user accounts
        </li>
        <li>
          Deliver interview practice: capture or transcribe answers, generate
          follow-up questions, and produce scores and feedback
        </li>
        <li>Send spoken interviewer questions through Gemini text-to-speech</li>
        <li>Respond to inquiries and university or Pro waitlist requests</li>
        <li>
          Protect the Services, including rate limiting interview API calls
        </li>
        <li>
          Identify usage trends on pages that load Google Analytics
        </li>
      </ul>
      <p>
        We do not use interview answers to contact employers, to run an offer
        wall, or to sell advertising against your transcript. The product copy
        on sign-in states that practice sessions are private and never shared
        with employers. That is the intent of this draft. It is true only if
        Gemini, analytics, and hosting providers are used as processors and not
        as employers or recruiters — which they are not.
      </p>
      <p>
        Mocha does not currently send marketing email campaigns from this
        codebase. If that starts, we will need an unsubscribe path.
      </p>

      <h2 id="bases">3. What legal bases do we rely on to process your information?</h2>
      <p className="ml-short">
        <em>In Short:</em> We only process your personal information when we
        believe it is necessary and we have a valid legal reason to do so under
        applicable law.
      </p>
      <p>
        If you are located in the EU or UK, this section applies to you. We may
        rely on:
      </p>
      <ul>
        <li>
          <strong>Consent.</strong> For example, microphone permission in the
          browser, Google sign-in, and analytics cookies where consent is
          required. You can withdraw consent by blocking the microphone, signing
          out, or contacting us. There is no cookie-consent banner in the
          product today.
        </li>
        <li>
          <strong>Performance of a contract.</strong> To provide the interview
          you asked for.
        </li>
        <li>
          <strong>Legitimate interests.</strong> To keep the service secure,
          debug failures, and understand whether the product works.
        </li>
        <li>
          <strong>Legal obligations.</strong> Where we must keep or disclose
          information.
        </li>
      </ul>
      <p>
        Mocha is the service you use directly. We are generally the “data
        controller” of the personal information described in this notice. We are
        not running Mocha as a processor for employer customers today;
        university partnership pages are marketing, not a live campus
        deployment.
      </p>
      <p>
        If you are located in Canada, we may process your information with your
        express or implied consent, or as otherwise permitted by Canadian law.
        You can withdraw your consent at any time.
      </p>

      <h2 id="share">4. When and with whom do we share your personal information?</h2>
      <p className="ml-short">
        <em>In Short:</em> We share information with the vendors that operate
        Mocha, and as required by law.
      </p>
      <p>
        We may share your data with third-party vendors who perform services for
        us. The categories we actually use are:
      </p>
      <ul>
        <li>
          <strong>AI / model providers.</strong> Google Gemini, for live audio
          transcription, follow-ups, scoring, and spoken questions. Live voice
          uses <code>gemini-3.8-live</code> (Charon) over a WebSocket. Grading
          uses <code>/api/grade</code> with a text prompt. Both use the same
          server-side <code>GEMINI_API_KEY</code>. Google’s unpaid Gemini API
          terms may allow Google to train on prompts and outputs; paid use is
          covered by Google’s paid data-protection terms, with
          abuse-monitoring logs typically retained about 55 days. Whether
          Mocha’s Google Cloud project is on a paid plan is not visible in this
          repo. <Flag>[confirm paid vs unpaid Gemini]</Flag>
        </li>
        <li>
          <strong>Cloud computing and website hosting.</strong> Vercel hosts the
          site and serverless APIs.
        </li>
        <li>
          <strong>User account registration and authentication.</strong>{" "}
          Supabase.
        </li>
        <li>
          <strong>Data analytics services.</strong> Google Analytics on some
          static HTML pages.
        </li>
        <li>
          <strong>Communication tools.</strong> Formspree on the legacy signup
          form; email if you write to us.
        </li>
      </ul>
      <p>
        Termly options that do not apply were dropped: ad networks, affiliate
        marketing, payment processors, retargeting platforms, Google Maps, offer
        walls, and public user-to-user feeds.
      </p>
      <p>We may also share information:</p>
      <ul>
        <li>
          <strong>Business transfers.</strong> In connection with a merger,
          sale, financing, or acquisition.
        </li>
        <li>
          <strong>Legal.</strong> If required by law, regulation, or legal
          process.
        </li>
      </ul>
      <p>
        We do not post your interview answers in a public area of the Services.
        Other users cannot view your transcript.
      </p>

      <h2 id="third-parties">5. What is our stance on third-party websites?</h2>
      <p className="ml-short">
        <em>In Short:</em> We are not responsible for the safety of information
        you share with third parties we link to.
      </p>
      <p>
        The Services may link to third-party websites, including Google, Gemini
        documentation, Barney J. Smith’s site, and university or partner pages.
        Those parties have their own privacy notices. Data you give them is not
        covered by this notice.
      </p>

      <h2 id="cookies">6. Do we use cookies and other tracking technologies?</h2>
      <p className="ml-short">
        <em>In Short:</em> Some pages use Google Analytics. The interview room
        itself does not load that tag.
      </p>
      <p>
        Google Analytics (<code>G-SPLL85SBFX</code>) is loaded on{" "}
        <code>/signin.html</code>, <code>/dashboard.html</code>,{" "}
        <code>/pro.html</code>, <code>/universities.html</code>, and{" "}
        <code>/app.html</code>. It uses cookies and similar technologies to
        record page views and events such as sign-in starts and waitlist joins.
      </p>
      <p>
        The Next.js pages for the homepage, interview, Privacy Policy, and Terms
        of Use do not include that Analytics snippet in <code>app/layout.tsx</code>.
      </p>
      <p>
        Authentication cookies / local storage are set by Supabase when you sign
        in. They are needed for the account to stay signed in.
      </p>
      <p>
        There is no cookie preference center and no Cookie Notice page.{" "}
        <Flag>[keep Analytics / add a banner?]</Flag>
      </p>
      <p>
        You can refuse cookies in your browser. Blocking them may sign you out
        or reduce analytics, but it will not stop a text interview.
      </p>

      <h2 id="social">7. How do we handle your social logins?</h2>
      <p className="ml-short">
        <em>In Short:</em> If you sign in with Google, we receive certain
        profile information about you.
      </p>
      <p>
        Mocha offers Google sign-in through Supabase, and email magic links. We
        do not offer Facebook or X / Twitter login. When you use Google, we
        typically receive your name, email address, and profile photo. We use
        that information to create and keep your account. Google’s own privacy
        notice governs Google’s use of your data.
      </p>

      <h2 id="transfer">8. Is your information transferred internationally?</h2>
      <p className="ml-short">
        <em>In Short:</em> We may transfer, store, and process your information
        in the United States and in other countries where our processors
        operate.
      </p>
      <p>
        Mocha is hosted on Vercel. Authentication uses Supabase. Interview
        audio and transcripts are sent to Google Gemini. Those providers
        commonly process data in the United States.
      </p>
      <p>
        If you are in the EEA or UK, those countries may not have the same data
        protection laws as your own. This draft does not claim Standard
        Contractual Clauses, Binding Corporate Rules, or Privacy Shield. Those
        Termly options need documents we do not have. Gemini’s own terms also
        require that EEA, UK, and Switzerland users be 18+ and on Google’s Paid
        Services. <Flag>[SCCs / DPA if serving EEA/UK]</Flag>
      </p>

      <h2 id="retain">9. How long do we keep your information?</h2>
      <p className="ml-short">
        <em>In Short:</em> We keep your information only as long as necessary
        for the purposes in this notice, unless a longer period is required by
        law.
      </p>
      <ul>
        <li>
          Current interview room: transcripts, audio buffers, scores, and
          feedback are held in the browser for the session and are not saved to
          Mocha’s servers.
        </li>
        <li>
          Account: until you ask us to delete it, or you sign out and clear
          site data. Signing out does not by itself delete server-side account
          records.
        </li>
        <li>
          Legacy score history: in <code>localStorage</code> until you clear it;
          in the production Supabase <code>sessions</code> table until someone
          deletes the row. This repo has no sessions DELETE path.
        </li>
        <li>
          Gemini: Google retains prompts, audio, and outputs under Google’s
          Gemini API terms. Unpaid use may allow training; paid use typically
          retains abuse-monitoring logs for about 55 days. Mocha does not
          configure a shorter Google retention in this repo.{" "}
          <Flag>[confirm paid vs unpaid Gemini]</Flag>
        </li>
        <li>
          Rate-limit counters: up to 24 hours (TTL 86400 seconds, 25 requests
          per IP per day) if Vercel KV is enabled in production.{" "}
          <Flag>[confirm KV env vars]</Flag>
        </li>
        <li>
          In-memory TTS cache of interviewer questions: per server instance,
          not your speech.
        </li>
      </ul>
      <p>
        When we have no ongoing need to process your personal information, we
        will delete or anonymize it, or isolate it from further processing until
        deletion is possible (for example, backups).
      </p>

      <h2 id="safe">10. How do we keep your information safe?</h2>
      <p className="ml-short">
        <em>In Short:</em> We aim to protect your personal information through
        organizational and technical security measures.
      </p>
      <p>
        The site is served over HTTPS. API keys for Gemini stay on the server.
        Live voice uses a short-lived Gemini auth token. Interview routes are
        rate limited. That is not a guarantee against unauthorized access.
        Transmission of personal information to and from the Services is at your
        own risk. You should only access the Services within a secure
        environment.
      </p>

      <h2 id="minors">11. Do we collect information from minors?</h2>
      <p className="ml-short">
        <em>In Short:</em> We do not knowingly collect data from or market to
        children under 18 years of age.
      </p>
      <p>
        The Services are for users who are at least 18. There is no age gate in
        the product today, but by using the Services you represent that you are
        at least 18. If we learn that we collected personal information from
        anyone under 18, we will deactivate the account and delete the data we
        can. If you become aware of such data, contact us at{" "}
        <a href="mailto:help@usemocha.app">help@usemocha.app</a>.
      </p>

      <h2 id="rights">12. What are your privacy rights?</h2>
      <p className="ml-short">
        <em>In Short:</em> In some regions, such as the EEA, UK, and Canada,
        you have rights that allow you greater access to and control over your
        personal information.
      </p>
      <p>
        Those rights may include access, correction, erasure, restriction,
        portability, and the right to object. You can make a request by
        emailing <a href="mailto:help@usemocha.app">help@usemocha.app</a>.
      </p>
      <p>
        If you are in the EEA or UK and believe we are unlawfully processing
        your personal information, you may complain to your local supervisory
        authority:{" "}
        <a href="https://edpb.europa.eu/about-edpb/about-edpb/members_en">
          https://edpb.europa.eu/about-edpb/about-edpb/members_en
        </a>
        . Switzerland:{" "}
        <a href="https://www.edoeb.admin.ch/edoeb/en/home.html">
          https://www.edoeb.admin.ch/edoeb/en/home.html
        </a>
        .
      </p>
      <p>
        <strong>Account information.</strong> You can sign out from the
        dashboard. There is no in-product account-settings page to edit or
        delete everything Mocha holds. Email us to review or delete account
        data. Signing out removes the local session token; it does not by
        itself delete Supabase history.
      </p>
      <p>
        <strong>Marketing.</strong> Mocha does not currently send SMS or a
        newsletter from this codebase. If you received a waitlist or university
        email, reply to that message or write to{" "}
        <a href="mailto:help@usemocha.app">help@usemocha.app</a>.
      </p>

      <h2 id="dnt">13. Controls for Do-Not-Track features</h2>
      <p>
        Most web browsers include a Do-Not-Track (“DNT”) setting. No uniform
        standard for honoring DNT has been finalized. We do not currently
        respond to DNT signals. If a standard is adopted that we must follow, we
        will update this notice.
      </p>

      <h2 id="california">14. Do California residents have specific privacy rights?</h2>
      <p className="ml-short">
        <em>In Short:</em> Yes, if you are a resident of California, you are
        granted specific rights regarding access to your personal information.
      </p>
      <p>
        California’s Shine the Light law permits California residents to request
        yearly information about personal information disclosed to third parties
        for direct marketing. Mocha does not sell personal information for
        direct marketing. To make a request, email{" "}
        <a href="mailto:help@usemocha.app">help@usemocha.app</a>.
      </p>

      <h3>CCPA / CPRA categories collected in the past twelve months</h3>
      <div className="ml-tablewrap">
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Examples</th>
              <th>Collected</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A. Identifiers</td>
              <td>Name, email, account id, IP address</td>
              <td>Yes</td>
            </tr>
            <tr>
              <td>B. Customer records</td>
              <td>Name, contact, education (college, if provided)</td>
              <td>Yes, if you sign in or use the legacy app</td>
            </tr>
            <tr>
              <td>C. Protected classification</td>
              <td>Gender or date of birth</td>
              <td>No, unless Google includes it in a profile we did not request</td>
            </tr>
            <tr>
              <td>D. Commercial information</td>
              <td>Purchase history, payment</td>
              <td>No</td>
            </tr>
            <tr>
              <td>E. Biometric information</td>
              <td>Voiceprints</td>
              <td>
                No. We do not create or store voiceprints. Live microphone
                audio is category H below.
              </td>
            </tr>
            <tr>
              <td>F. Internet activity</td>
              <td>Page views, events on Analytics pages</td>
              <td>Yes, on the static HTML pages listed above</td>
            </tr>
            <tr>
              <td>G. Geolocation</td>
              <td>Precise GPS</td>
              <td>No. IP may imply a coarse region</td>
            </tr>
            <tr>
              <td>H. Audio and similar</td>
              <td>Microphone audio during a voice interview</td>
              <td>
                Processed in the moment; not stored by Mocha. Sent to Gemini for
                transcription
              </td>
            </tr>
            <tr>
              <td>I. Professional information</td>
              <td>Optional role and company on setup</td>
              <td>Yes, if you type them</td>
            </tr>
            <tr>
              <td>J. Education information</td>
              <td>College, if selected in the legacy app</td>
              <td>Yes, if you provide it</td>
            </tr>
            <tr>
              <td>K. Inferences</td>
              <td>Interview scores and feedback</td>
              <td>Yes, for the round; stored only as described above</td>
            </tr>
            <tr>
              <td>L. Sensitive personal information</td>
              <td>Account login; contents of interview answers</td>
              <td>
                Account login yes. Interview answers may include whatever you
                choose to say
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Retention for each category: see section 9. Per-category periods are
        not separately configured.
      </p>
      <p>
        We do not sell personal information for money. Google Analytics on some
        pages may be “sharing” under California law. There is no “Do Not Sell or
        Share” link and no cookie preference center.{" "}
        <Flag>[keep Analytics / add a Do Not Sell link?]</Flag>
      </p>
      <p>
        To exercise California rights, email{" "}
        <a href="mailto:help@usemocha.app">help@usemocha.app</a>. We will need
        to verify your identity. We will not discriminate against you for
        exercising these rights. Mocha does not offer a financial incentive for
        the sale of personal information. There is no published metrics URL for
        CCPA requests.
      </p>

      <h2 id="virginia">15. Do Virginia residents have specific privacy rights?</h2>
      <p className="ml-short">
        <em>In Short:</em> Yes, if you are a resident of Virginia, you may have
        rights under the Virginia CDPA.
      </p>
      <p>
        Those rights include confirmation, access, correction, deletion, a copy
        of personal data you provided, and the right to opt out of targeted
        advertising, sale, or certain profiling. Mocha does not sell personal
        data for money. Analytics on some pages may be targeted advertising
        under some laws. <Flag>[keep Analytics / add an opt-out?]</Flag>
      </p>
      <p>
        Email <a href="mailto:help@usemocha.app">help@usemocha.app</a> to
        exercise these rights. We may need to verify you. If we decline, you
        may appeal by emailing the same address.
      </p>

      <h2 id="updates">16. Do we make updates to this notice?</h2>
      <p className="ml-short">
        <em>In Short:</em> Yes, we will update this notice as necessary to stay
        compliant with relevant laws.
      </p>
      <p>
        The updated version will be indicated by an updated “Last updated” date
        and is effective when posted. If we make material changes, we may post a
        notice or email you if we have your address.
      </p>

      <h2 id="contact">17. How can you contact us about this notice?</h2>
      <p>
        Email <a href="mailto:help@usemocha.app">help@usemocha.app</a>. Mocha is
        an independent project operated by Barney J. Smith. There is no Data
        Protection Officer named in the repo. Postal address, phone, EEA
        representative, and UK representative are not in the product.{" "}
        <Flag>[mailing address]</Flag>
      </p>
      <p>
        Barney J. Smith
        <br />
        Attn: Privacy — Mocha
        <br />
        <Flag>[Street address]</Flag>
        <br />
        <Flag>[City, State ZIP]</Flag>
        <br />
        <Flag>[Country]</Flag>
      </p>
      <p>
        You can also reach the founder, Barney J. Smith, via{" "}
        <a href="https://barneyjsmith.com" rel="noopener noreferrer" target="_blank">
          barneyjsmith.com
        </a>
        .
      </p>

      <h2 id="review-data">18. How can you review, update, or delete the data we collect from you?</h2>
      <p>
        Email <a href="mailto:help@usemocha.app">help@usemocha.app</a>. There is
        no DSAR form. Signing out clears the local session token; it does not
        delete legacy Supabase <code>sessions</code> rows.
      </p>
      <p>
        You can also sign out, clear this site’s data in your browser, and
        revoke Mocha’s access in your Google account settings. That does not
        delete copies Google Gemini already processed for a live round.
      </p>

      <OpenQuestions />
      <LegalEndNav current="privacy" />
    </>
  );
}
