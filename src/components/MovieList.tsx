import MovieCard, { type Movie } from './MovieCard';

type MovieListProps = {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
};

function MovieList({ movies, onMovieClick }: MovieListProps) {
  if (movies.length === 0) {
    return (
      <div className="border border-stone-800 bg-stone-950 px-6 py-20 text-center">
        <p className="text-2xl font-black text-stone-200">검색 결과가 없습니다.</p>
        <p className="mt-3 text-stone-500">다른 제목이나 필터로 다시 검색해보세요.</p>
      </div>
    );
  }

  return (
    <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onMovieClick={onMovieClick} />
      ))}
    </section>
  );
}

export default MovieList;
