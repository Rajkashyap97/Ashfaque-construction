import { useState, useMemo } from "react";
import Reveal from "./Reveal";

const rates = [
  {
    label: "Standard (₹2,000 / sq.ft.)",
    value: 2000,
  },
  {
    label: "Premium (₹2,500 / sq.ft.)",
    value: 2500,
  },
  {
    label: "Luxury (₹3,200 / sq.ft.)",
    value: 3200,
  },
];

const projectTypes = [
  {
    label: "New Construction",
    value: 1,
  },
  {
    label: "Renovation",
    value: 0.65,
  },
  {
    label: "Interior Only",
    value: 0.40,
  },
];

export default function Calculator() {
  const [area, setArea] = useState(1500);
  const [rate, setRate] = useState(rates[0].value);
  const [type, setType] = useState(projectTypes[0].value);

  const total = useMemo(() => {
    return Math.round(area * rate * type);
  }, [area, rate, type]);

  return (
    <section
      id="calculator"
      className="py-24 px-5 md:px-8 bg-navy-900 blueprint-grid text-white"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-12">
          <p className="text-brand-orange uppercase tracking-[0.3em] text-xs mb-3">
            Estimate Tool
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Construction Cost Calculator
          </h2>

          <p className="text-slate-400 mt-3">
            Get a rough estimate of your construction cost.
            Final quotation will be provided after site inspection.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="grid md:grid-cols-2 gap-8 bg-navy-800 rounded-2xl p-8"
        >
          {/* Left Side */}
          <div className="space-y-7">
            {/* Area */}
            <div>
              <label className="block mb-2 text-sm text-slate-300">
                Built-up Area
              </label>

              <input
                type="range"
                min="500"
                max="10000"
                step="100"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-brand-orange"
              />

              <div className="flex justify-between mt-2 text-sm">
                <span>500 sq.ft.</span>

                <span className="text-brand-orange font-semibold">
                  {area.toLocaleString("en-IN")} sq.ft.
                </span>

                <span>10,000 sq.ft.</span>
              </div>
            </div>

            {/* Material Quality */}
            <div>
              <label className="block mb-2 text-sm text-slate-300">
                Material Quality
              </label>

              <select
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full bg-navy-900 border border-white/20 rounded-lg px-4 py-3"
              >
                {rates.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Project Type */}
            <div>
              <label className="block mb-2 text-sm text-slate-300">
                Project Type
              </label>

              <select
                value={type}
                onChange={(e) => setType(Number(e.target.value))}
                className="w-full bg-navy-900 border border-white/20 rounded-lg px-4 py-3"
              >
                {projectTypes.map((item) => (
                  <option key={item.label} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-navy-900 rounded-xl flex flex-col justify-center items-center text-center p-8">
            <p className="text-slate-400 text-sm">
              Estimated Construction Cost
            </p>

            <h3 className="text-5xl font-bold text-brand-orange mt-3">
              ₹ {total.toLocaleString("en-IN")}
            </h3>

            <p className="text-slate-500 mt-3 text-sm">
              *Approximate cost (±10%)
            </p>

            <div className="mt-8 w-full space-y-3">
              <a
                href="#contact"
                className="block w-full bg-brand-orange hover:bg-brand-orangeDark transition rounded-full py-3 font-semibold"
              >
                Get Exact Quote
              </a>

              <a
                href="https://wa.me/917319789753"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white transition rounded-full py-3 font-semibold"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}