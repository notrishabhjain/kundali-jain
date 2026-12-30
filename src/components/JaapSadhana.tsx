import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { UserProfile } from '../lib/engineFacade';
import { getKarmaSadhana, type KarmaSadhana } from '../data/sadhana';
import { JAAP_STEPS, JAAP_TIMES, NAMOKAR, NAMOKAR_FACTS, PADAS, WHY_108 } from '../data/practice';
import { b, type Bi } from '../data/bi';
import { TIRTHANKARAS } from '../data/tirthankaras';
import FieldInfo from './FieldInfo';
import { Bullets, Facts, Panel, Recite, Say, Steps, Sub } from './PracticeUi';

function PracticeTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const two = (n: number) => String(n).padStart(2, '0');
  return (
    <section className="bg-white rounded-xl border border-orange-200 p-5 text-center">
      <h3 className="text-lg font-bold text-orange-900"><Say t={b('ध्यान का समय', 'Meditation timer')} /><FieldInfo field="meditation" className="ml-1.5" /></h3>
      <p className="text-4xl font-mono font-bold text-gray-900 my-6" role="timer">{two(Math.floor(seconds / 60))}:{two(seconds % 60)}</p>
      <div className="flex gap-3 justify-center">
        <button type="button" onClick={() => setRunning(!running)} className="min-h-11 px-6 rounded-lg font-bold bg-orange-700 text-white">
          <Say t={running ? b('रोकें', 'Pause') : b('आरम्भ करें', 'Start')} />
        </button>
        <button type="button" onClick={() => { setRunning(false); setSeconds(0); }} className="min-h-11 px-6 rounded-lg font-bold border border-orange-300 text-orange-900">
          <Say t={b('शून्य करें', 'Reset')} />
        </button>
      </div>
    </section>
  );
}

function DigitalMala() {
  const [count, setCount] = useState(0);
  const done = count >= 108;
  return (
    <section className="bg-white rounded-xl border border-orange-200 p-5 text-center">
      <h3 className="text-lg font-bold text-orange-900"><Say t={b('जाप माला', 'Jaap mala')} /><FieldInfo field="count108" className="ml-1.5" /></h3>
      <button type="button" onClick={() => !done && setCount(count + 1)} disabled={done}
        className={`w-28 h-28 my-4 rounded-full mx-auto flex flex-col items-center justify-center text-white ${done ? 'bg-emerald-700' : 'bg-orange-700 active:scale-95 transition-transform'}`}>
        <span className="text-3xl font-bold">{count}</span>
        <span className="text-sm">/ 108</span>
      </button>
      <p className="text-sm text-gray-800"><Say t={done ? b('आपकी एक माला पूरी हुई। अनुमोदना!', 'One mala is complete. Anumodana!') : b('हर जाप के बाद दबाएँ।', 'Tap after each recitation.')} /></p>
      {count > 0 && (
        <button type="button" onClick={() => setCount(0)} className="mt-3 min-h-11 px-4 rounded-lg border border-orange-300 text-orange-900 font-bold inline-flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /><Say t={b('फिर से', 'Again')} />
        </button>
      )}
    </section>
  );
}

function KarmaMantra({ title, note, sadhana }: { title: Bi; note: Bi; sadhana: KarmaSadhana }) {
  const m = sadhana.primaryMantra;
  return (
    <Panel title={title} field="karmaMantra" note={note}>
      <Recite>{m.text}</Recite>
      <p className="text-gray-900 leading-relaxed">{m.meaning}</p>
      <Facts rows={[[b('कितनी बार', 'How many'), `${m.count}`], [b('कब', 'When'), m.timing]]} />
      <p className="text-sm text-gray-800 leading-relaxed">{m.karmaEffect}</p>
    </Panel>
  );
}

