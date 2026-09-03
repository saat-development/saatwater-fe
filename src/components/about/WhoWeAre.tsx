import { Building2, Lightbulb, Users } from 'lucide-react';

import waterVendingTwo from '../../assets/images/products/water-vending-2.webp';

export default function WhoWeAre() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-[#F7F9FF] shadow-md md:h-[360px] lg:h-[420px]">
            <img
              src={waterVendingTwo}
              alt="SAAT Water vending machine"
              className="h-full w-full object-contain p-2 md:p-4 lg:p-6"
            />
          </div>

          <div>
            <span className="inline-flex rounded-full bg-[#EFF3FF] px-4 py-2 text-sm font-semibold text-[#0F2F6D]">
              About SAAT
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2F6D] md:text-3xl lg:text-4xl">
              Making Everyday Services Smarter and More Accessible
            </h2>

            <div className="mt-6">
              <p className="text-base leading-7 text-slate-600 md:text-base lg:text-lg lg:leading-8">
                SAAT is a Cambodia-based technology company developing smart,
                affordable, and sustainable self-service solutions.
              </p>

              <p className="mt-5 text-base leading-7 text-slate-600 md:text-base lg:text-lg lg:leading-8">
                We combine automation, digital technology, and innovative
                payment solutions to simplify everyday services, reduce
                operating costs, and improve customer convenience.
              </p>

              <p className="mt-5 text-base leading-7 text-slate-600 md:text-base lg:text-lg lg:leading-8">
                Our solutions support businesses and local entrepreneurs across
                multiple sectors, creating new opportunities while improving
                operational efficiency and accessibility.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3 lg:mt-16">
          <div className="rounded-2xl bg-[#F7F9FF] p-6 lg:p-7">
            <Building2 className="h-7 w-7 text-[#1769E8]" />

            <h3 className="mt-4 text-lg font-semibold text-[#0F2F6D]">
              Cambodia-Based
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Building technology solutions designed for local needs and
              opportunities.
            </p>
          </div>

          <div className="rounded-2xl bg-[#F7F9FF] p-6 lg:p-7">
            <Lightbulb className="h-7 w-7 text-[#1769E8]" />

            <h3 className="mt-4 text-lg font-semibold text-[#0F2F6D]">
              Smart Innovation
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Combining automation and digital technology to make services
              simpler and more efficient.
            </p>
          </div>

          <div className="rounded-2xl bg-[#F7F9FF] p-6 lg:p-7">
            <Users className="h-7 w-7 text-[#1769E8]" />

            <h3 className="mt-4 text-lg font-semibold text-[#0F2F6D]">
              Creating Opportunities
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Supporting businesses and entrepreneurs with accessible technology
              solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
