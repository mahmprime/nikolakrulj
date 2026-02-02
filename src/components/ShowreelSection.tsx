import { Play } from 'lucide-react';

const ShowreelSection = () => {
  return (
    <section id="showreel" className="py-24 bg-charcoal film-grain">
      <div className="container-cinematic">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
            Showreel
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Watch My Work
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            A curated collection of my best editing work across various genres and formats.
          </p>
        </div>

        {/* Video Player */}
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-video bg-background rounded-sm overflow-hidden glow-gold-subtle">
            {/* Video Embed Placeholder */}
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Showreel"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            
            {/* Decorative Frame */}
            <div className="absolute inset-0 border border-primary/10 pointer-events-none" />
          </div>

          {/* Caption */}
          <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground font-body text-sm">
            <Play className="w-4 h-4 text-primary" />
            <span>Editing Showreel 2024 • 3:45</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowreelSection;
