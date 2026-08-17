import aboutImage from '../../assets/images/about-water.png';
import { Link } from 'react-router-dom';

export default function AboutSection() {
    return (
        <section className="bg-white py-14 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
                <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-14">
                    <div className="relative">
                        <div className="overflow-hidden rounded-2xl">
                            <img src={aboutImage} alt="SAAT Water team" className="h-[280px] w-full object-cover object-bottom md:h-[360px] lg:h-[420px]" />
                        </div>


                        <div className="absolute -bottom-5 right-4 rounded-xl bg-blue-900 px-5 py-3 text-white shadow-lg sm:-bottom-6 sm:right-6 sm:px-6 sm:py-4">
                            <p className="text-sm font-semibold">Smart Water</p>
                            <p className="text-sm text-blue-100">Technology for everyone</p>
                        </div>
                    </div>


                    <div className="mt-8 md:mt-10 lg:mt-0">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">About SAAT Water</p>
                        <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                           Smart Water Solutions for Better Living
                        </h2>


                        <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                            SAAT Water provides smart and reliable water solutions designed to make clean and convenient
                            water more accessible for homes, businesses, and everyday needs.
                        </p>


                        <div className="mt-7 grid gap-5 md:grid-cols-2">
                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-900">✓</div>
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-900">Safe & Reliable</h3>
                                    <p className="mt-1 text-xs leading-5 text-slate-600">Modern water solutions designed for convenient everyday use.</p>
                                </div>
                            </div>


                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-900">✓</div>
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-900">Quality Water</h3>
                                    <p className="mt-1 text-xs leading-5 text-slate-600">Solutions focused on clean and safe water for everyday needs.</p>
                                </div>
                            </div>


                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-900">✓</div>
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-900">Smart Solutions</h3>
                                    <p className="mt-1 text-xs leading-5 text-slate-600">Practical water solutions for homes, businesses, and communities.</p>
                                </div>
                            </div>


                            <div className="flex gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-900">✓</div>
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-900">Convenient Access</h3>
                                    <p className="mt-1 text-xs leading-5 text-slate-600">Making it easier to explore and access the right water solutions.</p>
                                </div>
                            </div>
                        </div>


                        <div className="mt-8">
                            <Link to="/about" className="inline-flex rounded-md bg-blue-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-800">Learn More →</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
