import { Mail, ExternalLink } from 'lucide-react';

const socialLinks = [
  { label: 'IMDb', url: 'https://www.imdb.com/name/nm9126872/' },
  { label: 'YouTube', url: 'https://www.youtube.com/@NKRulj' },
  { label: 'Instagram', url: 'https://www.instagram.com/_krulj/' },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-charcoal film-grain">
      <div className="container-cinematic">
        <div className="max-w-2xl mx-auto text-center">
          {/* Section Header */}
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
            Get in Touch
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
            Let's Create
            <span className="text-gradient-gold block">Together</span>
          </h2>
          <p className="text-muted-foreground font-body mb-10 max-w-lg mx-auto">
            Available for feature films, documentaries, commercial projects, and collaborations. 
            Let's discuss your next story.
          </p>

          {/* Email */}
          <a
            href="mailto:nkrulj@hotmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-body font-medium text-lg hover:glow-gold transition-all duration-300 mb-12"
          >
            <Mail className="w-5 h-5" />
            nkrulj@hotmail.com
          </a>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-body"
              >
                {link.label}
                <ExternalLink className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
