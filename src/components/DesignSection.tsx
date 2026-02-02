import { designWorks } from '@/data/designs';

// Import poster images as design samples
import posterEchoes from '@/assets/poster-echoes.jpg';
import posterLastframe from '@/assets/poster-lastframe.jpg';
import posterBeneath from '@/assets/poster-beneath.jpg';
import posterFragments from '@/assets/poster-fragments.jpg';
import posterCitylights from '@/assets/poster-citylights.jpg';
import posterWater from '@/assets/poster-water.jpg';

const imageMap: Record<string, string> = {
  'echoes-poster': posterEchoes,
  'last-frame-poster': posterLastframe,
  'beneath-keyart': posterBeneath,
  'fragments-visual': posterFragments,
  'city-lights-poster': posterCitylights,
  'festival-branding': posterWater,
};

const DesignSection = () => {
  return (
    <section id="design" className="py-24 bg-background">
      <div className="container-cinematic">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
            Visual Design
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Graphic Work
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Film posters, key art, and visual identities for cinematic projects.
          </p>
        </div>

        {/* Design Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {designWorks.map((work) => {
            const image = imageMap[work.id] || work.image;
            return (
              <div 
                key={work.id}
                className="group relative overflow-hidden rounded-sm bg-card border border-border/50 hover:border-primary/50 transition-all duration-500"
              >
                <div className="aspect-[2/3] overflow-hidden">
                  <img 
                    src={image}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                  <p className="text-primary text-xs font-body tracking-wide uppercase mb-1">
                    {work.category}
                  </p>
                  <h3 className="font-display text-lg text-foreground">
                    {work.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-body">
                    {work.year}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DesignSection;
