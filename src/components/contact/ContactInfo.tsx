const contactInfo = [
  {
    title: 'Call Us',
    value: '+855 12 345 678',
    description: 'Monday - Saturday, 8:00 AM - 5:00 PM',
    href: 'tel:+85512345678',
    action: 'Call Now →',
  },
  {
    title: 'Email Us',
    value: 'info@saatwater.com',
    description: 'We usually respond within one business day.',
    href: 'mailto:info@saatwater.com',
    action: 'Send Email →',
  },
  {
    title: 'Visit Us',
    value: 'SAAT R&D Center',
    description: 'Kork Klang, Sen Sok, Phnom Penh, Cambodia',
    href: 'https://maps.app.goo.gl/UL4Vxe37FvoB512N9',
    action: 'View Location →',
  },
];

export default function ContactInfo() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1769e8]">
            Contact Information
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            We're Here to Help
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            For product information, water solutions, replacement filters,
            maintenance, or business inquiries, contact SAAT R&D Center
            directly.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {contactInfo.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.title === 'Visit Us' ? '_blank' : undefined}
              rel={
                item.title === 'Visit Us' ? 'noopener noreferrer' : undefined
              }
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md md:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1769e8] md:text-sm">
                {item.title}
              </p>

              <p className="mt-2 break-words text-base font-bold text-slate-900 md:text-lg">
                {item.value}
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {item.description}
              </p>

              <span className="mt-4 inline-flex text-sm font-semibold text-[#0f2f6d] transition-colors group-hover:text-[#1769e8]">
                {item.action}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
