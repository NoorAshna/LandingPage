import Image from 'next/image';

const Unlock = () => {
    return (
        <section className="py-16 md:py-24 bg-white" id="unlock">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 md:gap-24">
                {/* Illustration */}
                <div className="md:w-1/2 flex justify-center">
                    <div className="relative w-64 h-64 md:w-96 md:h-80">
                        <Image
                            src="rafiki.svg"
                            alt="Mobile Login"
                            width={442}
                            height={433}
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="md:w-1/2 space-y-6">
                    <h2 className="text-3xl md:text-4xl font-semibold text-neutral-d_grey leading-tight">
                        The unseen of spending three years at Pixelgrade
                    </h2>
                    <p className="text-neutral-grey text-sm md:text-base leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
                    </p>
                    <button className="bg-brand-primary text-white px-8 py-3 rounded-md hover:bg-brand-primary/90 transition-colors font-medium">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Unlock;
