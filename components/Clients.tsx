import Image from 'next/image';

const Clients = () => {
    const clients = [1, 2, 3, 4, 5, 6, 7];

    return (
        <section className="py-10 bg-white" id="clients">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-semibold text-neutral-d_grey mb-2">Our Clients</h2>
                <p className="text-neutral-grey mb-12">We have been working with some Fortune 500+ clients</p>

                <div className="flex flex-wrap justify-between items-center gap-8 md:gap-12">
                    {clients.map((client) => (
                        <div key={client} className="w-12 h-12 md:w-16 md:h-16  rounded-full flex items-center justify-center text-xs text-gray-500">
                            <Image src={`/ClientLogo${client}.svg`} alt={`Client ${client}`} width={50} height={50} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Clients;
