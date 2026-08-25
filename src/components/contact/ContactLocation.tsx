const mapEmbedUrl =
  'https://www.google.com/maps?q=SAAT%20R%26D%20Center%20Kork%20Klang%20Sen%20Sok%20Phnom%20Penh%20Cambodia&output=embed';

const mapUrl = 'https://maps.app.goo.gl/UL4Vxe37FvoB512N9';

export default function ContactLocation() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 md:text-sm">
            Find Us
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            SAAT R&D Center
          </h2>

          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Kork Klang, Sen Sok, Phnom Penh, Cambodia
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600 md:text-base md:leading-7">
            Visit SAAT R&D Center to learn more about SAAT Water products and
            solutions. Please contact us before visiting so our team can assist
            you.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:rounded-3xl lg:grid-cols-[1.6fr_0.8fr]">
          <div className="relative h-[320px] md:h-[400px] lg:h-[450px]">
            <iframe
              src={mapEmbedUrl}
              title="SAAT R&D Center Location"
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col justify-between bg-white p-6 md:p-8 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Selected Location
              </p>

              <h3 className="mt-3 text-xl font-bold text-slate-900 md:text-2xl">
                SAAT R&D Center
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base">
                Kork Klang, Sen Sok,
                <br />
                Phnom Penh, Cambodia
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Business Hours
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Monday - Saturday
                    <br />
                    8:00 AM - 5:00 PM
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Contact
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    +855 12 345 678
                    <br />
                    info@saatwater.com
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
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
