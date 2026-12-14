import { Link } from 'react-router-dom';
import { ParallaxBanner } from 'react-scroll-parallax';
import consultingImage from '../assets/images/stock/consulting.webp';

const ConsultingCta = () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <ParallaxBanner
      disabled={reduceMotion}
      layers={[
        { image: consultingImage, speed: -20 },
        {
          speed: -10,
          children: (
            // Same forest tint as the page heroes
            <div className="absolute inset-0 flex items-center bg-gradient-to-r from-[#0a1712e6] via-[#0a1712b3] to-[#0a171240]">
              <div className="container mx-auto px-6 md:px-8 lg:px-16 text-white">
                <h2 className="max-w-xl font-serif text-4xl md:text-5xl leading-tight">Talk to us about your property</h2>
                <p className="mt-4 max-w-md text-white/80 leading-relaxed">
                  Valuation, investment advice, relocation and land banking across Ghana.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link to="/contact" className="inline-flex items-center h-12 px-7 rounded-full bg-sand text-forest font-medium hover:bg-[#c09a6c] transition-colors">
                    Contact us
                  </Link>
                  <Link to="/services" className="text-white/90 underline underline-offset-4 hover:text-white">
                    See our services
                  </Link>
                </div>
              </div>
            </div>
          ),
        },
      ]}
      className="h-[60vh] min-h-[24rem]"
    />
  );
};

export default ConsultingCta;
