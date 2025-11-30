import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            image: '/image18.png',
            title: 'Creating Streamlined Safeguarding Processes with OneRen',
        },
        {
            id: 2,
            image: '/image19.png',
            title: 'What are your safeguarding responsibilities and how can you manage them?',
        },
        {
            id: 3,
            image: '/image20.png',
            title: 'Revamping the Membership Model with Triathlon Australia',
        },
    ];

    return (
        <section className="py-16 bg-white" id="blog">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-neutral-d_grey mb-4">
                        Caring is the new marketing
                    </h2>
                    <p className="text-neutral-grey max-w-2xl mx-auto">
                        The Nextcent blog is the best place to read about the latest membership insights, trends and more. See who&apos;s joining the community, read about how our community are increasing their membership income and lot&apos;s more.
                    </p>
                </div>

                {/* Blog Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <div
                            key={post.id}
                            className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                        >
                            {/* Blog Image */}
                            <div className="relative w-full h-64 bg-gray-200">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Blog Content */}
                            <div className="p-6 bg-neutral-silver rounded-b-lg relative -mt-16 mx-4 shadow-lg">
                                <h3 className="text-xl font-semibold text-neutral-d_grey mb-4 text-center min-h-[60px] flex items-center justify-center">
                                    {post.title}
                                </h3>
                                <a
                                    href="#"
                                    className="flex items-center justify-center gap-2 text-brand-primary font-semibold hover:underline"
                                >
                                    Readmore <ArrowRight className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
