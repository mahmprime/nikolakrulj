import { allAwards, allFestivals } from '@/data/films';
import { Award, Star, Trophy } from 'lucide-react';

const AwardsSection = () => {
  return (
    <section id="awards" className="py-24 bg-charcoal film-grain">
      <div className="container-cinematic">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
            Recognition
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Awards & Festivals
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Honored to have work recognized at prestigious festivals around the world.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Awards Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="w-6 h-6 text-primary" />
              <h3 className="font-display text-2xl text-foreground">Awards</h3>
            </div>
            
            <div className="space-y-4">
              {allAwards.map((award, index) => (
                <div 
                  key={index}
                  className="group p-5 bg-card rounded-sm border border-border/50 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-4 h-4 text-primary" />
                        <span className="text-primary font-body text-sm">{award.award}</span>
                      </div>
                      <h4 className="font-display text-lg text-foreground mb-1">
                        {award.festival}
                      </h4>
                      <p className="text-muted-foreground text-sm font-body">
                        for "{award.filmTitle}"
                      </p>
                    </div>
                    <span className="text-2xl font-display text-muted-foreground/30 group-hover:text-primary/50 transition-colors">
                      {award.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Festival Selections Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Star className="w-6 h-6 text-primary" />
              <h3 className="font-display text-2xl text-foreground">Festival Selections</h3>
            </div>
            
            <div className="grid gap-3">
              {allFestivals.slice(0, 12).map((festival, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 bg-card/50 rounded-sm border border-border/30 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      festival.status === 'Winner' ? 'bg-primary' :
                      festival.status === 'Official Selection' ? 'bg-primary/60' :
                      'bg-muted-foreground/40'
                    }`} />
                    <div>
                      <p className="text-foreground font-body text-sm">{festival.name}</p>
                      <p className="text-muted-foreground text-xs">"{festival.filmTitle}"</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-body px-2 py-1 rounded-sm ${
                      festival.status === 'Winner' 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {festival.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
