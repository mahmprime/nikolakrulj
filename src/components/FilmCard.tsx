import { Film } from '@/data/films';
import { Award, Film as FilmIcon } from 'lucide-react';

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

interface FilmCardProps {
  film: Film;
  onClick: () => void;
}

const FilmCard = ({ film, onClick }: FilmCardProps) => {
  const poster = posterMap[film.id] || film.poster;
  const hasAwards = film.awards.length > 0;
  const hasFestivals = film.festivals.length > 0;

  return (
    <div 
      className="film-card cursor-pointer group"
      onClick={onClick}
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={poster}
          alt={film.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Overlay */}
        <div className="film-card-overlay flex flex-col justify-end p-4">
          <p className="text-sm text-muted-foreground font-body mb-1">{film.role}</p>
          <p className="text-foreground font-body text-sm line-clamp-2">{film.synopsis}</p>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {hasAwards && (
            <div className="flex items-center gap-1 bg-primary/90 text-primary-foreground px-2 py-1 rounded-sm text-xs font-body">
              <Award className="w-3 h-3" />
              <span>Award Winner</span>
            </div>
          )}
        </div>

        {/* Film Icon Hover */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center glow-gold">
            <FilmIcon className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors">
            {film.title}
          </h3>
          <span className="text-muted-foreground font-body text-sm flex-shrink-0">
            {film.year}
          </span>
        </div>
        
        {hasFestivals && (
          <p className="text-xs text-muted-foreground font-body mt-2 line-clamp-1">
            {film.festivals[0].name}
          </p>
        )}
      </div>
    </div>
  );
};

export default FilmCard;
