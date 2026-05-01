import { contactDetails } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" className="forest-surface forest-pattern-soft">
      <SectionHeader
        eyebrow="Contact"
        title="Connect with our team"
        description="Whether you want to volunteer, partner, or contribute resources, we would like to hear from you."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <form className="space-y-4 rounded-2xl border border-emerald-100 bg-white/85 p-6" aria-label="Contact form">
            <label className="block text-sm font-medium text-slate-800">
              Name
              <input
                type="text"
                name="name"
                required
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-leaf-600 focus:outline-none"
              />
            </label>
            <label className="block text-sm font-medium text-slate-800">
              Email
              <input
                type="email"
                name="email"
                required
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-leaf-600 focus:outline-none"
              />
            </label>
            <label className="block text-sm font-medium text-slate-800">
              Message
              <textarea
                name="message"
                rows={5}
                required
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:border-leaf-600 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
            >
              Send Message
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="space-y-5 rounded-2xl border border-emerald-100 bg-white/85 p-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">Address</h3>
              <p className="mt-2 leading-relaxed text-slate-800">{contactDetails.address}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">Email</h3>
              <a href={`mailto:${contactDetails.email}`} className="mt-2 inline-block text-slate-800 hover:text-leaf-600">
                {contactDetails.email}
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">Phone</h3>
              <div className="mt-2 space-y-1">
                {contactDetails.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="block text-slate-800 hover:text-leaf-600"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <iframe
                title="Aranya Gurukulam Foundation location"
                src="https://maps.google.com/maps?q=Behind%20Geeta%20hotel%2C%20Telephone%20Exchange%20Road%2C%20Nirala%20Nagar%2C%20Bilaspur%20Chhattisgarh%20495001&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
