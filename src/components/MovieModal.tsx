import { CalendarDays, ExternalLink, Star, TrendingUp, X } from 'lucide-react';
import type { Movie } from './MovieCard';

type MovieModalProps = {
  movie: Movie | null;
  onClose: () => void;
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

function MovieModal({ movie, onClose }: MovieModalProps) {
  if (!movie) {
    return null;
  }

  const imdbSearchUrl = `https://www.imdb.com/find?q=${encodeURIComponent(movie.title)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-8 backdrop-blur-sm">
      <article className="grid max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-amber-300/25 bg-[#15130f] shadow-[0_40px_120px_rgba(0,0,0,0.65)] md:grid-cols-[360px_1fr]">
        <div className="relative min-h-[480px] bg-stone-950">
          <img
            src={movie.posterPath || fallbackPoster}
            alt={`${movie.title} 포스터`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/30" />
          <div className="absolute bottom-5 left-5 right-5 border border-amber-300/30 bg-stone-950/90 p-4 backdrop-blur">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-amber-300">
              Selected Film
            </p>
            <p className="mt-2 text-sm font-bold leading-6 text-stone-300">
              {movie.originalTitle}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8 p-6 text-stone-100 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.24em] text-teal-300">
                Details
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
                {movie.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-11 shrink-0 items-center justify-center border border-stone-700 text-stone-300 transition hover:border-rose-300 hover:text-rose-300"
              aria-label="모달 닫기"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border border-stone-800 bg-stone-950 p-4">
              <Star className="size-5 fill-amber-300 text-amber-300" aria-hidden="true" />
              <p className="mt-3 text-2xl font-black text-amber-300">
                {movie.voteAverage.toFixed(1)}
              </p>
              <p className="text-xs font-bold text-stone-500">{movie.voteCount} 평가</p>
            </div>
            <div className="border border-stone-800 bg-stone-950 p-4">
              <CalendarDays className="size-5 text-teal-300" aria-hidden="true" />
              <p className="mt-3 text-sm font-black text-stone-200">개봉일</p>
              <p className="mt-1 text-sm text-stone-400">{formatDate(movie.releaseDate)}</p>
            </div>
            <div className="border border-stone-800 bg-stone-950 p-4">
              <TrendingUp className="size-5 text-rose-300" aria-hidden="true" />
              <p className="mt-3 text-sm font-black text-stone-200">인기도</p>
              <div className="mt-3 h-2 bg-stone-800">
                <div
                  className="h-full bg-rose-300"
                  style={{ width: `${Math.min(movie.popularity, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <section className="border-l-4 border-amber-300 pl-5">
            <h3 className="text-xl font-black">줄거리</h3>
            <p className="mt-4 text-base leading-8 text-stone-300">{movie.overview}</p>
          </section>

          <div className="mt-auto flex flex-wrap gap-3">
            <a
              href={imdbSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-amber-300 px-5 py-3 text-sm font-black text-stone-950 transition hover:bg-teal-300"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              IMDb에서 검색하기
            </a>
            <button
              type="button"
              onClick={onClose}
              className="border border-stone-700 px-5 py-3 text-sm font-black text-stone-200 transition hover:border-rose-300 hover:text-rose-300"
            >
              닫기
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default MovieModal;
