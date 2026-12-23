import LegalPage, { A, ContactEmail, H2, legalMetadata, List } from "../../components/LegalPage";
import { links } from "../../lib/site";

export const metadata = legalMetadata(
  "/support",
  "Support",
  "How to get help with Remember Pro and the Remember plugin, and answers to common problems.",
);

export default function SupportPage() {
  return (
    <LegalPage title="Support" dated={false}>
      <p>
        For help with Remember Pro, write to <ContactEmail />. Tell us which AI tool you use, what you tried, what
        happened, and the error text if there is one. Please do not send passwords, API keys or private notes.
      </p>

      <H2>Common questions</H2>
      <List>
        <li>
          <strong className="text-zinc-100">Connecting an AI tool:</strong> <A href={links.login}>sign in</A> and open
          Connect AI. It has the steps for each tool, with your address filled in.
        </li>
        <li>
          <strong className="text-zinc-100">A tool cannot see a brain:</strong> open its connection under Connect AI and
          check which brains it may open, and whether it may only read or also write.
        </li>
        <li>
          <strong className="text-zinc-100">A tool asks you to sign in again:</strong> a connection ends after 30 days
          without use, or when it was revoked. Reconnect it from the tool.
        </li>
        <li>
          <strong className="text-zinc-100">Something was changed or removed by mistake:</strong> open the brain&apos;s
          changes in the dashboard and undo the change, or ask your AI tool to undo it.
        </li>
        <li>
          <strong className="text-zinc-100">A brain was deleted:</strong> its team&apos;s owner can restore it for 30
          days, under Recently deleted on the Brains page.
        </li>
        <li>
          <strong className="text-zinc-100">Export:</strong> open a brain and download it as a zip of Markdown files.
        </li>
        <li>
          <strong className="text-zinc-100">Delete your account:</strong> in your profile settings. It takes effect at
          once and cannot be undone, so export first.
        </li>
      </List>

      <H2>The open source plugin</H2>
      <p>
        For the Remember plugin for Claude Code and OpenClaw, read the <A href={links.readme}>documentation</A> or open an{" "}
        <A href={links.issues}>issue on GitHub</A>.
      </p>

      <H2>Privacy and security</H2>
      <p>
        For a request about your personal data, see <A href="/privacy#your-choices">your controls and rights</A>. To
        report a security problem, write to <ContactEmail /> with &ldquo;Security&rdquo; in the subject.
      </p>
    </LegalPage>
  );
}
