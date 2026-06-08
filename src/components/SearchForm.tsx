import { Film, Globe2, Search, SlidersHorizontal } from 'lucide-react';
import { memo, useState, type FormEvent } from 'react';

export type Language = 'ko-KR' | 'en-US' | 'ja-JP';

export type SearchFilters = {
  query: string;
  includeAdult: boolean;
  language: Language;
};

type SearchFormProps = {
  initialFilters: SearchFilters;
  onSubmit: (filters: SearchFilters) => void;
};

function SearchForm({ initialFilters, onSubmit }: SearchFormProps) {
  const [query, setQuery] = useState(initialFilters.query);
  const [includeAdult, setIncludeAdult] = useState(initialFilters.includeAdult);
  const [language, setLanguage] = useState<Language>(initialFilters.language);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSubmit({
      query,
      includeAdult,
      language,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 border border-stone-800 bg-stone-950 p-4 shadow-[0_28px_80px_rgba(0,0,0,0.35)] lg:grid-cols-[1.4fr_0.9fr_0.8fr_auto]"
    >
      <label className="group flex min-h-20 items-center gap-4 border border-stone-800 bg-[#171512] px-4 transition focus-within:border-amber-400">
        <Film className="size-6 text-amber-300" aria-hidden="true" />
        <span className="sr-only">영화 제목</span>
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="영화 제목을 입력하세요"
          className="w-full bg-transparent text-lg font-bold text-stone-100 outline-none placeholder:text-stone-600"
        />
      </label>

      <label className="flex min-h-20 cursor-pointer items-center justify-between gap-4 border border-stone-800 bg-[#171512] px-4">
        <span className="flex items-center gap-3 text-sm font-black uppercase text-stone-300">
          <SlidersHorizontal className="size-5 text-rose-300" aria-hidden="true" />
          성인 콘텐츠
        </span>
        <input
          type="checkbox"
          checked={includeAdult}
          onChange={(event) => setIncludeAdult(event.target.checked)}
          className="size-5 accent-rose-400"
        />
      </label>

      <label className="flex min-h-20 items-center gap-4 border border-stone-800 bg-[#171512] px-4">
        <Globe2 className="size-6 text-teal-300" aria-hidden="true" />
        <span className="sr-only">언어</span>
        <select
          value={language}
          onChange={(event) => setLanguage(event.target.value as Language)}
          className="w-full bg-transparent text-base font-black text-stone-100 outline-none"
        >
          <option className="bg-stone-950" value="ko-KR">
            ko-KR
          </option>
          <option className="bg-stone-950" value="en-US">
            en-US
          </option>
          <option className="bg-stone-950" value="ja-JP">
            ja-JP
          </option>
        </select>
      </label>

      <button
        type="submit"
        className="inline-flex min-h-20 items-center justify-center gap-3 bg-amber-300 px-7 text-base font-black text-stone-950 transition hover:bg-teal-300 focus:outline-none focus:ring-4 focus:ring-amber-300/30"
      >
        <Search className="size-5" aria-hidden="true" />
        검색
      </button>
    </form>
  );
}

// memo는 props의 참조 동등성이 유지될 때 부모 리렌더링에도 SearchForm 렌더링을 건너뛰게 합니다.
export default memo(SearchForm);
