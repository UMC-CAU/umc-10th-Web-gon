import { useMemo, useState, type ChangeEvent } from 'react';

function findPrimes(max: number, label: string) {
  console.time(`${label} findPrimes 연산 시간`);

  if (max < 2) {
    console.timeEnd(`${label} findPrimes 연산 시간`);
    return [];
  }

  const isPrime = Array.from({ length: max + 1 }, () => true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let number = 2; number * number <= max; number += 1) {
    if (!isPrime[number]) {
      continue;
    }

    for (let multiple = number * number; multiple <= max; multiple += number) {
      isPrime[multiple] = false;
    }
  }

  const primes = [];

  for (let number = 2; number <= max; number += 1) {
    if (isPrime[number]) {
      primes.push(number);
    }
  }

  console.timeEnd(`${label} findPrimes 연산 시간`);
  return primes;
}

function PrimeResult({ primes, text }: { primes: number[]; text: string }) {
  return (
    <section className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-sm font-bold text-slate-800">
          찾은 소수 개수: {primes.length.toLocaleString()}개
        </p>
        <p className="text-sm text-slate-600">
          현재 텍스트 입력값: {text || '(비어 있음)'}
        </p>
      </div>

      <div className="mt-4 flex max-h-80 flex-wrap gap-2 overflow-y-auto rounded-md bg-white p-4 text-sm leading-6 text-slate-800">
        {primes.length > 0 ? (
          primes.map((prime) => (
            <span
              key={prime}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1"
            >
              {prime}
            </span>
          ))
        ) : (
          <p className="text-slate-500">2 이상의 숫자를 입력해 주세요.</p>
        )}
      </div>
    </section>
  );
}

function BeforeUseMemoPanel() {
  console.log('최적화 전 컴포넌트 리렌더링 됨!');

  const [limit, setLimit] = useState(0);
  const [text, setText] = useState('');

  const primes = findPrimes(limit, '최적화 전');

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextLimit = Number(event.target.value);
    setLimit(Number.isNaN(nextLimit) ? 0 : nextLimit);
  };

  const handleTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  return (
    <article className="rounded-lg border border-red-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-black text-red-700">최적화 전</h2>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        useMemo 없이 렌더링마다 findPrimes가 바로 실행됩니다. text만 바뀌어도
        소수 계산이 다시 돌아갑니다.
      </p>

      <div className="mt-6 grid gap-4">
        <label className="block text-sm font-semibold text-slate-700">
          소수 찾기 최댓값 입력
          <input
            type="number"
            min={0}
            value={limit}
            onChange={handleLimitChange}
            placeholder="예: 1000000"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-red-500"
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          무관한 텍스트 입력 테스트
          <input
            type="text"
            value={text}
            onChange={handleTextChange}
            placeholder="여기에 입력하면 계산이 다시 실행됩니다"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-red-500"
          />
        </label>
      </div>

      <PrimeResult primes={primes} text={text} />
    </article>
  );
}

function AfterUseMemoPanel() {
  console.log('최적화 후 컴포넌트 리렌더링 됨!');

  const [limit, setLimit] = useState(0);
  const [text, setText] = useState('');

  const primes = useMemo(() => {
    return findPrimes(limit, '최적화 후');
  }, [limit]);

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextLimit = Number(event.target.value);
    setLimit(Number.isNaN(nextLimit) ? 0 : nextLimit);
  };

  const handleTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  return (
    <article className="rounded-lg border border-emerald-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-black text-emerald-700">최적화 후</h2>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        useMemo가 findPrimes 결과를 캐싱합니다. text만 바뀔 때는 이전 소수
        배열을 재사용합니다.
      </p>

      <div className="mt-6 grid gap-4">
        <label className="block text-sm font-semibold text-slate-700">
          소수 찾기 최댓값 입력
          <input
            type="number"
            min={0}
            value={limit}
            onChange={handleLimitChange}
            placeholder="예: 1000000"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-500"
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          무관한 텍스트 입력 테스트
          <input
            type="text"
            value={text}
            onChange={handleTextChange}
            placeholder="여기에 입력해도 계산은 재실행되지 않습니다"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-500"
          />
        </label>
      </div>

      <PrimeResult primes={primes} text={text} />
    </article>
  );
}

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <h1 className="text-3xl font-black">
            useMemo를 활용한 소수 찾기 최적화 실습
          </h1>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-700">
            개발자 도구 Console을 열고 양쪽 패널의 입력창을 비교해 보세요.
            왼쪽은 text 입력 때마다 소수 계산 로그가 찍히고, 오른쪽은 limit이
            바뀔 때만 소수 계산 로그가 찍힙니다.
          </p>
        </header>

        <div className="grid gap-6 xl:grid-cols-2">
          <BeforeUseMemoPanel />
          <AfterUseMemoPanel />
        </div>
      </div>
    </main>
  );
}

export default App;

/*
실습 가이드라인

1. 최적화 전(useMemo 제거 시):
   왼쪽 패널은 const primes = findPrimes(limit, '최적화 전'); 형태입니다.
   두 번째 Input(텍스트창)에 타이핑을 할 때마다 limit 값과 상관없이 무거운
   소수 찾기 연산이 계속 돌아가서 키보드 입력이 엄청나게 버벅이는 것을 확인할
   수 있습니다.

2. 최적화 후(useMemo 적용 시):
   오른쪽 패널은 const primes = useMemo(() => findPrimes(limit, '최적화 후'), [limit]);
   형태입니다. 두 번째 Input에 아무리 빨리 타이핑을 해도, limit 값이 변하지
   않았으므로 캐싱된 소수 배열을 즉시 반환하여 앱이 부드럽게 작동합니다.
*/
