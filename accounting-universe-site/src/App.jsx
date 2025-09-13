import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Check, Shield, Clock, Coins, Phone, Mail, MapPin, Star, Building2, Users2, FileText, Calculator, TrendingUp, Receipt, Layers, Linkedin, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AccountingUniverseSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-indigo-600 text-white grid place-items-center shadow-md">
              {/* Orbit style logo */}
              <svg viewBox="0 0 64 64" className="w-5 h-5" aria-hidden>
                <circle cx="32" cy="32" r="6" fill="currentColor" />
                <ellipse cx="32" cy="32" rx="20" ry="10" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="50" cy="32" r="3" fill="currentColor" />
              </svg>
            </div>
            <div>
              <div className="font-bold leading-tight text-lg">Accounting Universe</div>
              <div className="text-xs text-slate-500 -mt-0.5">Your numbers, our universe</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-indigo-600">Services</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#testimonials" className="hover:text-indigo-600">Reviews</a>
            <a href="#faq" className="hover:text-indigo-600">FAQ</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
            <a href="#privacy" className="hover:text-indigo-600">Privacy</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button className="hidden md:inline-flex rounded-2xl">Request a free callback</Button>
            <Button variant="outline" className="rounded-2xl">Client Login</Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-16 -right-24 w-80 h-80 rounded-full bg-indigo-100 blur-3xl opacity-60" />
          <div className="absolute -bottom-16 -left-24 w-80 h-80 rounded-full bg-blue-100 blur-3xl opacity-60" />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Stress‑free accounting for UK small businesses
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              We help owner‑managed businesses stay compliant, make smarter decisions, and free up time. Xero‑first. HMRC‑ready. Human.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge className="rounded-xl" variant="secondary"><Shield className="w-3.5 h-3.5 mr-1" /> HMRC compliant</Badge>
              <Badge className="rounded-xl" variant="secondary"><Clock className="w-3.5 h-3.5 mr-1" /> Fast responses</Badge>
              <Badge className="rounded-xl" variant="secondary"><Coins className="w-3.5 h-3.5 mr-1" /> Transparent pricing</Badge>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-2xl">Request a free consultation</Button>
              <a href="/Accounting_Universe_Capability_Statement.pdf" download>
                <Button size="lg" variant="outline" className="rounded-2xl">Download capability statement</Button>
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">UK time • Remote or on‑site by arrangement</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Card className="rounded-3xl shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Quick enquiry</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="grid gap-3">
                  <Input placeholder="Your name" />
                  <Input type="email" placeholder="Email" />
                  <Input placeholder="Company (optional)" />
                  <Textarea placeholder="Tell us about your needs" rows={4} />
                  <Button className="rounded-2xl">Send enquiry</Button>
                  <p className="text-xs text-slate-500">By sending, you agree to be contacted about our services and agree to our Privacy Policy.</p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* TRUST */}
      <section className="border-y border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2"><Check className="w-5 h-5 text-green-600" /> FCCA, PQ CIMA, ICB</div>
          <div className="flex items-center gap-2"><Check className="w-5 h-5 text-green-600" /> Xero Certified Advisors</div>
          <div className="flex items-center gap-2"><Check className="w-5 h-5 text-green-600" /> GDPR & data security first</div>
          <div className="flex items-center gap-2"><Check className="w-5 h-5 text-green-600" /> Fixed‑fee quotes</div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Services</h2>
          <p className="mt-3 text-slate-600">End‑to‑end support for sole traders and limited companies across the UK.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            { icon: Calculator, title: "Bookkeeping", desc: "Accurate monthly/quarterly records in Xero or QuickBooks. Bank feeds, reconciliations, supplier bills." },
            { icon: Receipt, title: "VAT & MTD", desc: "VAT registration, returns, and Making Tax Digital compliance with digital record‑keeping." },
            { icon: FileText, title: "Year‑end Accounts & CT600", desc: "Statutory accounts for Companies House and corporation tax filing to HMRC." },
            { icon: Users2, title: "Payroll & CIS", desc: "Monthly payroll, PAYE, pension submissions, CIS for contractors and subcontractors." },
            { icon: TrendingUp, title: "Management Reporting", desc: "Cashflow, budgets, KPIs, and advisory to support decisions and growth." },
            { icon: Layers, title: "Xero Setup & Migration", desc: "Xero setup, migrations, and app‑stack (OCR, expenses, inventory) with training for your team." },
          ].map((s, i) => (
            <Card key={i} className="rounded-3xl">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-700 grid place-items-center">
                  <s.icon className="w-5 h-5" />
                </div>
                <CardTitle className="text-lg">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">{s.desc}</CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500 text-center">We do not provide statutory audits or complex international tax structuring.</p>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">Pricing & Engagement</h2>
            <p className="mt-3 text-slate-600">We provide tailored, fixed‑fee quotes based on your volumes and needs. Packages and public pricing are coming soon.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>What influences pricing</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">
                <ul className="space-y-2">
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> Monthly transaction volume</li>
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> VAT, payroll, CIS and deadlines</li>
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> Software and integrations (Xero stack)</li>
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> Reporting and advisory requirements</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>How we work</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">
                <ul className="space-y-2">
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> Fixed monthly fee, no surprises</li>
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> Clear scope of work and SLAs</li>
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> Secure portal for documents</li>
                  <li className="flex gap-2"><Check className="w-5 h-5 text-green-600" /> Quarterly reviews to adjust scope</li>
                </ul>
                <Button className="w-full mt-6 rounded-2xl">Request a quote</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">About Accounting Universe</h2>
            <p className="mt-3 text-slate-600">
              We are a two‑partner UK‑based accounting practice (Varsha Lonkar & Ludmila Trocjuka) with many years of hands‑on experience across multiple industries. We help small businesses and contractors keep books tidy, file taxes on time, and make confident decisions using modern cloud tools. Our approach is practical, proactive, and easy to understand.
            </p>
            <ul className="mt-4 space-y-2 text-slate-700">
              <li className="flex items-start gap-2"><Building2 className="w-5 h-5 text-indigo-600 mt-0.5" /> Expertise with UK GAAP, HMRC, Companies House</li>
              <li className="flex items-start gap-2"><Shield className="w-5 h-5 text-emerald-600 mt-0.5" /> GDPR‑aligned processes and secure document portals</li>
              <li className="flex items-start gap-2"><Star className="w-5 h-5 text-amber-500 mt-0.5" /> Credentials: FCCA, PQ CIMA, ICB, Xero Certified Advisors</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <Button className="rounded-2xl">Request a free consult</Button>
              <a href="/Accounting_Universe_Capability_Statement.pdf" download>
                <Button variant="outline" className="rounded-2xl">Download capability statement</Button>
              </a>
            </div>
          </div>
          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>Who we help</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">
              <ul className="space-y-2">
                <li className="flex gap-2"><Users2 className="w-5 h-5 text-indigo-600" /> Sole traders & freelancers</li>
                <li className="flex gap-2"><Users2 className="w-5 h-5 text-indigo-600" /> Limited companies (up to ~£2m turnover)</li>
                <li className="flex gap-2"><Users2 className="w-5 h-5 text-indigo-600" /> E‑commerce & service businesses</li>
                <li className="flex gap-2"><Users2 className="w-5 h-5 text-indigo-600" /> Startups needing a tidy, scalable setup</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">What clients say</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {[
              { quote: "Very responsive and professional — made bookkeeping painless.", author: "Founder, e‑commerce brand" },
              { quote: "Clear explanations and reliable service. Highly recommended.", author: "Director, construction contractor (CIS)" },
            ].map((t, i) => (
              <Card key={i} className="rounded-3xl">
                <CardContent className="pt-6 text-slate-700">
                  <p className="text-lg">“{t.quote}”</p>
                  <p className="mt-3 text-sm text-slate-500">— {t.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500 mt-4">More reviews coming soon.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Frequently asked questions</h2>
          <div className="mt-8 max-w-3xl mx-auto">
            <Accordion>
              <AccordionItem value="item-1">
                <AccordionTrigger>Do you work with Xero and QuickBooks?</AccordionTrigger>
                <AccordionContent>
                  Yes — we are Xero‑first, and we also support QuickBooks and FreeAgent. We can migrate and train your team.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Can you help with VAT and Making Tax Digital?</AccordionTrigger>
                <AccordionContent>
                  Absolutely. We manage VAT registrations, returns, and ensure digital record‑keeping per MTD.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>How do you price your services?</AccordionTrigger>
                <AccordionContent>
                  We offer fixed‑fee quotes based on transaction volume and complexity. Custom packages are available.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Get in touch</h2>
            <p className="mt-3 text-slate-600">Prefer email or WhatsApp? We reply within one business day.</p>
            <div className="mt-6 space-y-3 text-slate-700">
              <div className="flex items-center gap-2"><Phone className="w-5 h-5 text-indigo-600" /> +44 7931 702049</div>
              <div className="flex items-center gap-2"><Mail className="w-5 h-5 text-indigo-600" /> info@accounting-universe.co.uk</div>
              <div className="flex items-center gap-2"><MapPin className="w-5 h-5 text-indigo-600" /> United Kingdom • Remote</div>
            </div>
          </div>
          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-3">
                <div className="grid md:grid-cols-2 gap-3">
                  <Input placeholder="Full name" />
                  <Input type="email" placeholder="Email" />
                </div>
                <Input placeholder="Business name (optional)" />
                <Textarea placeholder="How can we help?" rows={5} />
                <Button className="rounded-2xl">Send</Button>
                <p className="text-xs text-slate-500">We respect your privacy. We never sell your data.</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="font-bold">Accounting Universe Limited</div>
            <p className="text-slate-600 mt-2">Your numbers, our universe. Practical, proactive support for UK businesses.</p>
            <div className="flex gap-3 mt-3">
              <a href="#" aria-label="LinkedIn"><Linkedin className="w-5 h-5 text-slate-500 hover:text-indigo-600" /></a>
              <a href="#" aria-label="Google Business"><Globe className="w-5 h-5 text-slate-500 hover:text-indigo-600" /></a>
              <a href="#" aria-label="Bark"><Globe className="w-5 h-5 text-slate-500 hover:text-indigo-600" /></a>
            </div>
          </div>
          <div>
            <div className="font-semibold">Services</div>
            <ul className="mt-2 space-y-1 text-slate-600">
              <li>Bookkeeping</li>
              <li>VAT & MTD</li>
              <li>Year‑end Accounts & CT600</li>
              <li>Payroll & CIS</li>
              <li>Management Reporting</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Company</div>
            <ul className="mt-2 space-y-1 text-slate-600">
              <li><a href="#about">About</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li>Company No. 15743259</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Contact</div>
            <ul className="mt-2 space-y-1 text-slate-600">
              <li>info@accounting-universe.co.uk</li>
              <li>+44 7931 702049</li>
              <li>United Kingdom</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-slate-500 pb-8">© {new Date().getFullYear()} Accounting Universe Limited. All rights reserved.</div>
      </footer>

      {/* PRIVACY POLICY */}
      <section id="privacy" className="max-w-6xl mx-auto px-4 py-16">
        <div className="prose max-w-none">
          <h2 className="text-3xl md:text-4xl font-bold">Privacy Policy</h2>
          <p className="mt-3 text-slate-600"><strong>Last updated:</strong> {new Date().toLocaleDateString('en-GB')} — This Privacy Policy explains how Accounting Universe Limited ("we", "us", "our") collects, uses, and protects your personal data in accordance with UK GDPR and the Data Protection Act 2018.</p>
          <h3 className="text-xl font-semibold mt-6">1. Data controller</h3>
          <p>Accounting Universe Limited, Company No. 15743259, United Kingdom. Contact: info@accounting-universe.co.uk, +44 7931 702049.</p>
          <h3 className="text-xl font-semibold mt-4">2. Data we collect</h3>
          <ul className="list-disc pl-6 text-slate-700">
            <li>Identity and contact data (name, email, phone, company details)</li>
            <li>Financial records necessary to deliver our services (e.g., invoices, bank statements, payroll data) provided by you or your systems</li>
            <li>Usage and technical data from our website (cookies, analytics — minimal)</li>
            <li>Communications and documents shared with us</li>
          </ul>
          <h3 className="text-xl font-semibold mt-4">3. Lawful bases & purposes</h3>
          <ul className="list-disc pl-6 text-slate-700">
            <li><em>Contract</em> — to provide bookkeeping, accounting, payroll, VAT, tax filings, and advisory</li>
            <li><em>Legal obligation</em> — to comply with HMRC/Companies House and anti‑money laundering (AML) requirements</li>
            <li><em>Legitimate interests</em> — to manage our relationship, improve services, and protect our systems</li>
            <li><em>Consent</em> — where required (e.g., certain marketing communications)</li>
          </ul>
          <h3 className="text-xl font-semibold mt-4">4. Sharing & processors</h3>
          <p>We may share data with trusted providers strictly for service delivery (e.g., accounting software, document portals, email). We require appropriate data protection agreements. We do not sell personal data.</p>
          <h3 className="text-xl font-semibold mt-4">5. International transfers</h3>
          <p>Where transfers occur outside the UK, we use appropriate safeguards (UK IDTA/SCCs) where applicable.</p>
          <h3 className="text-xl font-semibold mt-4">6. Retention</h3>
          <p>We keep records for as long as necessary for the purpose collected and to meet legal obligations (typically 6 years, or longer where required).</p>
          <h3 className="text-xl font-semibold mt-4">7. Your rights</h3>
          <p>You have rights to access, rectify, erase, restrict, port, and object to processing, and to withdraw consent where applicable. You can complain to the ICO (ico.org.uk) if you are unhappy.</p>
          <h3 className="text-xl font-semibold mt-4">8. Security</h3>
          <p>We apply technical and organisational measures (encryption in transit, access controls, least‑privilege) and review them regularly.</p>
          <h3 className="text-xl font-semibold mt-4">9. Cookies</h3>
          <p>We use only essential and minimal analytics cookies. You can control cookies via your browser settings.</p>
          <h3 className="text-xl font-semibold mt-4">10. Contact</h3>
          <p>For privacy queries, contact: info@accounting-universe.co.uk.</p>
        </div>
      </section>
    </div>
  );
}