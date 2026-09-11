import { useLanguage } from '../../contexts/LanguageContext';

export default function ContactInfo() {
  const { t } = useLanguage();

  const contactInfo = [
    {
      title: t.contactInfo.callUs.title,
      value: '+855 12 345 678',
      description: t.contactInfo.callUs.description,
      href: 'tel:+85512345678',
      action: t.contactInfo.callUs.action,
    },
    {
      title: t.contactInfo.emailUs.title,
      value: 'info@saatwater.com',
      description: t.contactInfo.emailUs.description,
      href: 'mailto:info@saatwater.com',
      action: t.contactInfo.emailUs.action,
    },
    {
      title: t.contactInfo.visitUs.title,
      value: 'SAAT R&D Center',
      description: t.contactInfo.visitUs.description,
      href: 'https://maps.app.goo.gl/UL4Vxe37FvoB512N9',
      action: t.contactInfo.visitUs.action,
    },
  ];

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1769e8]">
            {t.contactInfo.badge}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            {t.contactInfo.title}
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            {t.contactInfo.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {contactInfo.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={
                item.title === t.contactInfo.visitUs.title
                  ? '_blank'
                  : undefined
              }
              rel={
                item.title === t.contactInfo.visitUs.title
                  ? 'noopener noreferrer'
                  : undefined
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
