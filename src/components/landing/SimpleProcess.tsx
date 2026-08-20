const steps = [
  {
    number: '01',
    title: 'Browse Products',
    description:
      'Explore our smart water solutions and find the right product for your needs.',
  },
  {
    number: '02',
    title: 'Choose Your Solution',
    description:
      'View product details and choose the solution that fits your needs.',
  },
  {
    number: '03',
    title: 'Complete Your Order',
    description:
      'Continue to checkout and complete your purchase through our secure ordering experience.',
  },
];

export default function SimpleProcess() {
  return (
    <section className="bg-blue-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Getting Started is Simple
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Getting clean and smart water solutions is easy. Follow three simple
            steps to get started
          </p>
        </div>

        <div className="relative mt-10 grid gap-10 sm:mt-12 lg:mt-14 lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-900 text-sm font-bold leading-none text-white shadow-md">
                {step.number}
              </div>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
