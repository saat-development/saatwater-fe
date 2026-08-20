const values = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/200/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
    title: 'Our Mission',
    description:
      'We develop practical and reliable water solutions that make quality water more accessible and convenient for homes, businesses, and communities.',
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12 18 18.75 12 18.75 2.25 12 2.25 12z "
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    title: 'Our Vision',
    description:
      'To build a smarter and more sustainable future through innovative water technology that improves how people access and use water.',
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s8-4.5 8-10.5A4.5 4.5 0 0012 7a4.5 4.5 0 00-8 3.5C4 16.5 12 21 12 21z"
        />
      </svg>
    ),
    title: 'Our Values',
    description:
      'We value quality, innovation, reliability, customer focus, and sustainability in everything we develop.',
  },
];

export default function MissionVisionValues() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl bg-white px-5 py-6 shadow-sm md:px-6 md:py-7"
            >
              <div className="flex justify-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  {value.icon}
                </div>
              </div>

              <h3 className="mt-4 text-center text-sm font-bold text-blue-700 md:text-base">
                {value.title}
              </h3>
              <p className="mt-3 text-center text-xs leading-5 text-slate-600 md:text-sm md:leading-6">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
