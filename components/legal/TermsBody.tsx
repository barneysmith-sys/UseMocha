import { DraftBanner, Flag, OpenQuestions } from "./LegalReview";
import { LegalEndNav } from "./LegalDoc";

export function TermsBody() {
  return (
    <>
      <p className="ml-kicker">
        Last updated <Flag>[Date]</Flag> · Draft for review
      </p>
      <DraftBanner />

      <h2>Agreement to terms</h2>
      <p>
        These Terms of Use constitute a legally binding agreement made between
        you, whether personally or on behalf of an entity (“you”) and{" "}
        <Flag>[Legal entity name]</Flag> (“we,” “us,” or “our”), concerning
        your access to and use of{" "}
        <a href="https://usemocha.app">https://usemocha.app</a> as well as any
        other media form, media channel, or website related, linked, or
        otherwise connected thereto (collectively, the “Site”).
      </p>
      <p>
        You agree that by accessing the Site, you have read, understood, and
        agree to be bound by all of these Terms of Use. If you do not agree
        with all of these Terms of Use, then you are expressly prohibited from
        using the Site and you must discontinue use immediately.
      </p>
      <p>
        Supplemental terms or documents that may be posted on the Site from time
        to time are hereby expressly incorporated herein by reference. We
        reserve the right, in our sole discretion, to make changes or
        modifications to these Terms of Use at any time and for any reason.
      </p>
      <p>
        We will alert you about any changes by updating the “Last updated” date
        of these Terms of Use, and you waive any right to receive specific
        notice of each such change. It is your responsibility to periodically
        review these Terms of Use. You will be deemed to have accepted any
        revised Terms of Use by your continued use of the Site after they are
        posted.
      </p>
      <p>
        The information provided on the Site is not intended for distribution to
        or use by any person or entity in any jurisdiction or country where such
        distribution or use would be contrary to law or regulation or which
        would subject us to any registration requirement within such
        jurisdiction or country. Those who access the Site from other locations
        do so on their own initiative and are responsible for compliance with
        local laws.
      </p>
      <p>
        This draft was prepared from Termly’s Terms and Conditions Generator
        and adapted to what Mocha actually offers. Unused Termly options
        (mobile app stores, in-site reviews, advertisers, offer walls, and
        payments) were not included.
      </p>

      <h2>Eligibility</h2>
      <p>
        The Site is intended for users who are at least 18 years old. Persons
        under the age of 18 are not permitted to register for the Site.{" "}
        <Flag>[Termly also offered a 13+ option with parental consent. Choose.]</Flag>
      </p>
      <p>
        There is no age check in the product today. University students using
        Mocha may be under 18. This clause needs a decision before publication.
      </p>

      <h2>The service</h2>
      <p>
        Mocha is an interview-practice product. You choose a track, duration,
        and whether to answer by voice or text. Mocha asks questions, may ask
        follow-ups, and produces scores and feedback. Voice interviews use the
        microphone. Live voice and grading use the Google Gemini API. Spoken
        interviewer questions use Gemini text-to-speech.
      </p>
      <p>
        Practice is not an interview with an employer. Scores are a coaching
        signal, not a hiring decision. Mocha does not submit your answers to
        employers.
      </p>
      <p>
        An account is optional for the current interview room. Sign-in exists
        so you can keep a session and, on the legacy app, a score history.
        Mocha Pro is a waitlist. There is no paid checkout, no subscription
        charge, and no in-app purchase in the codebase.
      </p>
      <p>
        The Site may be unavailable, slow, or wrong. Gemini calls can fail,
        time out, or fall back to a simpler score. We have no obligation to
        keep any particular model, track, or feature.
      </p>

      <h2>Intellectual property rights</h2>
      <p>
        Unless otherwise indicated, the Site is our proprietary property and all
        source code, databases, functionality, software, website designs, audio,
        video, text, photographs, and graphics on the Site (collectively, the
        “Content”) and the trademarks, service marks, and logos contained
        therein (the “Marks”) are owned or controlled by us or licensed to us,
        and are protected by copyright and trademark laws and other intellectual
        property rights of the United States and other jurisdictions.
      </p>
      <p>
        The Content and the Marks are provided on the Site “AS IS” for your
        information and personal use only. Except as expressly provided in these
        Terms of Use, no part of the Site and no Content or Marks may be copied,
        reproduced, aggregated, republished, uploaded, posted, publicly
        displayed, encoded, translated, transmitted, distributed, sold,
        licensed, or otherwise exploited for any commercial purpose whatsoever,
        without our express prior written permission.
      </p>
      <p>
        Provided that you are eligible to use the Site, you are granted a
        limited license to access and use the Site and to download or print a
        copy of any portion of the Content to which you have properly gained
        access solely for your personal, non-commercial use. We reserve all
        rights not expressly granted to you.
      </p>

      <h2>User representations</h2>
      <p>By using the Site, you represent and warrant that:</p>
      <ul>
        <li>
          All registration information you submit will be true, accurate,
          current, and complete, and you will maintain it
        </li>
        <li>
          You have the legal capacity and you agree to comply with these Terms
          of Use
        </li>
        <li>
          You are not under the age of 13
        </li>
        <li>
          You are not a minor in the jurisdiction in which you reside, or if a
          minor, you have received parental permission to use the Site{" "}
          <Flag>[align with eligibility]</Flag>
        </li>
        <li>
          You will not access the Site through automated or non-human means,
          whether through a bot, script, or otherwise, except for ordinary
          search-engine indexing
        </li>
        <li>You will not use the Site for any illegal or unauthorized purpose</li>
        <li>Your use of the Site will not violate any applicable law or regulation</li>
      </ul>
      <p>
        If you provide any information that is untrue, inaccurate, not current,
        or incomplete, we have the right to suspend or terminate your account
        and refuse any and all current or future use of the Site.
      </p>

      <h2>User registration</h2>
      <p>
        You may be required to register with the Site. You agree to keep your
        password or sign-in link confidential and will be responsible for all
        use of your account. Mocha currently signs people in with Google or an
        email magic link, not a username you pick. If we later add usernames, we
        may remove or change a username we find inappropriate.
      </p>

      <h2>Prohibited activities</h2>
      <p>
        You may not access or use the Site for any purpose other than that for
        which we make the Site available. The Site may not be used in connection
        with any commercial endeavors except those that are specifically
        endorsed or approved by us.
      </p>
      <p>As a user of the Site, you agree not to:</p>
      <ul>
        <li>
          Systematically retrieve data or other content from the Site to create
          a collection, compilation, database, or directory without written
          permission from us
        </li>
        <li>
          Collect usernames or email addresses of users for unsolicited email,
          or create accounts by automated means or under false pretenses
        </li>
        <li>
          Circumvent, disable, or otherwise interfere with security-related
          features of the Site
        </li>
        <li>
          Trick, defraud, or mislead us or other users, especially in any
          attempt to learn account credentials
        </li>
        <li>
          Make improper use of our support services or submit false reports of
          abuse
        </li>
        <li>
          Engage in any automated use of the system, including data mining,
          robots, or similar tools, except ordinary browser use
        </li>
        <li>
          Interfere with, disrupt, or create an undue burden on the Site or the
          networks connected to the Site
        </li>
        <li>Attempt to impersonate another user or person</li>
        <li>Sell or otherwise transfer your profile</li>
        <li>
          Use any information obtained from the Site in order to harass, abuse,
          or harm another person
        </li>
        <li>
          Use the Site as part of any effort to compete with us or for a
          revenue-generating endeavor
        </li>
        <li>
          Decipher, decompile, disassemble, or reverse engineer any of the
          software comprising the Site
        </li>
        <li>
          Attempt to bypass any measures designed to prevent or restrict access
          to the Site
        </li>
        <li>
          Upload or transmit viruses, Trojan horses, or other material that
          interferes with anyone’s use of the Site
        </li>
        <li>
          Use the Site in a manner inconsistent with any applicable laws or
          regulations
        </li>
      </ul>

      <h2>Interview answers and other practice content</h2>
      <p>
        When you practice, you create answers, transcripts, and related
        material (“Practice Content”). Practice Content is not a public post.
        Other users cannot browse your answers. Sign-in copy on the Site says
        practice sessions are private and never shared with employers.
      </p>
      <p>
        You retain ownership of your Practice Content. You grant us a limited
        license to host, process, transmit, and display that Practice Content
        solely to operate the round you requested: transcription, follow-up
        questions, scoring, and feedback. We do not claim an unrestricted right
        to sell, republish, or advertise with your answers.
      </p>
      <p>
        That processing includes sending audio or text to Google Gemini. Google
        processes that material under its terms. We do not control Google’s
        systems.
      </p>
      <p>
        You are responsible for Practice Content. Do not include other people’s
        confidential information, content you do not have the right to share, or
        anything illegal. We may refuse or delete Practice Content that
        violates these Terms of Use.
      </p>
      <p>
        The Termly template’s broad “user generated contributions” license
        (perpetual, worldwide, for any commercial purpose, including selling
        your image and voice) was not used. It would conflict with private
        practice.
      </p>

      <h2>Submissions</h2>
      <p>
        You acknowledge and agree that any questions, comments, suggestions,
        ideas, feedback, or other information regarding the Site (“Submissions”)
        provided by you to us are non-confidential and shall become our sole
        property. We shall own exclusive rights, including all intellectual
        property rights, and shall be entitled to the unrestricted use and
        dissemination of these Submissions for any lawful purpose, commercial or
        otherwise, without acknowledgment or compensation to you.
      </p>
      <p>
        You hereby waive all moral rights to any such Submissions, and you
        warrant that any such Submissions are original with you or that you have
        the right to submit such Submissions. You agree there shall be no
        recourse against us for any alleged or actual infringement or
        misappropriation of any proprietary right in your Submissions.
      </p>

      <h2>Third-party websites and services</h2>
      <p>
        The Site uses third-party services, including Google Gemini, Google
        sign-in, Google Analytics on some pages, Supabase, Vercel, and Formspree
        on the legacy signup form. The Site may also link to other websites.
      </p>
      <p>
        Those third parties are not investigated, monitored, or checked for
        accuracy, appropriateness, or completeness by us. We are not responsible
        for third-party websites or services you access from the Site. If you
        leave the Site, these Terms of Use no longer govern the third-party
        service. Review their terms and privacy notices.
      </p>

      <h2>Site management</h2>
      <p>We reserve the right, but not the obligation, to:</p>
      <ul>
        <li>Monitor the Site for violations of these Terms of Use</li>
        <li>
          Take appropriate legal action against anyone who, in our sole
          discretion, violates the law or these Terms of Use, including
          reporting such user to law enforcement
        </li>
        <li>
          Refuse, restrict, or disable any of your Practice Content to the
          extent technologically feasible
        </li>
        <li>
          Remove from the Site files or content that are excessive in size or
          burdensome to our systems
        </li>
        <li>
          Otherwise manage the Site in a manner designed to protect our rights
          and property and to facilitate the proper functioning of the Site
        </li>
      </ul>

      <h2>Privacy policy</h2>
      <p>
        We care about data privacy and security. Please review our{" "}
        <a href="/privacy">Privacy Policy</a>. By using the Site, you agree to
        be bound by our Privacy Policy, which is incorporated into these Terms
        of Use.
      </p>
      <p>
        The Site is hosted in the United States. If you access the Site from
        the European Union, Asia, or any other region with laws governing
        personal data that differ from those in the United States, then through
        your continued use of the Site you are transferring your data to the
        United States, and you consent to have your data transferred to and
        processed in the United States. <Flag>[confirm hosting regions]</Flag>
      </p>
      <p>
        We do not knowingly accept, request, or solicit information from
        children or knowingly market to children. If we receive actual knowledge
        that anyone under the age of 13 has provided personal information to us
        without verifiable parental consent, we will delete that information as
        quickly as is reasonably practical. <Flag>[align with 18 vs 13]</Flag>
      </p>

      <h2>Copyright complaints</h2>
      <p>
        If you believe that any material available on or through the Site
        infringes upon any copyright you own or control, please notify us at{" "}
        <a href="mailto:help@usemocha.app">help@usemocha.app</a>{" "}
        <Flag>[Designated Copyright Agent]</Flag>. Include:
      </p>
      <ul>
        <li>Your physical or electronic signature</li>
        <li>Identification of the copyrighted work claimed to have been infringed</li>
        <li>
          Identification of the material that is claimed to be infringing and
          information reasonably sufficient to permit us to locate it
        </li>
        <li>Your contact information</li>
        <li>
          A statement that you have a good-faith belief that use of the material
          is not authorized by the copyright owner, its agent, or the law
        </li>
        <li>
          A statement that the information in the notification is accurate, and
          under penalty of perjury, that you are authorized to act on behalf of
          the owner
        </li>
      </ul>
      <p>
        Mocha does not currently host a public comment board, so most copyright
        complaints would concern our own pages or linked third-party material.
      </p>

      <h2>Term and termination</h2>
      <p>
        These Terms of Use shall remain in full force and effect while you use
        the Site. WITHOUT LIMITING ANY OTHER PROVISION OF THESE TERMS OF USE, WE
        RESERVE THE RIGHT TO, IN OUR SOLE DISCRETION AND WITHOUT NOTICE OR
        LIABILITY, DENY ACCESS TO AND USE OF THE SITE (INCLUDING BLOCKING
        CERTAIN IP ADDRESSES), TO ANY PERSON FOR ANY REASON OR FOR NO REASON,
        INCLUDING WITHOUT LIMITATION FOR BREACH OF ANY REPRESENTATION, WARRANTY,
        OR COVENANT CONTAINED IN THESE TERMS OF USE OR OF ANY APPLICABLE LAW OR
        REGULATION. WE MAY TERMINATE YOUR USE OR PARTICIPATION IN THE SITE OR
        DELETE YOUR ACCOUNT AND ANY CONTENT OR INFORMATION THAT YOU POSTED AT
        ANY TIME, WITHOUT WARNING, IN OUR SOLE DISCRETION.
      </p>
      <p>
        If we terminate or suspend your account for any reason, you are
        prohibited from registering and creating a new account under your name,
        a fake or borrowed name, or the name of any third party, even if you
        may be acting on behalf of the third party. In addition to terminating
        or suspending your account, we reserve the right to take appropriate
        legal action, including without limitation pursuing civil, criminal, and
        injunctive redress.
      </p>

      <h2>Modifications and interruptions</h2>
      <p>
        We reserve the right to change, modify, or remove the contents of the
        Site at any time or for any reason at our sole discretion without
        notice. We have no obligation to update any information on our Site. We
        also reserve the right to modify or discontinue all or part of the Site
        without notice at any time.
      </p>
      <p>
        We will not be liable to you or any third party for any modification,
        price change, suspension, or discontinuance of the Site. We cannot
        guarantee the Site will be available at all times. You agree that we
        have no liability whatsoever for any loss, damage, or inconvenience
        caused by your inability to access or use the Site during any downtime
        or discontinuance of the Site.
      </p>
      <p>
        Nothing in these Terms of Use will be construed to obligate us to
        maintain and support the Site or to supply any corrections, updates, or
        releases in connection therewith.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms of Use and your use of the Site are governed by and
        construed in accordance with the laws of the State of{" "}
        <Flag>[name of state]</Flag> applicable to agreements made and to be
        entirely performed within the State of <Flag>[name of state]</Flag>,
        without regard to its conflict of law principles.
      </p>

      <h2>Dispute resolution</h2>
      <p>
        <Flag>
          [Termly offered three options: courts only; informal negotiation then
          AAA arbitration; or arbitration only. Draft below is option 2, for
          review.]
        </Flag>
      </p>
      <h3>Informal negotiations</h3>
      <p>
        To expedite resolution and control the cost of any dispute, controversy,
        or claim related to these Terms of Use (each a “Dispute”) brought by
        either you or us (individually a “Party” and collectively the
        “Parties”), the Parties agree to first attempt to negotiate any Dispute
        (except those Disputes expressly provided below) informally for at least{" "}
        <Flag>[30]</Flag> days before initiating arbitration. Such informal
        negotiations commence upon written notice from one Party to the other
        Party.
      </p>
      <h3>Binding arbitration</h3>
      <p>
        If the Parties are unable to resolve a Dispute through informal
        negotiations, the Dispute (except those Disputes expressly excluded
        below) will be finally and exclusively resolved by binding arbitration.
        YOU UNDERSTAND THAT WITHOUT THIS PROVISION, YOU WOULD HAVE THE RIGHT TO
        SUE IN COURT AND HAVE A JURY TRIAL.
      </p>
      <p>
        The arbitration shall be commenced and conducted under the Commercial
        Arbitration Rules of the American Arbitration Association (“AAA”) and,
        where appropriate, the AAA’s Supplementary Procedures for Consumer
        Related Disputes, both of which are available at{" "}
        <a href="https://www.adr.org">www.adr.org</a>.
      </p>
      <p>
        Except where otherwise required by the applicable AAA rules or
        applicable law, the arbitration will take place in{" "}
        <Flag>[name of county]</Flag> County, <Flag>[name of state]</Flag>.
      </p>
      <p>
        In no event shall any Dispute brought by either Party related in any way
        to the Site be commenced more than <Flag>[one]</Flag> year after the
        cause of action arose.
      </p>
      <h3>Restrictions</h3>
      <p>
        The Parties agree that any arbitration shall be limited to the Dispute
        between the Parties individually. To the full extent permitted by law,
        (a) no arbitration shall be joined with any other proceeding; (b) there
        is no right or authority for any Dispute to be arbitrated on a
        class-action basis or to utilize class action procedures; and (c) there
        is no right or authority for any Dispute to be brought in a purported
        representative capacity on behalf of the general public or any other
        persons. <Flag>[class waiver]</Flag>
      </p>
      <h3>Exceptions</h3>
      <p>
        The Parties agree that the following Disputes are not subject to the
        above provisions concerning informal negotiations and binding
        arbitration: (a) any Disputes seeking to enforce or protect, or
        concerning the validity of, any of the intellectual property rights of a
        Party; (b) any Dispute related to, or arising from, allegations of
        theft, piracy, invasion of privacy, or unauthorized use; and (c) any
        claim for injunctive relief.
      </p>

      <h2>Corrections</h2>
      <p>
        There may be information on the Site that contains typographical errors,
        inaccuracies, or omissions, including descriptions, pricing,
        availability, and various other information. We reserve the right to
        correct any errors, inaccuracies, or omissions and to change or update
        the information on the Site at any time, without prior notice.
      </p>

      <h2>Disclaimer</h2>
      <p>
        THE SITE IS PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS. YOU AGREE THAT
        YOUR USE OF THE SITE AND OUR SERVICES WILL BE AT YOUR SOLE RISK. TO THE
        FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR
        IMPLIED, IN CONNECTION WITH THE SITE AND YOUR USE THEREOF, INCLUDING,
        WITHOUT LIMITATION, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS
        FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE MAKE NO WARRANTIES OR
        REPRESENTATIONS ABOUT THE ACCURACY OR COMPLETENESS OF THE SITE’S CONTENT
        OR THE CONTENT OF ANY WEBSITES LINKED TO THE SITE AND WE WILL ASSUME NO
        LIABILITY OR RESPONSIBILITY FOR ANY (1) ERRORS, MISTAKES, OR
        INACCURACIES OF CONTENT AND MATERIALS, (2) PERSONAL INJURY OR PROPERTY
        DAMAGE, OF ANY NATURE WHATSOEVER, RESULTING FROM YOUR ACCESS TO AND USE
        OF THE SITE, (3) ANY UNAUTHORIZED ACCESS TO OR USE OF OUR SECURE
        SERVERS AND/OR ANY AND ALL PERSONAL INFORMATION STORED THEREIN, (4) ANY
        INTERRUPTION OR CESSATION OF TRANSMISSION TO OR FROM THE SITE, (5) ANY
        BUGS, VIRUSES, TROJAN HORSES, OR THE LIKE WHICH MAY BE TRANSMITTED TO
        OR THROUGH THE SITE BY ANY THIRD PARTY, AND/OR (6) ANY ERRORS OR
        OMISSIONS IN ANY CONTENT AND MATERIALS OR FOR ANY LOSS OR DAMAGE OF ANY
        KIND INCURRED AS A RESULT OF THE USE OF ANY CONTENT POSTED, TRANSMITTED,
        OR OTHERWISE MADE AVAILABLE VIA THE SITE.
      </p>
      <p>
        Interview scores, follow-ups, and rewritten answers are practice tools.
        They are not legal, career, or hiring advice, and they are not a
        prediction that you will receive an offer.
      </p>

      <h2>Limitations of liability</h2>
      <p>
        IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO
        YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL,
        EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST
        PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM YOUR
        USE OF THE SITE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH
        DAMAGES.
      </p>
      <p>
        NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, OUR LIABILITY
        TO YOU FOR ANY CAUSE WHATSOEVER AND REGARDLESS OF THE FORM OF THE
        ACTION, WILL AT ALL TIMES BE LIMITED TO THE GREATER OF (A) THE AMOUNT
        PAID, IF ANY, BY YOU TO US DURING THE <Flag>[twelve]</Flag> MONTH
        PERIOD PRIOR TO ANY CAUSE OF ACTION ARISING OR (B){" "}
        <Flag>[$100]</Flag>. CERTAIN STATE LAWS DO NOT ALLOW LIMITATIONS ON
        IMPLIED WARRANTIES OR THE EXCLUSION OR LIMITATION OF CERTAIN DAMAGES. IF
        THESE LAWS APPLY TO YOU, SOME OR ALL OF THE ABOVE DISCLAIMERS OR
        LIMITATIONS MAY NOT APPLY TO YOU, AND YOU MAY HAVE ADDITIONAL RIGHTS.
      </p>

      <h2>Indemnification</h2>
      <p>
        You agree to defend, indemnify, and hold us harmless, including our
        subsidiaries, affiliates, and all of our respective officers, agents,
        partners, and employees, from and against any loss, damage, liability,
        claim, or demand, including reasonable attorneys’ fees and expenses,
        made by any third party due to or arising out of: (1) your Practice
        Content; (2) use of the Site; (3) breach of these Terms of Use; (4) any
        breach of your representations and warranties set forth in these Terms
        of Use; (5) your violation of the rights of a third party, including but
        not limited to intellectual property rights; or (6) any overt harmful
        act toward any other user of the Site with whom you connected via the
        Site.
      </p>
      <p>
        Notwithstanding the foregoing, we reserve the right, at your expense, to
        assume the exclusive defense and control of any matter for which you are
        required to indemnify us, and you agree to cooperate, at your expense,
        with our defense of such claims. We will use reasonable efforts to
        notify you of any such claim, action, or proceeding which is subject to
        this indemnification upon becoming aware of it.
      </p>

      <h2>User data</h2>
      <p>
        We will maintain certain data that you transmit to the Site for the
        purpose of managing the Site, as well as data relating to your use of
        the Site. Although we perform routine backups of data where we store
        it, you are solely responsible for all data that you transmit or that
        relates to any activity you have undertaken using the Site.
      </p>
      <p>
        You agree that we shall have no liability to you for any loss or
        corruption of any such data, and you hereby waive any right of action
        against us arising from any such loss or corruption of such data.
      </p>
      <p>
        The current interview room does not save the round to Mocha. If you
        close the tab, that practice copy is gone unless you kept it yourself.
      </p>

      <h2>Electronic communications, transactions, and signatures</h2>
      <p>
        Visiting the Site, sending us emails, and completing online forms
        constitute electronic communications. You consent to receive electronic
        communications, and you agree that all agreements, notices, disclosures,
        and other communications we provide to you electronically, via email and
        on the Site, satisfy any legal requirement that such communication be in
        writing.
      </p>
      <p>
        YOU HEREBY AGREE TO THE USE OF ELECTRONIC SIGNATURES, CONTRACTS, AND
        OTHER RECORDS, AND TO ELECTRONIC DELIVERY OF NOTICES, POLICIES, AND
        RECORDS OF TRANSACTIONS INITIATED OR COMPLETED BY US OR VIA THE SITE.
      </p>
      <p>
        You hereby waive any rights or requirements under any statutes,
        regulations, rules, ordinances, or other laws in any jurisdiction which
        require an original signature or delivery or retention of non-electronic
        records, or to payments or the granting of credits by any means other
        than electronic means.
      </p>

      <h2>California users and residents</h2>
      <p>
        If any complaint with us is not satisfactorily resolved, you can contact
        the Complaint Assistance Unit of the Division of Consumer Services of
        the California Department of Consumer Affairs in writing at 1625 North
        Market Blvd., Suite N 112, Sacramento, California 95834 or by telephone
        at (800) 952-5210 or (916) 445-1254.
      </p>

      <h2>Miscellaneous</h2>
      <p>
        These Terms of Use and any policies or operating rules posted by us on
        the Site constitute the entire agreement and understanding between you
        and us. Our failure to exercise or enforce any right or provision of
        these Terms of Use shall not operate as a waiver of such right or
        provision.
      </p>
      <p>
        These Terms of Use operate to the fullest extent permissible by law. We
        may assign any or all of our rights and obligations to others at any
        time. We shall not be responsible or liable for any loss, damage, delay,
        or failure to act caused by any cause beyond our reasonable control.
      </p>
      <p>
        If any provision or part of a provision of these Terms of Use is
        determined to be unlawful, void, or unenforceable, that provision or
        part of the provision is deemed severable from these Terms of Use and
        does not affect the validity and enforceability of any remaining
        provisions.
      </p>
      <p>
        There is no joint venture, partnership, employment or agency
        relationship created between you and us as a result of these Terms of
        Use or use of the Site. You agree that these Terms of Use will not be
        construed against us by virtue of having drafted them. You hereby waive
        any and all defenses you may have based on the electronic form of these
        Terms of Use and the lack of signing by the parties hereto to execute
        these Terms of Use.
      </p>

      <h2>Contact us</h2>
      <p>
        In order to resolve a complaint regarding the Site or to receive further
        information regarding use of the Site, please contact us at:
      </p>
      <p>
        <Flag>[Legal entity name]</Flag>
        <br />
        <Flag>[Street address]</Flag>
        <br />
        <Flag>[City, State ZIP]</Flag>
        <br />
        <a href="mailto:help@usemocha.app">help@usemocha.app</a>{" "}
        <Flag>[confirm email / phone]</Flag>
      </p>

      <OpenQuestions />
      <LegalEndNav current="terms" />
    </>
  );
}
