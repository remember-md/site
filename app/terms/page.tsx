import LegalPage, { A, ContactEmail, H2, legalMetadata, List, OperatorDetails } from "../../components/LegalPage";
import { operator } from "../../lib/legal";
import { links } from "../../lib/site";

export const metadata = legalMetadata(
  "/terms",
  "Terms of Service",
  "The terms for using Remember Pro, the hosted memory for AI tools at app.remember.md.",
);

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <H2>1. Who we are and what this covers</H2>
      <p>
        Remember is built and run by {operator.name} under {operator.site.label} (&ldquo;we&rdquo;, &ldquo;us&rdquo;).
        These terms apply when you use Remember Pro, the hosted service at app.remember.md, directly or through an AI
        tool. By creating an account you agree to them.
      </p>
      <OperatorDetails />
      <p>
        The Remember plugin is separate: it is open source, under the MIT license in{" "}
        <A href={links.repo}>its repository</A>.
      </p>

      <H2>2. Your account</H2>
      <List>
        <li>You must be at least 16 and give a working email address.</li>
        <li>Keep your password, API keys and connected tools safe. You are responsible for what is done through them.</li>
        <li>Tell us at once if you think someone else used your account.</li>
        <li>If you use Remember for a company, you confirm that you may accept these terms for it.</li>
      </List>

      <H2>3. Your content</H2>
      <p>
        Your notes belong to you. You allow us to store, copy, index, back up and show them only as needed to run the
        service for you and the people and tools you share them with. We do not use them to train AI models.
      </p>
      <p>You are responsible for what you store and for having the right to store it.</p>

      <H2>4. AI tools</H2>
      <List>
        <li>
          A tool you connect acts for you. It can read and, if you allow it, change, move and remove notes in the brains
          you choose.
        </li>
        <li>
          AI tools make mistakes. Check what matters, give each tool only the access it needs, and use the history and
          undo when something goes wrong.
        </li>
        <li>Each tool is run by its own company under its own terms. We do not control it or its answers.</li>
      </List>

      <H2>5. What is not allowed</H2>
      <List>
        <li>breaking the law or other people&apos;s rights;</li>
        <li>storing malware, or content that exploits or endangers children;</li>
        <li>storing passwords, card numbers or other people&apos;s sensitive data that does not belong in notes;</li>
        <li>trying to reach other people&apos;s data, get around limits, overload the service or resell it;</li>
        <li>sending spam through invitations or messages.</li>
      </List>
      <p>If you find a security problem, please report it to us and do not use it or publish it before we can fix it.</p>

      <H2>6. Plans and limits</H2>
      <p>
        Remember Pro has a free plan, with the limits shown on the <A href="/#pricing">plans section</A>. When you reach
        a limit, saving more may stop, but you can still read, export and delete what you have. There are no paid plans
        yet. If they come, you pay only if you choose one, under terms shown before you buy.
      </p>

      <H2 id="other-people">7. Personal data in your notes</H2>
      <p>
        How we handle your own data is in the <A href="/privacy">privacy policy</A>. When you store personal data about
        other people for your work, you decide why and how it is used (you are the controller) and we store it for you
        (we are the processor). For that data we:
      </p>
      <List>
        <li>use it only to run the service, as you instruct through the dashboard and your tools;</li>
        <li>keep it confidential and protect it with suitable security measures;</li>
        <li>
          use the kinds of providers named in the <A href="/privacy#recipients">privacy policy</A>, under equivalent
          duties, and tell you before adding a new kind, so that you can object;
        </li>
        <li>help you answer requests from the people concerned, and tell you without delay about a breach;</li>
        <li>
          delete it when you delete the brain or the account, within the times in the{" "}
          <A href="/privacy#retention">privacy policy</A>;
        </li>
        <li>give you the information you need to show that these duties are met.</li>
      </List>

      <H2>8. Ending</H2>
      <p>
        You can stop at any time by deleting your account in your profile settings. Export your brains first if you want
        to keep them.
      </p>
      <p>
        We may suspend or close an account that breaks these terms or puts the service or other people at risk. Unless it
        is urgent or the law forbids it, we tell you first and give you time to export your notes. If we ever close
        Remember Pro, we give you at least 30 days&apos; notice by email to export them.
      </p>

      <H2>9. The service as it is</H2>
      <p>
        We work to keep Remember available and your notes safe, and we make backups every day. We cannot promise that it
        never stops or has no errors, so keep your own export of what you cannot lose. To the extent the law allows, the
        service is provided &ldquo;as is&rdquo;, without other warranties. Consumers keep the legal guarantees of their
        country.
      </p>

      <H2>10. Liability</H2>
      <p>
        To the extent the law allows, we are not liable for indirect loss, such as lost profits or business interruption,
        or for what an AI tool does with the access you gave it, and our total liability is limited to the higher of 50
        euros and what you paid us in the 12 months before the claim. Nothing here limits liability for intent or gross
        negligence, for death or personal injury, or any liability that the law does not let us limit.
      </p>

      <H2>11. Changes</H2>
      <p>
        We may change the service and these terms. We email you at least 14 days before a change to these terms that
        matters to you. If you do not agree, you can delete your account before it applies.
      </p>

      <H2>12. Law and disputes</H2>
      <p>
        Romanian law applies. For businesses, the courts of Bucharest have jurisdiction. If you are a consumer, you keep
        the protection of the mandatory rules of the country where you live and may go to the courts there. Please write
        to us first at <ContactEmail />: most problems can be solved by email.
      </p>
    </LegalPage>
  );
}
