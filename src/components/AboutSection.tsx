import portrait from '@/assets/vvdvdvdvdv.jpg';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container-cinematic">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <img 
                src={portrait}
                alt="About Portrait"
                className="w-full aspect-[3/4] object-cover rounded-sm"
              />
              <div className="absolute -inset-4 border border-primary/20 rounded-sm -z-10" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-primary/10 -z-10" />
              
              {/* Stats Overlay */}
              <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-sm border border-border/50 glow-gold-subtle">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-display text-3xl text-primary">3+</p>
                    <p className="text-muted-foreground text-sm font-body">Years Experience</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl text-primary">10+</p>
                    <p className="text-muted-foreground text-sm font-body">Projects</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
              About
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
              The Art of
              <span className="text-gradient-gold block">Visual Storytelling</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground font-body leading-relaxed">
              <p>
                Nikola Krulj is a filmmaker and visual artist from Bosnia and Herzegovina. A student at the Academy of Arts in Banja Luka, Krulj writes, directs, and edits his own films, often taking on multiple creative roles. 
              </p>
              <p>
                His short film The Hammer (2023) earned the Public Choice Award at the Lift-Off First Time Filmmaker Festival in London and was a finalist at the SWIFF New York.
              </p>
              <p>
                In 2024, his experimental short Fly High Mono received the Best Student Film Award at the Future of Film Awards in Ohrid and screened at several international festivals including Balkan CineFest (Tirana), Urbanite Film Festival (New York), and Lastavica (Prague). Krulj's work is known for its experimental style and exploration of perception, memory, and identity. 
              </p>
              <p>
                Alongside filmmaking, he is active in graphic design and painting, with a growing international presence through exhibitions and online creative platforms.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-charcoal rounded-sm text-sm font-body text-muted-foreground border border-border/50">
                Adobe Premiere Pro
              </span>
              <span className="px-4 py-2 bg-charcoal rounded-sm text-sm font-body text-muted-foreground border border-border/50">
                DaVinci Resolve
              </span>
              <span className="px-4 py-2 bg-charcoal rounded-sm text-sm font-body text-muted-foreground border border-border/50">
                Avid Media Composer
              </span>
              <span className="px-4 py-2 bg-charcoal rounded-sm text-sm font-body text-muted-foreground border border-border/50">
                After Effects
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
