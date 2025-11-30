import { Users, Building2, Handshake } from 'lucide-react';

const Community = () => {
    const features = [
        {
            id: 1,
            title: "Membership Organisations",
            description: "Our membership management software provides full automation of membership renewals and payments",
            icon: <Users className="w-12 h-12 text-brand-primary" />,
        },
        {
            id: 2,
            title: "National Associations",
            description: "Our membership management software provides full automation of membership renewals and payments",
            icon: <Building2 className="w-12 h-12 text-brand-primary" />,
        },
        {
            id: 3,
            title: "Clubs And Groups",
            description: "Our membership management software provides full automation of membership renewals and payments",
            icon: <Handshake className="w-12 h-12 text-brand-primary" />,
        },
    ];

    return (
        <section className="py-16 bg-white" id="community">
            <div className="container mx-auto px-4 text-center max-w-6xl">
                <h2 className="text-3xl md:text-4xl font-semibold text-neutral-d_grey mb-4 max-w-2xl mx-auto">
                    Manage your entire community in a single system
                </h2>
                <p className="text-neutral-grey mb-16">Who is Nexcent suitable for?</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <div key={feature.id} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center">
                            <div className="mb-6 bg-green-50 p-4 rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-neutral-d_grey mb-4 leading-tight px-4">{feature.title}</h3>
                            <p className="text-neutral-grey text-sm leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Community;
