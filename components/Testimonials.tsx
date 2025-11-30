

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const Testimonials = () => {
    return (
        <section className="py-16 bg-neutral-silver" id="testimonials">
            <div className="container mx-auto px-4 flex flex-col md:flex-row gap-12">
                <div className="md:w-1/3 flex justify-center">
                    <div className="relative w-[300px] h-[300px]">
                        <Image
                            src="/Tesla.png"
                            alt="Tesla"
                            width={326}
                            height={326}
                            className="object-contain shadow-lg rounded-lg"
                        />
                    </div>
                </div>
                <div className="md:w-2/3 flex flex-col justify-center">
                    <p className="text-neutral-grey font-medium mb-6 leading-relaxed">
                        “Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.”
                    </p>
                    <h4 className="text-xl font-semibold text-brand-primary mb-2">Tim Smith</h4>
                    <p className="text-neutral-l_grey mb-8">British Dragon Boat Racing Association</p>

                    <div className="flex flex-wrap items-center gap-8 mb-8">
                        {[1, 2, 3, 4, 5, 6].map((client) => (
                            <div key={client} className="w-10 h-10 flex items-center justify-center text-[10px] text-gray-500">
                                <Image
                                    src={`/ClientLogo${client}.svg`}
                                    alt={`Client ${client}`}
                                    width={50}
                                    height={50}
                                />
                            </div>
                        ))}
                        <a href="#" className="flex items-center gap-2 text-brand-primary font-semibold hover:underline">
                            Meet all customers <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
