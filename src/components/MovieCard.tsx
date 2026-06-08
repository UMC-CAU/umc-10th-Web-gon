import { CalendarDays, Star } from 'lucide-react';
import { memo } from 'react';

export type Movie = {
  id: number;
  title: string;
  originalTitle: string;
  posterPath: string;
  voteAverage: number;
  voteCount: number;
  releaseDate: string;
  overview: string;
  popularity: number;
  adult: boolean;
};

type MovieCardProps = {
  movie: Movie;
  onMovieClick: (movie: Movie) => void;
};

const fallbackPoster =
  'https://placehold.co/500x750/171512/fcd34d?text=NO+POSTER';

function formatDate(date: string) {
  if (!date) {
    return '개봉일 미정';
  }

  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

function MovieCard({ movie, onMovieClick }: MovieCardProps) {
  return (
    <button
      type="button"
      onClick={() => onMovieClick(movie)}
      className="group border border-stone-800 bg-stone-950 p-3 text-left transition hover:-translate-y-1 hover:border-amber-300/70 hover:bg-[#191713] focus:outline-none focus:ring-4 focus:ring-amber-300/20"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-900">
        <img
          src={movie.posterPath || fallbackPoster}
          alt={`${movie.title} 포스터`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-stone-950/90 px-3 py-2 backdrop-blur">
          <span className="inline-flex items-center gap-1 text-sm font-black text-amber-300">
            <Star className="size-4 fill-amber-300" aria-hidden="true" />
            {movie.voteAverage.toFixed(1)}
          </span>
          <span className="text-xs font-bold text-stone-400">{movie.voteCount} votes</span>
        </div>
      </div>

      <div className="space-y-3 pt-4">
        <h2 className="line-clamp-2 min-h-14 text-xl font-black leading-7 text-stone-100">
          {movie.title}
        </h2>
        <p className="flex items-center gap-2 text-sm font-bold text-teal-300">
          <CalendarDays className="size-4" aria-hidden="true" />
          {formatDate(movie.releaseDate)}
        </p>
        <p className="line-clamp-3 text-sm leading-6 text-stone-400">{movie.overview}</p>
      </div>
    </button>
  );
}

// memo는 movie와 onMovieClick의 참조가 같으면 같은 카드가 다시 그려지지 않도록 참조 동등성을 활용합니다.
export default memo(MovieCard);
