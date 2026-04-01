import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FORMSPREE_URL = "https://formspree.io/f/YOUR_FORM_ID";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // silently fail — user can still try again
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-black placeholder-gray-400 outline-none transition-colors duration-150 focus:border-black";

  return (
    <section className="py-16 px-5 bg-white border-t border-gray-200">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 font-display tracking-tight text-black">
            Let's Work Together
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            Tell me what you need and I'll get back to you within 24 hours.
          </p>

          {submitted ? (
            <div className="py-12 text-center border border-gray-200 rounded-md bg-[#F5F5F5]">
              <p className="text-lg font-semibold text-black mb-1">Message received.</p>
              <p className="text-sm text-gray-500">I'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Business Type</label>
                <input
                  type="text"
                  name="business_type"
                  placeholder="e.g. Clinic, Agency, E-commerce"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">What do you need help with?</label>
                <select
                  name="service"
                  required
                  className={`${inputClass} appearance-none cursor-pointer`}
                  defaultValue=""
                >
                  <option value="" disabled>Select a service…</option>
                  <option value="Email Automation">Email Automation</option>
                  <option value="n8n Workflow">n8n Workflow</option>
                  <option value="Content Repurposing">Content Repurposing</option>
                  <option value="Lead Generation">Lead Generation</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Brief Description</label>
                <textarea
                  name="description"
                  rows={4}
                  placeholder="Tell me a bit about your business and what you want to automate"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 h-12 bg-black hover:bg-gray-800 disabled:bg-gray-400 text-white text-sm font-bold rounded-md transition-colors duration-200"
                >
                  {loading ? "Sending…" : <>Send Enquiry <ArrowRight className="w-4 h-4" /></>}
                </button>
                <p className="mt-3 text-center text-xs text-gray-400">Typical response time: under 24 hours</p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
