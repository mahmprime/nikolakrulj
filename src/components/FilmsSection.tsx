import { useState } from 'react';
import { films } from '@/data/films';
import FilmCard from './FilmCard';
import FilmModal from './FilmModal';
import { Film } from '@/data/films';

const FilmsSection = () => {
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);

  return (
    <section id="films" className="py-24 bg-background">
      <div className="container-cinematic">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
            Filmography
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Selected Works
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            A collection of narrative features, documentaries, and short films 
            I've had the privilege to edit and create.
          </p>
        </div>

        {/* Films Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {films.map((film) => (
            <FilmCard 
              key={film.id} 
              film={film} 
              onClick={() => setSelectedFilm(film)}
            />
          ))}
        </div>
      </div>

      {/* Film Modal */}
      <FilmModal 
        film={selectedFilm}
        isOpen={!!selectedFilm}
        onClose={() => setSelectedFilm(null)}
      />
    </section>
  );
};

export default FilmsSection;
