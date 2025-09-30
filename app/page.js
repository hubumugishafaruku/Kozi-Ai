'use client';
import Image from "next/image";
import { motion } from "framer-motion";

const reveal = { initial: {opacity:0, y:16}, whileInView:{opacity:1,y:0}, viewport:{once:true, amount:.15}, transition:{duration:.55} };

export default function Page(){
  return (
    <main id="top">
      {/* Nav */}
      <div className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-2xl shadow mt-4 h-16 flex items-center justify-between px-4">
            <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
              <Image src="/kozi-logo.webp" alt="kozi logo" width={36} height={36} className="rounded-lg" priority />
              <span className="text-gradient-brand">kozi <span className="opacity-80">AI</span></span>
            </a>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#services" className="hover:text-slate-900">Services</a>
              <a href="#case-studies" className="hover:text-slate-900">Case Studies</a>
              <a href="#technology" className="hover:text-slate-900">Technology</a>
              <a href="#contact" className="rounded-full bg-gradient-brand text-white px-4 py-2 font-semibold">Start Your AI Journey</a>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="pt-36 pb-16">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-8 items-center">
          <motion.div {...reveal}>
            <div className="flex gap-2 mb-3 flex-wrap">
              <span className="rounded-full text-sm px-3 py-1 bg-gradient-brand text-white">Healthcare • Rwanda 🇷🇼</span>
              <span className="rounded-full text-sm px-3 py-1 bg-slate-100">AI Agents</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              AI Agents for <span className="text-gradient-brand">Rwanda&apos;s Healthcare</span>
            </h1>
            <p className="mt-3 text-lg text-slate-600 max-w-prose">
              We design intelligent agents that <strong>think, plan, act and learn</strong> to automate healthcare operations—from supply chains and diagnostics to patient scheduling and telemedicine. Fully compliant, Kinyarwanda‑capable, and built for low‑infrastructure environments.
            </p>
            <div className="mt-5 flex gap-3 flex-wrap">
              <a href="#contact" className="rounded-full bg-gradient-brand text-white px-5 py-3 font-semibold shadow-sm">Start Your AI Journey</a>
              <a href="#services" className="rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold">Explore Services</a>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[["2M+","Patients served"],["71%","Diagnostic accuracy"],["40%","Supply chain cost saved"]].map(([n,l])=>(
                <div key={l} className="bg-white border border-slate-200 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-extrabold">{n}</div>
                  <div className="text-sm text-slate-500">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...reveal}>
            <div className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-2xl p-4 shadow">
              <Image src="/kozi-logo.webp" alt="kozi logo large" width={640} height={320} className="rounded-2xl mx-auto" />
              <p className="text-center text-slate-500 mt-2">Built for clinics, hospitals & pharmacies</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <motion.p {...reveal} className="text-slate-500">What we do</motion.p>
          <motion.h2 {...reveal} className="text-3xl font-bold">AI agent services that deliver measurable outcomes</motion.h2>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {[
              ["Supply Chain AI Agents","Autonomous inventory, forecasting and procurement to prevent stockouts and reduce wastage. Proven 40% cost reductions."],
              ["Diagnostic Support Agents","Kinyarwanda‑trained AI assists clinicians with differential diagnosis and decision support. Improved accuracy from 8% → 71%."],
              ["Patient Triage & Scheduling","Smart triage and appointment optimization that cuts admin work by 40%+ while reducing patient wait times."],
              ["Telemedicine Support Agents","Conversational agents in Kinyarwanda with offline capabilities for remote areas; supports SMS/USSD and low‑bandwidth audio/video."],
              ["Healthcare Analytics Agents","Automated reporting and analytics, respecting Rwanda data protection laws and facility‑level governance."],
              ["Facility Optimization Agents","Dynamic resource allocation to ensure populations are within ~30 minutes of essential care on average."]
            ].map(([t,txt],i)=>(
              <motion.article key={t} {...reveal} transition={{...reveal.transition, delay: .02*i}} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md">
                <h3 className="font-bold">{t}</h3>
                <p className="text-slate-600">{txt}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section id="case-studies" className="py-16 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4">
          <motion.p {...reveal} className="text-slate-500">Proven in the field</motion.p>
          <motion.h2 {...reveal} className="text-3xl font-bold">Impact & case studies</motion.h2>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {[
              ["500+","healthcare facilities","Agents coordinate stock across complex supply networks—helping 500+ facilities serve 2M+ patients while achieving 40% cost savings."],
              ["71%","diagnostic accuracy","Kinyarwanda models deliver clinician‑assistive reasoning, boosting accuracy from 8% → 71%."],
              ["47","minutes travel time","Optimization agents reduced average travel time to ~47 minutes to reach facilities."]
            ].map(([s,sub,desc])=>(
              <motion.div key={sub} {...reveal} className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="text-4xl font-extrabold text-gradient-brand">{s}</div>
                <div className="text-sm text-slate-500">{sub}</div>
                <p className="mt-2 text-slate-700">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <motion.p {...reveal} className="text-slate-500">Our stack</motion.p>
          <motion.h2 {...reveal} className="text-3xl font-bold">Technology that powers kozi agents</motion.h2>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {[
              ["Machine Learning","Time‑series forecasting for demand and supply; predictive risk scoring."],
              ["Natural Language (Kinyarwanda)","Local‑language understanding for triage, guidance and records."],
              ["Reinforcement Learning","Adaptive planning to optimize workflows and routing."],
              ["Cloud & Mobile","Works across devices and regions, even with poor internet."],
              ["Data Security","Security‑first architecture with role‑based controls & audit trails."],
              ["Offline Capabilities","Graceful offline modes using local storage & sync when back online."]
            ].map(([t,txt])=> (
              <motion.div key={t} {...reveal} className="bg-white border border-slate-200 rounded-2xl p-5">
                <h3 className="font-bold">{t}</h3>
                <p className="text-slate-600">{txt}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl p-1 bg-gradient-brand">
            <div className="rounded-3xl bg-white p-6 md:p-10">
              <motion.h2 {...reveal} className="text-3xl font-bold">Ready to Transform Healthcare?</motion.h2>
              <motion.p {...reveal} className="text-slate-600">Let&apos;s discuss how kozi AI agents can revolutionize your operations</motion.p>
              <ContactForm />
              <p className="text-sm text-slate-500">We respect data privacy and follow Rwanda&apos;s data protection requirements.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto max-w-6xl px-4 text-slate-600">
          © {new Date().getFullYear()} kozi AI — Building intelligent solutions for a healthier Rwanda 🇷🇼
        </div>
      </footer>
    </main>
  );
}

function ContactForm(){
  const onSubmit = async (e) => {
    e.preventDefault();
    const btn = e.currentTarget.querySelector("button[type='submit']");
    const status = e.currentTarget.querySelector("#status");
    btn.disabled = true; status.textContent = "Sending…";
    await new Promise(r=>setTimeout(r,900)); // simulate; replace with API call
    status.textContent = "Thanks! We'll be in touch shortly.";
    btn.disabled = false; e.currentTarget.reset();
  };
  return (
    <form onSubmit={onSubmit} className="grid gap-4 my-6" aria-label="Contact form">
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="text-sm text-slate-600">Name</label><input required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-[rgba(102,126,234,.25)]"/></div>
        <div><label className="text-sm text-slate-600">Email</label><input type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-[rgba(102,126,234,.25)]"/></div>
      </div>
      <div><label className="text-sm text-slate-600">Organization</label><input className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-[rgba(102,126,234,.25)]"/></div>
      <div><label className="text-sm text-slate-600">How can kozi AI help you?</label><textarea rows={5} required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-[rgba(102,126,234,.25)]"/></div>
      <div className="flex items-center gap-3 flex-wrap">
        <button className="rounded-full bg-gradient-brand text-white px-5 py-3 font-semibold shadow-sm">Send</button>
        <span id="status" role="status" aria-live="polite" className="text-sm"></span>
      </div>
    </form>
  );
}
