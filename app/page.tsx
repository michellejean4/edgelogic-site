"use client";

import { useState } from "react";
import Image from "next/image";

const faqs = [
  {
    q: "What is an AI Writing Tool used for?",
    a: "The tool is designed to help you generate, optimize, and organize high-quality content quickly. Use it for blog posts, marketing copy, social media updates, and more.",
  },
  {
    q: "How does it work?",
    a: "Our tool uses an advanced Large Language Model (LLM). Simply input a topic, keywords, or a prompt, and the AI processes your request to generate relevant, coherent, and unique text in seconds.",
  },
  {
    q: "Can I use it for multiple languages?",
    a: "Yes, we support over 20 languages. The AI can generate and translate content across multiple languages, making it easy for you to manage global campaigns and audiences.",
  },
  {
    q: "Is the generated content customizable?",
    a: "Absolutely. The AI provides a strong first draft, but you have full control. You can edit, refine, and fine-tune every piece of content to perfectly match your brand\u2019s voice.",
  },
  {
    q: "Can I integrate the tool?",
    a: "Yes. We offer native integrations with popular platforms like WordPress, Shopify, and various marketing CRMs via an API. Check our documentation for the full list of available integrations.",
  },
  {
    q: "How secure is my content?",
    a: "Your data security is our top priority. All content is protected with end-to-end encryption, and we are GDPR compliant. We never share or use your content to train our AI models.",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      {/* ── NAV ── */}
      <nav className="fixed top-0 w-full z-50 bg-[#080810]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt="EdgeLogic AI"
              width={32}
              height={32}
            />
            <span className="text-lg font-bold tracking-tight">
              EdgeLogic AI
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition">
              Pricing
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
            <span className="btn-primary px-5 py-2 rounded-full text-white text-sm font-medium cursor-default opacity-60">
              Coming Soon
            </span>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative pt-28 pb-20 px-6 overflow-hidden">
        {/* Decorative gradients */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <Image
            src="/images/hero-left.webp"
            alt=""
            width={600}
            height={600}
            className="absolute -left-40 top-0 opacity-60"
          />
          <Image
            src="/images/hero-right.webp"
            alt=""
            width={500}
            height={500}
            className="absolute -right-20 top-10 opacity-60"
          />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
            Your Specialized SEO Agent{" "}
            <span className="gradient-text">Top Rank and High Traffic</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The Automated Dashboard that Drives High-Volume Client Traffic and
            Visibility on Google Search and AI.
          </p>
          <span className="inline-block btn-primary px-8 py-4 rounded-full text-white text-lg font-medium cursor-default opacity-60">
            Coming Soon
          </span>
        </div>

        {/* Video poster area */}
        <div className="relative max-w-4xl mx-auto mt-16 rounded-2xl overflow-hidden border border-white/10">
          <Image
            src="/images/video-poster.jpg"
            alt="EdgeLogic AI Dashboard Preview"
            width={1200}
            height={675}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* ── UNLOCK MARGINS ── */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Unlock 80%+ Gross Margins.{" "}
            <span className="gradient-text">
              Stop Doing SEO the Slow Way.
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Traditional SEO is Killing Your Profits
          </p>
        </div>
      </section>

      {/* ── 3 FEATURE CARDS ── */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="gradient-border p-8 rounded-2xl">
              <Image
                src="/images/feature-icon-03.webp"
                alt="Zero AI Slop"
                width={48}
                height={48}
                className="mb-5"
              />
              <h3 className="text-xl font-semibold mb-3">
                Zero &ldquo;AI Slop&rdquo; Guarantee
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Use our SEO Agent&apos;s chat function to tailor content for high
                specificity (e.g., local codes, service nuances). This ensures
                the content is seen as expert-grade and trustworthy, avoiding the
                &ldquo;AI slop&rdquo; that Google filters out.
              </p>
            </div>
            {/* Card 2 */}
            <div className="gradient-border p-8 rounded-2xl">
              <Image
                src="/images/feature-icon-04.webp"
                alt="Content That Gets Seen"
                width={48}
                height={48}
                className="mb-5"
              />
              <h3 className="text-xl font-semibold mb-3">
                Content That Gets Seen
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your agent generates the specific core 30 pages of locally
                relevant content needed to satisfy Google&apos;s algorithm,
                securing high visibility where the money is made: the Google
                Business Profile
              </p>
            </div>
            {/* Card 3 */}
            <div className="gradient-border p-8 rounded-2xl">
              <Image
                src="/images/wind-icon.webp"
                alt="Influence AI Search Results"
                width={48}
                height={48}
                className="mb-5"
              />
              <h3 className="text-xl font-semibold mb-3">
                Influence AI Search Results
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Ensure client content is structured for both traditional Google
                search and conversational AI systems. Our system generates local
                business schema and relevant content that Large Language Models
                (LLMs) rely on for accurate recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── OLD SEO vs AGENTIC SOLUTION ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Old SEO Methods */}
          <div className="card-dark rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/images/feature-icon-01.webp"
                alt=""
                width={40}
                height={40}
              />
              <h3 className="text-xl font-semibold text-gray-300">
                Old SEO Methods
              </h3>
            </div>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1 shrink-0">&#10005;</span>
                <div>
                  <span className="font-medium text-white">Wasting Time:</span>{" "}
                  <span className="text-gray-400 text-sm">
                    Spending months creating blog posts that rarely provide the
                    local relevance needed to move the needle
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1 shrink-0">&#10005;</span>
                <div>
                  <span className="font-medium text-white">
                    Client Invisibility:
                  </span>{" "}
                  <span className="text-gray-400 text-sm">
                    Even if you rank organically, clients are
                    &ldquo;invisible&rdquo; because the clicks go to the Map
                    Pack Top 3 listings
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1 shrink-0">&#10005;</span>
                <div>
                  <span className="font-medium text-white">
                    Low Profit Margins:
                  </span>{" "}
                  <span className="text-gray-400 text-sm">
                    Every new client requires another human writer or editor,
                    capping your growth potential
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Agentic Solution */}
          <div className="gradient-border rounded-2xl p-8 glow">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/images/feature-icon-02.webp"
                alt=""
                width={40}
                height={40}
              />
              <h3 className="text-xl font-semibold">
                <span className="gradient-text">The Agentic Solution</span>
              </h3>
            </div>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1 shrink-0">
                  &#10003;
                </span>
                <div>
                  <span className="font-medium text-white">
                    Speed to Visibility:
                  </span>{" "}
                  <span className="text-gray-300 text-sm">
                    Our system targets GBP placement, where results are
                    typically seen within weeks, not months
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1 shrink-0">
                  &#10003;
                </span>
                <div>
                  <span className="font-medium text-white">
                    Placement Focus:
                  </span>{" "}
                  <span className="text-gray-300 text-sm">
                    All content created by your Agent is optimized for the
                    singular goal: to grow your online presence.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1 shrink-0">
                  &#10003;
                </span>
                <div>
                  <span className="font-medium text-white">
                    Productized Growth:
                  </span>{" "}
                  <span className="text-gray-300 text-sm">
                    Use the Agentic Dashboard to turn time-intensive services
                    into simple, easy-to-sell, and repeatable products
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── BLOGIFY SCREENSHOT ── */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10">
          <Image
            src="/images/blogify.png"
            alt="EdgeLogic AI Dashboard"
            width={1200}
            height={700}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* ── TESTIMONIAL 1 ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <Image
              src="/images/testimonial-lisa.jpg"
              alt="Lisa R."
              width={64}
              height={64}
              className="rounded-full mx-auto mb-4"
            />
            <p className="text-gray-300 text-base leading-relaxed italic mb-6">
              &ldquo;We were stuck in the scaling trap—every new client meant
              six months of low-margin content work. Switching to the
              Specialized SEO Agent changed everything. It cut our content
              production effort by over 80%, allowing us to take on three times
              the clients without hiring more staff. We moved a struggling local
              client from invisible to Top-3 Google Visibility in just 28 days.
              This system is the competitive advantage we needed to hit 80%+
              gross margins and truly scale.&rdquo;
            </p>
            <p className="font-semibold text-white">Lisa R., Co-Founder</p>
            <p className="text-sm text-gray-500">
              Premier Agency Solutions
            </p>
          </div>
        </div>
      </section>

      {/* ── TRAFFIC TRANSFORMATION ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            The Traffic Transformation,{" "}
            <span className="gradient-text">Ghost Town to Fully Booked</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-16">
            {/* Old Methods */}
            <div className="card-dark rounded-2xl p-8">
              <Image
                src="/images/old-methods.jpg"
                alt="Old SEO Methods traffic graph"
                width={500}
                height={300}
                className="w-full h-auto rounded-xl mb-6"
              />
              <h3 className="text-lg font-semibold text-gray-300 mb-4">
                Old SEO Methods
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1 shrink-0">&#10005;</span>
                  <div>
                    <span className="font-medium text-white">
                      Wasted Effort &amp; Cost:
                    </span>{" "}
                    <span className="text-gray-400 text-sm">
                      Hours are spent creating weekly blog posts and generic
                      content that are a &ldquo;waste of time for local
                      businesses&rdquo; because they fail to provide the
                      relevance algorithms reward
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1 shrink-0">&#10005;</span>
                  <div>
                    <span className="font-medium text-white">
                      Slow Timeline:
                    </span>{" "}
                    <span className="text-gray-400 text-sm">
                      Agencies promise long six-month timelines while clients
                      lose money waiting for results that often &ldquo;never
                      come&rdquo;
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1 shrink-0">&#10005;</span>
                  <div>
                    <span className="font-medium text-white">
                      Capped Margins:
                    </span>{" "}
                    <span className="text-gray-400 text-sm">
                      Reliance on expensive, custom, manual content work traps
                      the agency in low profitability, preventing gross margins
                      from achieving the desired 80% or 90% threshold
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* EdgeLogic */}
            <div className="gradient-border rounded-2xl p-8 glow">
              <Image
                src="/images/edgelogic-results.jpg"
                alt="EdgeLogic AI traffic results"
                width={500}
                height={300}
                className="w-full h-auto rounded-xl mb-6"
              />
              <h3 className="text-lg font-semibold mb-4">
                <span className="gradient-text">Traffic with EdgeLogic</span>
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1 shrink-0">
                    &#10003;
                  </span>
                  <div>
                    <span className="font-medium text-white">
                      High-Value Client Traffic:
                    </span>{" "}
                    <span className="text-gray-300 text-sm">
                      The system delivers content that search algorithms reward
                      for &ldquo;relevance, comprehensiveness, and
                      authority,&rdquo; securing high-intent local buyer traffic
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1 shrink-0">
                    &#10003;
                  </span>
                  <div>
                    <span className="font-medium text-white">
                      Accelerated Visibility:
                    </span>{" "}
                    <span className="text-gray-300 text-sm">
                      Content designed with the right structure secures rapid
                      visibility, showing dramatic movement typically within
                      weeks, not months
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1 shrink-0">
                    &#10003;
                  </span>
                  <div>
                    <span className="font-medium text-white">
                      Scalable Profits:
                    </span>{" "}
                    <span className="text-gray-300 text-sm">
                      Content delivery is transformed into a productized system,
                      allowing the agency to handle significantly more client
                      volume with the same operational cost, achieving 80%+
                      gross margins
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3-STEP DASHBOARD FEATURES ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-20">
          {/* Step 1 */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Unleash the Power of AI
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Ensure your business details are always up-to-date for optimal
                local search results.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/dashboard.png"
                alt="Business details dashboard"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1 rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/blogs-generated.png"
                alt="AI-powered blog generation"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                AI-Powered Writing Excellence
              </h3>
              <p className="text-gray-400 leading-relaxed">
                The platform then goes further, conducting extensive search data
                queries to pinpoint high-volume, valuable keywords.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Revolutionize Your Content
              </h3>
              <p className="text-gray-400 leading-relaxed">
                This proprietary research focuses on identifying not just
                popular terms, but also low-competition, long-tail keywords that
                your competitors are missing.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/update-button.png"
                alt="Content update feature"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL 2 ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <Image
              src="/images/testimonial-mary.jpg"
              alt="Mary T."
              width={64}
              height={64}
              className="rounded-full mx-auto mb-4 object-cover"
              style={{ width: 64, height: 64 }}
            />
            <p className="text-gray-300 text-base leading-relaxed italic mb-6">
              &ldquo;We stopped wasting time on generic SEO that missed the Map
              Pack entirely. The Automated Dashboard instantly delivered the
              topical relevance and local schema we needed. Our clients are now
              consistently landing in the Map Pack Top 3, where 60-70% of the
              buying traffic goes. Crucially, the content generated by the agent
              is now influencing AI recommendations, giving us a massive edge
              over competitors who are still chasing traditional rank. Our client
              acquisition system is now completely transformed.&rdquo;
            </p>
            <p className="font-semibold text-white">
              Mary T., Director of Strategy
            </p>
            <p className="text-sm text-gray-500">Digital Growth Experts</p>
          </div>
        </div>
      </section>

      {/* ── BENTO GRID ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="gradient-border p-8 rounded-2xl text-center">
              <Image
                src="/images/bento-icon-01.webp"
                alt="Boost Productivity"
                width={48}
                height={48}
                className="mx-auto mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">
                Boost Productivity
              </h3>
              <p className="text-gray-400 text-sm">
                Eliminate repetitive tasks and focus on high-impact strategic
                work.
              </p>
            </div>
            <div className="gradient-border p-8 rounded-2xl text-center">
              <Image
                src="/images/bento-icon-02.webp"
                alt="Unlock Possibilities"
                width={48}
                height={48}
                className="mx-auto mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">
                Unlock Possibilities
              </h3>
              <p className="text-gray-400 text-sm">
                Access powerful analytics and visualizations to make data-driven
                decisions.
              </p>
            </div>
            <div className="gradient-border p-8 rounded-2xl text-center">
              <Image
                src="/images/bento-icon-03.webp"
                alt="Craft Smarter Content"
                width={48}
                height={48}
                className="mx-auto mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">
                Craft Smarter Content
              </h3>
              <p className="text-gray-400 text-sm">
                Bring your team, clients, and assets together in one unified
                workspace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/5 bg-[#12121c] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition"
                >
                  <span className="font-medium text-sm">{faq.q}</span>
                  <span className="text-gray-500 text-xl ml-4">
                    {openFaq === i ? "\u2212" : "+"}
                  </span>
                </button>
                <div
                  className="faq-answer"
                  style={{
                    maxHeight: openFaq === i ? "500px" : "0",
                  }}
                >
                  <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="gradient-border rounded-2xl p-12 glow relative overflow-hidden">
            <Image
              src="/images/contact-left.webp"
              alt=""
              width={300}
              height={300}
              className="absolute -left-20 -bottom-10 opacity-40 pointer-events-none"
            />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Scale Your Client Acquisition?
              </h2>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                You no longer have to fight to keep up with competitors. Deploy
                the power of your Specialized SEO Agent to productize your
                delivery and secure client visibility faster than ever before.
              </p>
              <span className="inline-block btn-primary px-8 py-4 rounded-full text-white text-lg font-medium cursor-default opacity-60">
                Coming Soon
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contact" className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            {/* Logo & info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/images/logo.png"
                  alt="EdgeLogic AI"
                  width={28}
                  height={28}
                />
                <span className="text-lg font-bold">EdgeLogic AI</span>
              </div>
              <p className="text-gray-500 text-sm">United States</p>
              <p className="text-gray-500 text-sm">hello@edgelogicai.com</p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-gray-300">
                Features
              </h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Footer CTA */}
            <div>
              <div className="gradient-border rounded-xl p-6">
                <p className="text-xs uppercase tracking-wider text-purple-300 mb-2">
                  Free Access
                </p>
                <p className="text-sm font-medium mb-2">
                  Instantly Generate Your Client&apos;s Next Growth Strategy
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  Free to get started &middot; Cancel anytime
                </p>
                <span className="inline-block btn-primary px-5 py-2 rounded-full text-white text-sm font-medium cursor-default opacity-60">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 text-center">
            <p className="text-xs text-gray-600">
              &copy;2025 EdgeLogic AI All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
