import { useCallback, useEffect, useMemo, useState } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieModal from './components/MovieModal';
import SearchForm, { type SearchFilters } from './components/SearchForm';
import MovieDetail from './pages/MovieDetail';
import type { Movie } from './components/MovieCard';

type TmdbMovie = {
  id: number;
  title: string;
  original_title: string;
  poster_path: string | null;
  vote_average: number;
  vote_count: number;
  release_date: string;
  overview: string;
  popularity: number;
  adult: boolean;
};

type TmdbMovieResponse = {
  results: TmdbMovie[];
};

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const TMDB_READ_ACCESS_TOKEN = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN as
  | string
  | undefined;

const toMovie = (movie: TmdbMovie): Movie => ({
  id: movie.id,
  title: movie.title,
  originalTitle: movie.original_title,
  posterPath: movie.poster_path ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}` : '',
  voteAverage: movie.vote_average,
  voteCount: movie.vote_count,
  releaseDate: movie.release_date,
  overview: movie.overview || '등록된 줄거리가 없습니다.',
  popularity: movie.popularity,
  adult: movie.adult,
});

const fetchTmdbMovies = async (filters: SearchFilters): Promise<Movie[]> => {
  if (!TMDB_READ_ACCESS_TOKEN) {
    throw new Error(
      'TMDB 읽기 액세스 토큰이 없습니다. .env.local 파일에 VITE_TMDB_READ_ACCESS_TOKEN을 추가해주세요.'
    );
  }

  const trimmedQuery = filters.query.trim();
  const endpoint = trimmedQuery ? '/search/movie' : '/movie/popular';
  const searchParams = new URLSearchParams({
    language: filters.language,
    page: '1',
  });

  if (trimmedQuery) {
    searchParams.set('query', trimmedQuery);
    searchParams.set('include_adult', String(filters.includeAdult));
  }

  const response = await fetch(`${TMDB_BASE_URL}${endpoint}?${searchParams.toString()}`, {
    headers: {
      Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
      'Content-Type': 'application/json;charset=utf-8',
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB 영화 목록을 불러오지 못했습니다. status: ${response.status}`);
  }

  const data = (await response.json()) as TmdbMovieResponse;

  return data.results.map(toMovie).filter((movie) => filters.includeAdult || !movie.adult);
};

const initialFilters: SearchFilters = {
  query: '코난',
  includeAdult: false,
  language: 'ko-KR',
};

function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // useMemo는 옵션 객체의 참조를 고정해 useEffect 의존성 비교에서 매번 다른 객체로 판단되는 문제를 막습니다.
  const movieSearchParams = useMemo(
    () => ({
      query: filters.query,
      includeAdult: filters.includeAdult,
      language: filters.language,
    }),
    [filters.query, filters.includeAdult, filters.language]
  );

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const result = await fetchTmdbMovies(movieSearchParams);

        if (isMounted) {
          setMovies(result);
        }
      } catch (error) {
        if (isMounted) {
          setMovies([]);
          setErrorMessage(
            error instanceof Error ? error.message : '영화 목록을 불러오지 못했습니다.'
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, [movieSearchParams]);

  // useCallback은 SearchForm에 전달되는 함수 참조를 고정해 React.memo의 props 얕은 비교가 의미 있게 동작하게 합니다.
  const handleSearchSubmit = useCallback((nextFilters: SearchFilters) => {
    setFilters(nextFilters);
    setSelectedMovie(null);
  }, []);

  // useCallback은 MovieCard로 내려가는 클릭 핸들러 참조를 고정해 카드들이 불필요하게 다시 렌더링되는 일을 줄입니다.
  const handleMovieClick = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMovie(null);
  }, []);

  return (
    <main className="min-h-screen bg-[#12110f] text-stone-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-9 px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-5 border-b border-stone-800 pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-amber-400">
              TMDB Movie Lab
            </p>
            <h1 className="mt-3 text-4xl font-black text-stone-50 sm:text-5xl">
              오늘 볼 영화 찾기
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-stone-400">
              TMDB 영화 데이터를 기반으로 제목, 관람 옵션, 언어를 조합해 영화 목록을
              탐색해보세요.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="border border-stone-800 bg-stone-950 px-4 py-3">
              <p className="text-2xl font-black text-amber-300">{movies.length}</p>
              <p className="text-xs font-bold text-stone-500">RESULTS</p>
            </div>
            <div className="border border-stone-800 bg-stone-950 px-4 py-3">
              <p className="text-2xl font-black text-teal-300">{filters.language}</p>
              <p className="text-xs font-bold text-stone-500">LANG</p>
            </div>
            <div className="border border-stone-800 bg-stone-950 px-4 py-3">
              <p className="text-2xl font-black text-rose-300">
                {filters.includeAdult ? 'ON' : 'OFF'}
              </p>
              <p className="text-xs font-bold text-stone-500">ADULT</p>
            </div>
          </div>
        </header>

        <SearchForm onSubmit={handleSearchSubmit} initialFilters={initialFilters} />

        {errorMessage && (
          <div className="border border-rose-300/30 bg-rose-950/30 px-6 py-5 text-sm font-bold text-rose-100">
            {errorMessage}
          </div>
        )}

        {isLoading ? (
          <div className="border border-amber-400/25 bg-stone-950 px-6 py-20 text-center text-lg font-bold text-amber-200">
            TMDB 영화 목록을 불러오는 중입니다...
          </div>
        ) : (
          <MovieList movies={movies} onMovieClick={handleMovieClick} />
        )}
      </div>

      <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
    </main>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/movies/:movieId',
    element: <MovieDetail />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
