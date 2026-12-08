import { useState } from "react";
import {
  HiOutlineCheckCircle,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePaperAirplane,
  HiOutlinePhone,
} from "react-icons/hi2";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (values.name.trim() && values.email.trim()) {
      setSent(true);
      setValues({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 3500);
    }
  };

  const inputClasses =
    "liquid-well w-full rounded-2xl px-4 py-3 text-sm text-white placeholder-white/45 outline-none focus:border-amber-200/70 focus:ring-2 focus:ring-amber-200/20";

  return (
    <section id="contact" className="mb-12 scroll-mt-28 sm:mb-16">
      <SectionHeader
        badge="Contact"
        title="Get In Touch"
        subtitle="Have a project in mind or looking for a dedicated developer? Let's connect."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Info Glass Panel */}
        <GlassCard className="rounded-[28px] p-6 sm:p-8 lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/30">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open for New Opportunities
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Let&apos;s discuss your project
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                I&apos;m currently looking for new opportunities. Whether you
                have a question or just want to say hi, I&apos;ll try my best to
                get back to you!
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:lyrothanakkhuy9@gmail.com"
                className="liquid-well flex items-center gap-3.5 rounded-2xl p-3.5 text-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-amber-200 ring-1 ring-white/20">
                  <HiOutlineEnvelope className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Email Me
                  </p>
                  <p className="truncate font-semibold text-white">
                    lyrothanakkhuy9@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+85510484816"
                className="liquid-well flex items-center gap-3.5 rounded-2xl p-3.5 text-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-amber-200 ring-1 ring-white/20">
                  <HiOutlinePhone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Call / Telegram
                  </p>
                  <p className="font-semibold text-white">010 484 816</p>
                </div>
              </a>

              <div className="liquid-well flex items-center gap-3.5 rounded-2xl p-3.5 text-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-amber-200 ring-1 ring-white/20">
                  <HiOutlineMapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Based In
                  </p>
                  <p className="font-semibold text-white">
                    Phnom Penh, Cambodia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Right Form Glass Panel */}
        <GlassCard className="rounded-[28px] p-6 sm:p-8 lg:col-span-7">
          <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
            {/* Name + Email Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={values.name}
                  onChange={(e) =>
                    setValues({ ...values, name: e.target.value })
                  }
                  className={inputClasses}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={values.email}
                  onChange={(e) =>
                    setValues({ ...values, email: e.target.value })
                  }
                  className={inputClasses}
                />
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold uppercase tracking-wider text-white/75"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Project Inquiry"
                value={values.subject}
                onChange={(e) =>
                  setValues({ ...values, subject: e.target.value })
                }
                className={inputClasses}
              />
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/75"
                >
                  Message
                </label>
                <span className="font-mono text-xs text-white/55">
                  {values.message.length}/500
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={5}
                maxLength={500}
                placeholder="Tell me about your project..."
                value={values.message}
                onChange={(e) =>
                  setValues({ ...values, message: e.target.value })
                }
                className={`${inputClasses} resize-none`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="liquid-btn-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold tracking-wide"
            >
              {sent ? (
                <>
                  <HiOutlineCheckCircle className="h-5 w-5 text-emerald-600" />
                  Message Sent!
                </>
              ) : (
                <>
                  Send Message
                  <HiOutlinePaperAirplane className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