export default function JaapSadhana({ profile, part }: { profile: UserProfile; part?: 1 | 2 }) {
  const own = getKarmaSadhana(profile.dominantKarmaEn);
  const lord = profile.currentDasha?.lord ?? '';
  const jina = TIRTHANKARAS.find((t) => t.hindi_name === profile.tirthankarAffinityHindi || t.name === profile.tirthankarAffinity);
  return (
    <div className="space-y-6">
      {part !== 2 && (
        <>
          {!part && <div className="grid md:grid-cols-2 gap-6"><DigitalMala /><PracticeTimer /></div>}

          <Panel title={b('णमोकार महामंत्र', 'Namokar mantra')} field="navkarJaap">
            <div className="grid md:grid-cols-2 gap-4">
              <div lang="pra" className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-xl leading-10 text-gray-900 font-medium">
                {[...NAMOKAR.lines, ...NAMOKAR.ending].map((l) => <p key={l}>{l}</p>)}
              </div>
              <div className="border border-gray-200 rounded-lg p-4 text-base leading-10 text-gray-800">
                {[...NAMOKAR.roman, ...NAMOKAR.endingRoman].map((l) => <p key={l}>{l}</p>)}
              </div>
            </div>
            <p className="text-gray-900 leading-relaxed"><Say t={NAMOKAR.meaning} /> <Say t={NAMOKAR.endingMeaning} /></p>
            <Bullets items={NAMOKAR_FACTS} />
          </Panel>

          <Panel title={b('पाँच पद और उनकी भावना', 'The five lines and what to dwell on')} field="navkarJaap">
            <div className="divide-y divide-gray-200">
              {PADAS.map((p) => (
                <div key={p.name.hi} className="py-3 first:pt-0 last:pb-0">
                  <Sub t={p.name} />
                  <p className="text-sm text-gray-900 leading-relaxed mt-1"><Say t={p.who} /></p>
                  <p className="text-sm text-orange-900 leading-relaxed mt-1"><Say t={p.dwell} /></p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title={b('जाप की विधि', 'How to do jaap')} field="jaapVidhi" note={JAAP_TIMES}>
            <Steps items={JAAP_STEPS} />
          </Panel>

          <Panel title={b('108 क्यों', 'Why 108')} field="count108"><p className="text-gray-900 leading-relaxed"><Say t={WHY_108} /></p></Panel>
        </>
      )}

      {part !== 1 && (
        <>
          <KarmaMantra sadhana={own} title={b('आपके मुख्य कर्म का मंत्र', 'The mantra for your main karma')}
            note={b('यह कर्मदहन व्रत का मंत्र है। इसमें इसी कर्म से रहित सिद्ध भगवान को नमस्कार है।', 'This is a mantra of the Karma-dahan vrat. It bows to the Siddhas, who are free of this very karma.')} />

          <Panel title={b('यह कर्म किससे आता है', 'What brings this karma')} field="karmaSutra"
            note={b('कारण जानकर उनसे बचना ही सबसे सीधा उपाय है।', 'Knowing the causes and avoiding them is the most direct remedy.')}>
            <Recite>{own.sutra.text}</Recite>
            <p className="text-sm font-bold text-orange-900">{own.sutra.name}</p>
            <p className="text-gray-900 leading-relaxed">{own.sutra.meaning}</p>
            <p className="text-sm text-gray-800">{own.sutra.timing}</p>
          </Panel>

          {lord && lord !== profile.dominantKarmaEn && (
            <KarmaMantra sadhana={getKarmaSadhana(lord)} title={b('इस दशा के कर्म का मंत्र', 'The mantra for this period’s karma')}
              note={b('चल रही दशा में इस कर्म पर विशेष ध्यान दें।', 'Give this karma special attention in the running period.')} />
          )}

          {jina && (
            <Panel title={b('आपके नक्षत्र से जुड़े तीर्थंकर', 'The Tirthankara linked with your star')} field="tirthankarMantra">
              <Recite>{jina.mantra}</Recite>
              <p className="text-gray-900 leading-relaxed">{`श्री ${jina.hindi_name} भगवान को नमस्कार।`}</p>
              <Facts rows={[[b('कितनी बार', 'How many'), '108'], [b('कब', 'When'), <Say t={b('सुबह देव-दर्शन के बाद', 'In the morning after darshan')} />]]} />
            </Panel>
          )}
        </>
      )}
    </div>
  );
}
