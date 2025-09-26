import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Shield, Leaf, Droplets, Sparkles, ThermometerSun, TimerReset, Scissors, HelpCircle, Instagram, Youtube, ChevronRight } from "lucide-react";

export default function HairCareLanding() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks! We'll send hair care tips to: ${email}`);
    setEmail("");
  };

  const card = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-stone-50 via-white to-stone-100 text-stone-800">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 border-b border-stone-200">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-stone-900 text-white grid place-items-center shadow-sm">BS</div>
            <span className="font-semibold tracking-tight">Bare Script</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-stone-600">
            <a href="#science" className="hover:text-stone-900">Science</a>
            <a href="#prebath" className="hover:text-stone-900">Pre-bath</a>
            <a href="#postbath" className="hover:text-stone-900">Post-bath</a>
            <a href="#faq" className="hover:text-stone-900">FAQ</a>
          </nav>
          <a href="#subscribe" className="inline-flex items-center gap-2 rounded-full bg-stone-900 text-white text-sm px-4 py-2 shadow-sm hover:shadow-md transition-shadow">
            Get tips <ChevronRight size={16} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_50%_-10%,rgba(23,23,23,0.08),transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-stone-900">
              Hair care that feels <span className="underline decoration-stone-300">simple</span>, looks premium, and works.
            </h1>
            <p className="mt-4 text-stone-600 md:text-lg">
              Master a calm scalp and softer strands with a two-part ritual: what you do <strong>before</strong> the bath and what you do <strong>after</strong> it. Evidence-based, time-saving, and fuss-free.
            </p>
            <form onSubmit={handleSubmit} id="subscribe" className="mt-6 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2" size={18} />
                <input
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  type="email"
                  required
                  placeholder="Enter your email for a 7‑day hair reset"
                  className="w-full rounded-full border border-stone-300 pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-stone-300 focus:border-stone-400 bg-white/80"
                />
              </div>
              <button className="rounded-full bg-stone-900 text-white px-6 py-3 text-sm font-medium hover:opacity-95">
                Send me the plan
              </button>
            </form>
            <div className="mt-4 flex items-center gap-6 text-xs text-stone-500">
              <div className="flex items-center gap-2"><Shield size={14}/>Derm-tested tips</div>
              <div className="flex items-center gap-2"><Leaf size={14}/>No fluff, just facts</div>
              <div className="flex items-center gap-2"><Sparkles size={14}/>2–5 min routines
              </div>
            </div>
          </motion.div>

          <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.1}} className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-stone-200 to-stone-50 shadow-xl p-3">
              <div className="h-full w-full rounded-2xl bg-[url('https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block">
              <div className="rounded-2xl border border-stone-200 bg-white shadow-md p-4 w-56">
                <p className="text-xs uppercase tracking-wide text-stone-500">This week’s focus</p>
                <p className="mt-1 font-medium text-stone-900">Frizz control without heat</p>
                <ul className="mt-2 text-sm text-stone-600 list-disc list-inside space-y-1">
                  <li>Microfiber squeeze, not rub</li>
                  <li>Leave‑in + wide‑tooth comb</li>
                  <li>Cool‑blast finish</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Science Snapshot */}
      <section id="science" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            icon: <Droplets className="h-5 w-5"/>,
            title: "Scalp first",
            text: "Healthy growth starts at the scalp: balance oil, calm micro‑inflammation, and keep follicles clear.",
          },{
            icon: <ThermometerSun className="h-5 w-5"/>,
            title: "Be gentle with heat",
            text: "Heat reshapes keratin. Use low settings, protect with leave‑ins, and let hair air-dry 70% before styling.",
          },{
            icon: <TimerReset className="h-5 w-5"/>,
            title: "Consistency wins",
            text: "Small, regular habits compound: 2–5 minutes pre‑bath + 2–5 minutes post‑bath is enough.",
          }].map((c, i) => (
            <motion.div key={i} variants={card} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-2xl border border-stone-200 bg-white/70 p-6 shadow-sm">
              <div className="h-10 w-10 rounded-xl bg-stone-900 text-white grid place-items-center mb-3">
                {c.icon}
              </div>
              <h3 className="font-medium text-stone-900">{c.title}</h3>
              <p className="mt-1 text-stone-600 text-sm">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Two-Panel Routine */}
      <section className="mx-auto max-w-6xl px-4 pb-4" id="prebath">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pre-bath */}
          <motion.div variants={card} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border border-stone-200 bg-white shadow-sm overflow-hidden">
            <div className="p-6">
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900">Pre‑bath ritual</h2>
              <p className="mt-2 text-stone-600">Prime the scalp; protect the lengths. 2–5 minutes.</p>
              <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Scalp prep (choose 1)</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>Light oil massage (2–3 drops; avoid heavy soaking)</li>
                    <li>or Pre‑wash serum (salicylic 0.5–2% for oily/dandruff)</li>
                    <li>or Soothing tonic (niacinamide 2–5% for sensitivity)</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Length protection</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>Apply a pea‑size conditioner to mid‑lengths</li>
                    <li>Detangle with wide‑tooth comb</li>
                    <li>Clip hair up pre‑shower to minimise tangling</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Wash strategy</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>Shampoo the scalp, not ends</li>
                    <li>Rinse cool‑lukewarm; avoid hot water</li>
                    <li>Condition from ears down; 2–3 minutes contact</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Weekly add‑ons</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>1× Clarifying wash if heavy styling</li>
                    <li>1× Mask for dryness or damage</li>
                    <li>1× Scalp scrub if flaky/oily (gentle!)</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Post-bath */}
          <motion.div id="postbath" variants={card} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border border-stone-200 bg-white shadow-sm overflow-hidden">
            <div className="p-6">
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900">Post‑bath ritual</h2>
              <p className="mt-2 text-stone-600">Lock moisture; define shape. 2–5 minutes.</p>
              <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Towel & tools</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>Microfiber squeeze—no rubbing</li>
                    <li>Part hair, clip sections before styling</li>
                    <li>Use heat only on mostly air‑dried hair</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Leave‑ins (pick 1–2)</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>Moisture milk for dry/curly hair</li>
                    <li>Serum with dimethicone for frizz control</li>
                    <li>Peptide/plant stem complex for strength</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Scalp actives (PM)</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>Anti‑dandruff: zinc pyrithione / ketoconazole (as directed)</li>
                    <li>Oily: niacinamide 2–5% + green tea</li>
                    <li>Thinning: 5% minoxidil (speak to a doctor)</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-stone-200 p-4">
                  <p className="font-medium text-stone-900">Smart habits</p>
                  <ul className="mt-2 list-disc list-inside text-stone-700 space-y-1">
                    <li>Silk/satin pillowcase at night</li>
                    <li>Trim dusting every 8–10 weeks <Scissors className="inline h-3 w-3"/></li>
                    <li>SPF parting if outdoors midday</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ingredient spotlight */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            title: "Niacinamide",
            note: "Balances oil, supports scalp barrier, reduces redness.",
          },{
            title: "Salicylic acid",
            note: "Decongests follicles; useful for flakes and buildup.",
          },{
            title: "Peptides",
            note: "Help fortify weakened strands; pair with leave‑ins.",
          }].map((i, idx)=> (
            <motion.div key={idx} variants={card} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-stone-500">Ingredient spotlight</p>
              <h3 className="mt-1 font-semibold text-stone-900">{i.title}</h3>
              <p className="mt-2 text-sm text-stone-700">{i.note}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 md:p-10 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-900">Quick answers</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6 text-sm">
            {[{
              q: "How often should I wash my hair?",
              a: "Most scalps do well with 2–4 washes/week. Oily or active lifestyles may need more; dry scalps, less. Focus shampoo at the scalp only.",
            },{
              q: "Do I need hair oiling?",
              a: "Light, targeted oiling (few drops) can improve slip and reduce breakage. Heavy overnight oiling can increase wash friction—use sparingly.",
            },{
              q: "Heat styling rules?",
              a: "Use the lowest setting that works, on mostly air‑dried hair, with a heat‑protective leave‑in. Finish with a cool blast to set shape.",
            },{
              q: "Dandruff vs dry flakes?",
              a: "True dandruff is often yeast‑related—use anti‑dandruff actives. Dry flakes improve with gentle washing and richer conditioners.",
            }].map((f, i)=> (
              <div key={i} className="rounded-2xl border border-stone-200 p-5">
                <div className="flex items-start gap-2">
                  <HelpCircle className="h-5 w-5 mt-0.5 text-stone-500"/>
                  <div>
                    <p className="font-medium text-stone-900">{f.q}</p>
                    <p className="mt-1 text-stone-700">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-stone-600">
            <span>Follow along:</span>
            <a className="inline-flex items-center gap-1 hover:text-stone-900" href="#"><Instagram size={16}/> @barescript</a>
            <a className="inline-flex items-center gap-1 hover:text-stone-900" href="#"><Youtube size={16}/> Bare Script TV</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-stone-600">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p>© {new Date().getFullYear()} Bare Script. Education, not medical advice.</p>
            <div className="flex gap-6">
              <a href="#science" className="hover:text-stone-900">Science</a>
              <a href="#prebath" className="hover:text-stone-900">Pre‑bath</a>
              <a href="#postbath" className="hover:text-stone-900">Post‑bath</a>
              <a href="#faq" className="hover:text-stone-900">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
