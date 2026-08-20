const benefits = [
  {
    title: 'Clean & Safe',
    description:
      'Reliable water solutions provide clean and safe drinking water for homes and businesses.',
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3.5S6.5 9.8 6.5 14a5.5 5.5 0 0011 0c0-4.2-5.5-10.5-5.5-10.5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.5 15.5a2.8 2.8 0 002.5 2"
        />
      </svg>
    ),
  },
  {
    title: 'Smart Technology',
    description:
      'Innovative water vending machines and household fittration systems designed for convenience.',
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 8h8M8 12h5M8 16h8"
        />
      </svg>
    ),
  },
  {
    title: 'Easy Ordering',
    description:
      'Browse products online and complete your purchase though our secure marketplace.',
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="12" cy="12" r="8.5" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l2.5 2.5"
        />
      </svg>
    ),
  },
  {
    title: 'Professional Support',
    description:
      'Practical water solutions for homes, businesses, vending, and replacement-filter needs.',
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 12a8 8 0 0116 0"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 12v4a2 2 0 002 2h2v-5H4zM20 12v4a2 2 0 01-2 2h-2v-5h4z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h2" />
      </svg>
    ),
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-white py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:-x-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900 lg:text-4xl">
            Why Choose SAAT Water?
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            We provide smart, reliable, and sustainable water solution designed
            to make clean drinking water easier for everyone.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-xl border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-900">
                {benefit.icon}
              </div>
              <h3 className="mt-5 text-base font-semibold text-slate-900">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
