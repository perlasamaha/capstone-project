import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Privacy policy" };

// Static: the same for everyone and only changes with a new deploy. Google
// also asks for a privacy policy link before the OAuth app can go public.
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Privacy policy" description="Last updated December 2026" />

      <div className="post-content text-muted">
        <p>
          DevCommunity is a student project built for the TechTalks Full-Stack Bootcamp. This page
          explains what it stores about you and why.
        </p>

        <h2>When you sign in</h2>
        <p>
          You sign in with GitHub or Google. From that account we receive your name, email address
          and profile picture, plus an account id so we recognise you the next time. We only ask for
          basic profile access: the app can&apos;t post, read your repositories or see anything
          else in your GitHub or Google account.
        </p>
        <p>Your email address is never shown on the site.</p>

        <h2>What you add</h2>
        <ul>
          <li>Your username, bio and skills.</li>
          <li>Posts, comments, bookmarks and the communities you join.</li>
        </ul>
        <p>
          Your profile, published posts, comments and joined communities are public. Drafts and
          bookmarks are only visible to you.
        </p>

        <h2>Cookies</h2>
        <p>
          One encrypted cookie keeps you signed in, and a few others are only used for the sign-in
          itself. There are no analytics, advertising or tracking cookies.
        </p>

        <h2>Where it&apos;s stored</h2>
        <p>
          Data is stored in MongoDB Atlas and the site is hosted on Vercel. It isn&apos;t sold or
          shared with anyone else.
        </p>

        <h2>Removing your data</h2>
        <p>
          You can edit or delete your posts and comments at any time. To have your account removed,
          contact the maintainer through the{" "}
          <a href="https://github.com/perlasamaha/capstone-project">GitHub repository</a>.
        </p>
      </div>
    </div>
  );
}
