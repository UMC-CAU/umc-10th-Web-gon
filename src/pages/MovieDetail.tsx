import { Link, useParams } from 'react-router-dom';

function MovieDetail() {
  const { movieId } = useParams();

  return (
    <main className="min-h-screen bg-[#12110f] px-6 py-10 text-stone-100">
      <div className="mx-auto max-w-3xl border border-stone-800 bg-stone-950 p-8">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-amber-400">
          Movie Detail
        </p>
        <h1 className="mt-4 text-3xl font-black">영화 상세 페이지</h1>
        <p className="mt-6 text-lg text-stone-300">movieId: {movieId}</p>
        <Link
          to="/"
          className="mt-8 inline-block bg-amber-300 px-5 py-3 text-sm font-black text-stone-950"
        >
          메인으로 돌아가기
        </Link>
      </div>
    </main>
  );
}

export default MovieDetail;
