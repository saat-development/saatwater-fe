const storyItems = [
  {
    number: '01',
    title: 'Beginning',
    description:
      'SAAT Water began with a focus on creating practical solutions for everyday water needs.',
  },
  {
    number: '02',
    title: 'Development',
    description:
      'We continued developing solutions with a focus on quality, reliability, and practical use.',
  },
  {
    number: '03',
    title: 'Innovation',
    description:
      'We use technology and innovation to create smarter and more convenient water solutions.',
  },
  {
    number: '04',
    title: 'Today',
    description:
      'Today, we continue improving our solutions to better serve homes, businesses, and communities.',
  },
];

export default function StoryAbout() {
  return (
    <section className="bg-white py-14 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            Our Story
          </span>

          <h2 className="mt-2 text-2xl font-bold leading-tight text-slate-900 md:text-3xl lg:text-4xl">
            Our Journey Toward Better Water Solutions
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
            Our journey is driven by continuous development, technology, and a
            commitment to creating better water solutions for everyday needs.
          </p>
        </div>

        <div className="relative mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:gap-10 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {storyItems.map((storyItem) => (
            <div key={storyItem.number} className="relative text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blue-900 text-xs font-bold leading-none text-white shadow-md md:h-12 md:w-12 md:text-sm">
                {storyItem.number}
              </div>

              <h3 className="mt-4 text-base font-semibold text-slate-900 md:mt-6 md:text-lg">
                {storyItem.title}
              </h3>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-600">
                {storyItem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
