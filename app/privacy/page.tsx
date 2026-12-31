import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for Aashish Aryal's personal portfolio.",
  path: "/privacy",
});

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-32">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Back Button */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12 font-medium"
        >
          <ArrowLeft size={20} />
          Back to home
        </Link>

        {/* Page Header */}
        <div className="mb-12 border-b border-border pb-12">
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-foreground leading-[1.05] mb-5 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground font-mono text-xs uppercase tracking-wider">
            Last updated: February 25, 2026
          </p>
        </div>

        {/* Content (Using Tailwind Typography for perfect reading UI) */}
        <div className="prose prose-lg max-w-none text-muted-foreground prose-headings:text-foreground prose-headings:font-semibold prose-headings:tracking-tight prose-strong:text-foreground prose-a:text-foreground hover:prose-a:text-muted-foreground prose-a:decoration-border prose-a:underline-offset-4">
          
          <p>
            Hello! I am Aashish Aryal, and this is my personal portfolio website. I value your privacy and believe in being completely transparent about how data is handled on this site. 
          </p>
          <p>
            <strong>TL;DR:</strong> I don't track you across the internet, I don't sell your data, and I only collect what is absolutely necessary to make the website function correctly.
          </p>

          <h2>1. Information I Collect</h2>
          <p>
            This website is primarily a static portfolio and blog. I collect very minimal information:
          </p>
          <ul>
            <li>
              <strong>Analytics:</strong> I use basic, privacy-friendly analytics (like Vercel Analytics) to see how many people read my blog and which countries they visit from. This data is anonymized and does not identify you personally.
            </li>
            <li>
              <strong>Communications:</strong> If you use the "Say Hello" button or email me directly, I will have your email address and any information you provide in your message. I only use this to reply to you.
            </li>
          </ul>

          <h2>2. Cookies and Tracking</h2>
          <p>
            This site does not use invasive tracking cookies or third-party advertising pixels (like Facebook Pixel or Google Ads). Any cookies used are strictly for the core functionality of the website (for example, remembering if you closed a banner).
          </p>

          <h2>3. Third-Party Services</h2>
          <p>
            To build and host this website, I use the following third-party services, which have their own privacy policies:
          </p>
          <ul>
            <li><strong>Vercel:</strong> Used for hosting the website.</li>
            <li><strong>Sanity.io:</strong> Used as the Content Management System (CMS) for my blog and projects.</li>
            <li><strong>GitHub:</strong> Used for hosting the source code.</li>
          </ul>

          <h2>4. External Links</h2>
          <p>
            My blog posts and project pages contain links to external websites (like live demos, GitHub repos, or other articles). I am not responsible for the privacy practices or the content of those external sites. Please read their privacy policies when you visit them.
          </p>

          <h2>5. Your Rights</h2>
          <p>
            Since I do not store personal user accounts or databases of user information, there is no personal data of yours to delete. However, if you have emailed me and want me to delete our email thread, simply ask and I will do so.
          </p>

          <h2>6. Contact Me</h2>
          <p>
            If you have any questions about this Privacy Policy, please feel free to reach out to me:
          </p>
          <ul>
            <li><strong>Email:</strong> <a href="mailto:hello@example.com">hello@example.com</a></li>
            <li><strong>Location:</strong> Kathmandu, Nepal</li>
          </ul>

        </div>
      </div>
    </div>
  );
}
