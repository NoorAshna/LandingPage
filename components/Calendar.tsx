import Image from 'next/image';
import Button from './Button';

const Calendar = () => {
    return (
        <section className="py-16 bg-white" id="calendar">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/3 flex justify-center">
                    <div className="relative w-[300px] h-[300px]">
                        <Image
                            src="/pana.svg"
                            alt="Mobile Login"
                            width={442}
                            height={433}
                            className="object-contain"
                        />

                    </div>
                </div>
                <div className="md:w-2/3">
                    <h2 className="text-3xl md:text-4xl font-semibold text-neutral-d_grey mb-4 leading-tight">
                        How to design your site footer like we did
                    </h2>
                    <p className="text-neutral-grey text-sm mb-8 leading-relaxed">
                        Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.
                    </p>
                    <Button variant="primary" size="medium">Learn More</Button>
                </div>
            </div>
        </section>
    );
};

export default Calendar;
