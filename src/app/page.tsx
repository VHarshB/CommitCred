import Link from "next/link";
import { FilePenLine, GitCommitHorizontal, Github, Sparkles } from "lucide-react";
import { GeneratorForm } from "../components/home/generator-form";
import { aiSettings } from "../lib/ai/availability";
import { homeStructuredData, pageMetadata, serializeJsonLd, siteDescription, siteOrigin, siteTitle } from "../lib/seo/site";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return pageMetadata("/", siteTitle, siteDescription);
}

export default function Home() {
  const origin = siteOrigin();
  return <main id="main" className="home">
    {origin && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeStructuredData(origin)) }}/>}
    <section className="hero narrow">
      <span className="hero-badge"><Sparkles size={14}/> Built for developers who ship</span>
      <h1>Turn GitHub commits into <em>sprint reports</em></h1>
      <p>Generate an editable sprint report from your public GitHub repository, with links back to the commits behind your work.</p>
    </section>
    <div className="narrow" id="report-generator"><GeneratorForm smartConfigured={Boolean(aiSettings())}/></div>
    <section className="site-width how" id="how-it-works">
      <h2>How to generate a sprint report from GitHub</h2>
      <div className="steps">
        <div><Github/><h3>Choose a repository</h3><p>Paste a public GitHub URL and choose a contributor. Basic Report is free and requires no account.</p></div>
        <div><GitCommitHorizontal/><h3>Gather the evidence</h3><p>Pick a date range to summarize commits on the default branch.</p></div>
        <div><FilePenLine/><h3>Edit and export your report</h3><p>Review the GitHub commit links, edit your recap, and download it as Markdown or plain text.</p></div>
      </div>
      <ul className="resource-links" aria-label="Examples and guides">
        <li><Link href="/examples/sprint-report">GitHub sprint report example</Link></li>
        <li><Link href="/guides/github-contribution-report">How to build a GitHub contribution report</Link></li>
        <li><Link href="/guides/how-to-write-a-sprint-report">How to write a software engineering sprint report</Link></li>
      </ul>
    </section>
  </main>;
}
