import Button from './Button';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
    return (
        <section className="py-16 bg-neutral-silver text-center" id="cta">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-black mb-8 leading-tight">
                    Pellentesque suscipit fringilla libero eu.
                </h2>
                <Button variant="primary" size="large" className="flex items-center gap-2 mx-auto">
                    Get a Demo <ArrowRight className="w-5 h-5" />
                </Button>
            </div>
        </section>
    );
};

export default CTA;
