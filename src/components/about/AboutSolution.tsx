import solutionFilter from '../../assets/images/about/solution-filter.png';
import solutionVending from '../../assets/images/about/solution-vending.png';
import solutionReplacement from '../../assets/images/about/solution-replacement.png';
import solutionSmart from '../../assets/images/about/solution-smart.png';

const solutions = [
  {
    title: 'Home Water Filtration',
    description:
      'Clean and convenient water solutions for everyday household needs.',
    image: solutionFilter,
  },
  {
    title: 'Water Vending',
    description:
      'Smart and reliable vending solutions for convenient access to water.',
    image: solutionVending,
  },
  {
    title: 'Replacement Filters',
    description:
      'Genuine filters and components designed to maintain system performance.',
    image: solutionReplacement,
  },
  {
    title: 'Smart Water Solutions',
    description:
      'Technology-enabled solutions for smarter water monitoring and management.',
    image: solutionSmart,
  },
];

export default function AboutSolution() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20 lg:px-8 lg:py-24">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-blue-700 md:text-sm">
            Water Solutions for Every Need
          </span>

          <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl lg:text-4xl">
            Our Solutions
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <div
              key={solution.title}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-md"
            >
              <img
                src={solution.image}
                alt={solution.title}
                className="h-40 w-full object-cover md:h-44 lg:h-48"
              />

              <div className="p-4 md:p-5">
                <h3 className="text-sm font-bold text-slate-900 md:text-base">
                  {solution.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-500 md:text-sm md:leading-6">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
