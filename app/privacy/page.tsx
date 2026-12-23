import LegalPage, { A, ContactEmail, H2, H3, legalMetadata, List, OperatorDetails } from "../../components/LegalPage";
import { operator } from "../../lib/legal";

export const metadata = legalMetadata(
  "/privacy",
  "Privacy Policy",
  "What personal data Remember collects, why, who receives it, how long it is kept, and how to export or delete it.",
);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy covers the website remember.md and Remember Pro, the hosted service at app.remember.md, including
        when you use it from an AI tool such as Claude or ChatGPT. It explains what we collect, why, who receives it,
        how long we keep it and what you can do about it.
      </p>
      <p>
        In short: your notes are yours. We store them so your AI tools can read and write them. We do not sell them, show
        ads, or use them to train AI models.
      </p>
      <p>
        The free, open source Remember plugin is different: it keeps its notes on your own computer and sends us nothing.
      </p>

      <H2 id="who-we-are">Who we are</H2>
      <p>
        Remember is built and run by {operator.name} under {operator.site.label} (&ldquo;we&rdquo;, &ldquo;us&rdquo;),
        the controller of the personal data described here.
      </p>
      <OperatorDetails />

      <H2>What we collect and why</H2>

      <H3>Your account</H3>
      <p>
        Your name, email address, username and password (stored only as a hash). If you turn them on, also your two-factor
        secret and recovery codes, or your passkeys. We use them to create your account, sign you in and keep it safe.
        Basis: our contract with you (GDPR Article 6(1)(b)).
      </p>

      <H3>Your brains</H3>
      <p>
        The notes, tasks, skills and files that you, your AI tools or your teammates save, with their earlier versions.
        For each change we record who made it, through which tool or connection, when, and the reason given. This is what
        lets you see the history and undo a change. Basis: our contract with you.
      </p>
      <p>
        You decide what goes in. Please do not store passwords, card numbers, government identity numbers or health
        records. If your notes contain personal data about other people, you are responsible for having the right to keep
        it; we only store and serve it for you, as the <A href="/terms#other-people">terms</A> describe.
      </p>

      <H3>AI tools you connect</H3>
      <p>
        For each connection: its name, the brains and rights you gave it, when it was last used, and its access tokens or
        API key, stored so that we cannot show them again. When agents work together in a brain we also keep the names
        they use and the messages they send. Basis: our contract with you.
      </p>
      <p>
        We receive only what the tool sends in a request, such as a search or a note to save. We do not receive your full
        conversation with it.
      </p>

      <H3>Teams and invitations</H3>
      <p>
        Who is in a team, with which role, and the email address of a person you invite. Teammates can see your name,
        email address, username and what you change in shared brains. Basis: our contract with you; for a person who was
        invited, our legitimate interest in delivering the invitation (Article 6(1)(f)).
      </p>

      <H3>Security and usage records</H3>
      <p>
        Your signed-in sessions with their IP address and browser. IP addresses, briefly, to limit repeated attempts. A
        log of the calls your AI tools make: the time, your username, the connection, the tool, the brain, and the size
        of the answer or an error code, never your notes or your searches. Monthly counts of calls, for the plan&apos;s
        limits. Basis: our legitimate interest in keeping the service safe and working.
      </p>

      <H3>Messages you send us</H3>
      <p>
        Your email address and what you write, so we can answer. Basis: our contract with you, or our legitimate interest
        in answering questions.
      </p>

      <H3>Visiting remember.md</H3>
      <p>
        The website has no analytics, no ads and no tracking. The servers that deliver it receive your IP address,
        browser and the page asked for, as with any website. Basis: our legitimate interest in running a safe site.
      </p>

      <H2 id="ai-tools">When an AI tool uses your brain</H2>
      <p>
        When you connect a tool, it can read, and if you allow it change, the brains you choose. What it reads goes to the
        company that runs it, for example Anthropic for Claude or OpenAI for ChatGPT, and is then covered by that
        company&apos;s privacy policy and your settings there. You can change or revoke a connection at any time under
        Connect AI in the dashboard.
      </p>
      <p>We do not send your notes to any AI provider ourselves.</p>

      <H2 id="recipients">Who receives your data</H2>
      <p>We do not sell personal data. It is shared only with:</p>
      <List>
        <li>the AI tools you connect, as described above;</li>
        <li>the members of your teams, for the brains they can open;</li>
        <li>
          service providers who work for us: server hosting, backup storage, and Cloudflare, which carries and protects
          our traffic and sends our emails;
        </li>
        <li>authorities, when the law requires it.</li>
      </List>
      <p>
        A list of our providers is available on request. If Remember is ever moved to a company or sold, your data moves
        with it under this policy, and we tell you by email first.
      </p>
      <p>
        Some providers may process data outside the European Economic Area, for example in the United States. Those
        transfers rely on the EU-US Data Privacy Framework or on the European Commission&apos;s Standard Contractual
        Clauses.
      </p>
      <p>
        We do not read your notes, except when you ask us to for support, when it is needed to fix or protect the
        service, or when the law requires it.
      </p>

      <H2 id="retention">How long we keep it</H2>
      <List>
        <li>
          Account and brains: until you delete them. Removing a note keeps its earlier versions in the brain&apos;s
          history, so it can be undone; deleting the brain deletes them too.
        </li>
        <li>A deleted brain: 30 days, so it can be restored, or until you delete it for good under Recently deleted.</li>
        <li>
          A deleted account: removed at once, with the teams you own alone and their brains. Changes you made in other
          people&apos;s teams stay in their history under your username.
        </li>
        <li>Backups: up to 30 days. Deleted data disappears from them as they are replaced.</li>
        <li>The log of AI tool calls: 30 days.</li>
        <li>Messages between agents: 90 days after they are read, and never more than 180 days.</li>
        <li>Sign-in links: 15 minutes. Dashboard sessions: 2 hours without activity, unless you chose to stay signed in.</li>
        <li>
          AI tool connections: a sign-in expires after 30 days without use, an API key works until you revoke it. The record of
          a connection stays until you delete your account.
        </li>
        <li>Invitations: they work for 7 days. The record stays until the team is deleted.</li>
        <li>Emails to us: up to 3 years after the last message, or less if you ask.</li>
      </List>

      <H2 id="cookies">Cookies</H2>
      <p>remember.md sets no cookies. The dashboard uses only what it needs to work, so there is no cookie banner:</p>
      <List>
        <li>a session cookie and a security token (2 hours), and, if you choose to stay signed in, a sign-in cookie (up to 400 days);</li>
        <li>your display choices: light or dark theme (1 year), the sidebar (7 days), and how lists are shown (kept in your browser).</li>
      </List>
      <p>Cloudflare may set its own security cookie when it checks for bots.</p>

      <H2 id="your-choices">Your controls and rights</H2>
      <List>
        <li>See and correct: your notes and profile are in the dashboard.</li>
        <li>Export: download any brain as a zip of Markdown files, at any time.</li>
        <li>Delete: a brain in its settings, or your whole account in your profile settings.</li>
        <li>Disconnect: revoke an AI tool under Connect AI.</li>
      </List>
      <p>
        You can also ask us for a copy of your data, to correct or delete it, to limit its use, or to object to the uses
        based on our legitimate interest. Write to <ContactEmail />. We answer within one month and may ask you to
        confirm who you are. We make no decisions about you by automated means alone.
      </p>
      <p>
        You can complain to the Romanian data protection authority, ANSPDCP (
        <A href="https://www.dataprotection.ro/">dataprotection.ro</A>), or to the authority where you live or work. We
        would like to hear from you first, so we can try to fix it.
      </p>

      <H2>Security</H2>
      <p>
        Traffic is encrypted, passwords are hashed, each connection opens only the brains you chose, and backups are made
        every day. No service is perfectly safe; if a breach puts your data at risk, we tell you and the authority as the
        law requires.
      </p>

      <H2>Children</H2>
      <p>Remember is not meant for anyone under 16, and we do not knowingly collect their data.</p>

      <H2>Changes</H2>
      <p>
        We update this policy when what we do with personal data changes. The date at the top shows the last change. We
        email you before a change that matters to you.
      </p>
    </LegalPage>
  );
}
