import { useKundali } from '../context/KundaliContext';

/** Each choice is written in its own script, so either reader can find it. */
export default function LanguageToggle() {
  const { lang, setLang } = useKundali();
  return (
    <div role="group" aria-label="भाषा" className="inline-flex rounded-xl border border-gray-300 bg-white p-1" data-no-translate="">
      {([['hi', 'हिन्दी'], ['en', 'English']] as const).map(([id, label]) => (
        <button key={id} type="button" lang={id} aria-pressed={lang === id} onClick={() => setLang(id)}
          className={`min-h-9 px-3 rounded-lg text-sm font-semibold ${lang === id ? 'bg-rose-800 text-white' : 'text-gray-800'}`}>
          {label}
        </button>
      ))}
    </div>
  );
}
