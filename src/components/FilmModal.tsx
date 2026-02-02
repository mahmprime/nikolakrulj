import { Film } from '@/data/films';
import { X, ExternalLink, Award, Calendar, Film as FilmIcon, Globe, Clock, Ratio, Palette } from 'lucide-react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';

// Import poster images
import posterEchoes from '@/assets/9d28374f46-poster.webp';
import posterLastframe from '@/assets/15adebf2a6-poster.webp';
import posterBeneath from '@/assets/afaaff8611-poster.webp';
import posterFragments from '@/assets/hammer.webp';
import posterCitylights from '@/assets/poster-citylights.jpg';
import posterWater from '@/assets/poster-water.jpg';

const posterMap: Record<string, string> = {
  'echoes-of-silence': posterEchoes,
  'the-last-frame': posterLastframe,
  'beneath-the-surface': posterBeneath,
  'fragments': posterFragments,
  'city-lights-dim': posterCitylights,
  'the-weight-of-water': posterWater,
};

interface FilmModalProps {
  film: Film | null;
  isOpen: boolean;
  onClose: () => void;
}

const FilmModal = ({ film, isOpen, onClose }: FilmModalProps) => {
  if (!film) return null;

  const poster = posterMap[film.id] || film.poster;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-card border-border p-0">
        {/* Close Button */}
        <DialogClose className="absolute right-4 top-4 z-50 p-2 rounded-sm bg-background/80 hover:bg-background transition-colors">
          <X className="w-5 h-5" />
        </DialogClose>

        <div className="grid md:grid-cols-[300px_1fr] gap-0">
          {/* Poster Column */}
          <div className="relative bg-charcoal">
            <img 
              src={poster}
              alt={film.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent md:hidden" />
          </div>

          {/* Content Column */}
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-primary text-sm font-body mb-2">
                <FilmIcon className="w-4 h-4" />
                <span>{film.role}</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-2">
                {film.title}
              </h2>
              <p className="text-muted-foreground font-body">
                Directed by {film.director} • {film.year}
              </p>
            </div>

            {/* Trailer */}
            {film.trailer && (
              <div className="mb-8">
                <div className="aspect-video bg-charcoal rounded-sm overflow-hidden">
                  <iframe
                    src={film.trailer}
                    title={`${film.title} Trailer`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Synopsis */}
            <div className="mb-8">
              <h3 className="font-display text-lg text-foreground mb-3">Synopsis</h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {film.synopsis}
              </p>
            </div>

            {/* Technical Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">{film.runtime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Ratio className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">{film.aspectRatio}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Palette className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">{film.color}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">{film.country}</span>
              </div>
            </div>

            {/* Awards */}
            {film.awards.length > 0 && (
              <div className="mb-8">
                <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Awards
                </h3>
                <div className="space-y-2">
                  {film.awards.map((award, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 bg-charcoal rounded-sm border border-border/50"
                    >
                      <div>
                        <p className="text-foreground font-body font-medium">{award.award}</p>
                        <p className="text-muted-foreground text-sm">{award.festival}</p>
                      </div>
                      <span className="text-primary font-body">{award.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Festival Selections */}
            {film.festivals.length > 0 && (
              <div className="mb-8">
                <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Festival Selections
                </h3>
                <div className="flex flex-wrap gap-2">
                  {film.festivals.map((festival, index) => (
                    <span 
                      key={index}
                      className={`px-3 py-1.5 rounded-sm text-sm font-body border ${
                        festival.status === 'Winner' 
                          ? 'bg-primary/20 border-primary text-primary' 
                          : 'bg-charcoal border-border text-muted-foreground'
                      }`}
                    >
                      {festival.name} • {festival.status}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* IMDb Link */}
            {film.imdbLink && (
              <a
                href={film.imdbLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-body font-medium hover:glow-gold transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                View on IMDb
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FilmModal;
