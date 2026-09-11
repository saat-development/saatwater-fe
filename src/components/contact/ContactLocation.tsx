import { useLanguage } from '../../contexts/LanguageContext';

const mapEmbedUrl =
  'https://www.google.com/maps?q=SAAT%20R%26D%20Center%20Kork%20Klang%20Sen%20Sok%20Phnom%20Penh%20Cambodia&output=embed';

const mapUrl = 'https://maps.app.goo.gl/hzQeusv21bCHt6YQ9';

export default function ContactLocation() {
  const { t } = useLanguage();

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 md:text-sm">
            {t.contactLocation.badge}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            {t.contactLocation.title}
          </h2>

          <p className="mt-2 text-sm text-slate-600 md:text-base">
            {t.contactLocation.address}
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600 md:text-base md:leading-7">
            {t.contactLocation.description}
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:rounded-3xl lg:grid-cols-[1.6fr_0.8fr]">
          <div className="relative h-[320px] md:h-[400px] lg:h-[450px]">
            <iframe
              src={mapEmbedUrl}
              title={t.contactLocation.mapTitle}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col justify-between bg-white p-6 md:p-8 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                {t.contactLocation.selectedLocation}
              </p>

              <h3 className="mt-3 text-xl font-bold text-slate-900 md:text-2xl">
                {t.contactLocation.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base">
                {t.contactLocation.addressLine1}
                <br />
                {t.contactLocation.addressLine2}
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t.contactLocation.businessHours}
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {t.contactLocation.days}
                    <br />
                    {t.contactLocation.hours}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t.contactLocation.contact}
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {t.contactLocation.phone}
                    <br />
                    {t.contactLocation.email}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-[#0f2f6d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {t.contactLocation.getDirections}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
