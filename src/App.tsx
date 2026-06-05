import { memo, useCallback, useState, type ChangeEvent } from 'react';

type ChildProps = {
  onIncrement: () => void;
};

function BeforeChild({ onIncrement }: ChildProps) {
  console.log('Before Child 컴포넌트 렌더링됨! 🚨');

  return (
    <section className="rounded-lg border border-red-200 bg-red-50 p-5">
      <h2 className="text-lg font-bold text-red-700">최적화 전 Child</h2>
      <p className="mt-2 text-sm text-slate-700">
        부모가 리렌더링될 때마다 새 increment 함수가 만들어져서 Child도 함께
        리렌더링됩니다.
      </p>
      <button
        type="button"
        onClick={onIncrement}
        className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
      >
        count + 1
      </button>
    </section>
  );
}

const AfterChild = memo(function AfterChild({ onIncrement }: ChildProps) {
  console.log('After Child 컴포넌트 렌더링됨! 🚨');

  return (
    <section className="rounded-lg border border-emerald-200 bg-emerald-50 p-5">
      <h2 className="text-lg font-bold text-emerald-700">최적화 후 Child</h2>
      <p className="mt-2 text-sm text-slate-700">
        React.memo와 useCallback 덕분에 text만 바뀔 때는 Child가 다시
        렌더링되지 않습니다.
      </p>
      <button
        type="button"
        onClick={onIncrement}
        className="mt-4 rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        count + 1
      </button>
    </section>
  );
});

function BeforeParent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-950">최적화 전</h1>
      <div className="mt-4 space-y-3">
        <p className="text-sm font-medium text-slate-700">count: {count}</p>
        <label className="block text-sm font-medium text-slate-700">
          text
          <input
            value={text}
            onChange={onChange}
            placeholder="여기에 입력해 보세요"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-red-500"
          />
        </label>
      </div>
      <div className="mt-5">
        <BeforeChild onIncrement={increment} />
      </div>
    </article>
  );
}

function AfterParent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const increment = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-950">최적화 후</h1>
      <div className="mt-4 space-y-3">
        <p className="text-sm font-medium text-slate-700">count: {count}</p>
        <label className="block text-sm font-medium text-slate-700">
          text
          <input
            value={text}
            onChange={onChange}
            placeholder="여기에 입력해 보세요"
            className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none focus:border-emerald-500"
          />
        </label>
      </div>
      <div className="mt-5">
        <AfterChild onIncrement={increment} />
      </div>
    </article>
  );
}

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-950">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <h1 className="text-3xl font-black">useCallback + React.memo 실습</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700">
            브라우저 개발자 도구의 Console을 열고 양쪽 입력창에 글자를 입력해
            보세요. 왼쪽은 text만 바뀌어도 Child 로그가 계속 찍히고, 오른쪽은
            text 입력만으로는 Child 로그가 다시 찍히지 않습니다.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <BeforeParent />
          <AfterParent />
        </div>
      </div>
    </main>
  );
}

export default App;
