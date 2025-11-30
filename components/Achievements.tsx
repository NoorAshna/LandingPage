import { Users, CreditCard, MousePointer2, UserCheck } from 'lucide-react';

const Achievements = () => {
    const stats = [
        {
            id: 1,
            count: "2,245,341",
            label: "Members",
            icon: <Users className="w-8 h-8 text-brand-primary" />,
        },
        {
            id: 2,
            count: "46,328",
            label: "Clubs",
            icon: <UserCheck className="w-8 h-8 text-brand-primary" />,
        },
        {
            id: 3,
            count: "828,867",
            label: "Event Bookings",
            icon: <MousePointer2 className="w-8 h-8 text-brand-primary" />,
        },
        {
            id: 4,
            count: "1,926,436",
            label: "Payments",
            icon: <CreditCard className="w-8 h-8 text-brand-primary" />,
        },
    ];

    return (
        <section className="py-16 bg-neutral-silver" id="achievements">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="md:w-1/2 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-semibold text-neutral-d_grey mb-2">
                        Helping a local <br />
                        <span className="text-brand-primary">business reinvent itself</span>
                    </h2>
                    <p className="text-neutral-black">We reached here with our hard work and dedication</p>
                </div>

                <div className="md:w-1/2 grid grid-cols-2 gap-8">
                    {stats.map((stat) => (
                        <div key={stat.id} className="flex items-center gap-4">
                            <div>{stat.icon}</div>
                            <div>
                                <h3 className="text-2xl font-bold text-neutral-d_grey">{stat.count}</h3>
                                <p className="text-neutral-grey text-sm">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
