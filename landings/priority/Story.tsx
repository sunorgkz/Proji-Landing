import React, { useLayoutEffect, useRef, useState } from 'react';
import { Check, Timer } from 'lucide-react';
import type { Lang } from '../board/copy';
import { PRIORITY } from './copy';
import { STORY } from './story.copy';
import hero from './hero.webp';
import './story.css';

/**
 * История при прокрутке (скроллителлинг): экран закреплён, прокрутка ведёт сцены ролика «Скажите, что важно».
 * Остановились — сцена сама доигрывает до конца. Без движения (настройка системы), на очень низком экране и без JS сцены стоят друг под другом. ИЛЛЮСТРАЦИЯ.
 * data-at — появление, data-on / data-off — смена, data-mv="когда,на сколько строк" — переезд; всё в секундах от начала сцены.
 */

/* сколько длится сцена, с, и сколько экранов прокрутки она занимает */
export type Plan = [len: number, screens: number][];
const SCENES: Plan = [[2.4, 0.8], [1.5, 0.6], [3, 1.1], [3, 1.1], [1.9, 0.7], [2.7, 0.9], [3, 1.1]];
export const screens = (plan: Plan) => plan.reduce((n, [, s]) => n + s, 0);
/* действие занимает эту долю сцены, остальное — время посмотреть */
const ACT = 0.7;
const EASE = 'cubic-bezier(0.22,1,0.36,1)', BACK = 'cubic-bezier(.34,1.56,.64,1)';

function animate(scene: HTMLElement): Animation[] {
  const all: Animation[] = [];
  const add = (el: Element, frames: Keyframe[], at: number, dur: number, easing = EASE) => {
    const a = el.animate(frames, { delay: at * 1000, duration: dur * 1000, fill: 'both', easing });
    a.pause();
    all.push(a);
  };
  const each = (sel: string, run: (el: HTMLElement | SVGElement, i: number) => void) => scene.querySelectorAll<HTMLElement | SVGElement>(sel).forEach(run);
  each('.ps-word', el => add(el, [{ opacity: 0, transform: 'translateY(.7em)' }, { opacity: 1, transform: 'none' }], +el.dataset.at!, 0.5));
  each('.ps-pop', el => add(el, [{ opacity: 0, transform: 'scale(.94) translateY(.5em)' }, { opacity: 1, transform: 'none' }], +el.dataset.at!, 0.45));
  each('[data-on]', el => add(el, [{ opacity: 0 }, { opacity: 1 }], +el.dataset.on!, 0.2));
  each('[data-off]', el => add(el, [{ opacity: 1 }, { opacity: 0 }], +el.dataset.off!, 0.15));
  each('[data-press]', el => add(el, [{ transform: 'scale(1)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], +el.dataset.press!, 0.35));
  each('[data-mv]', el => { const [at, rows] = el.dataset.mv!.split(',').map(Number); add(el, [{ transform: 'none' }, { transform: `translateY(calc(${rows} * (100% + .5em)))` }], at, 0.8, BACK); });
  each('[data-dim]', el => add(el, [{ opacity: 1 }, { opacity: 0.3 }], +el.dataset.dim!, 0.6));
  each('[pathLength]', (el, i) => { el.style.strokeDasharray = '1'; add(el, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], i * 0.08, 0.7, 'ease-out'); });
  each('.ps-fill', el => add(el, [{ opacity: 0 }, { opacity: 1 }], 0.35, 0.45));
  return all;
}

const STILL = '(prefers-reduced-motion: reduce), (max-height: 479px)';
let ran = false;

/** Движок общий: им пользуется и /team со своими сценами (plan). */
export function useStory(lang: Lang, plan: Plan = SCENES) {
  const ref = useRef<HTMLElement>(null);
  const [still, setStill] = useState(() => matchMedia(STILL).matches);
  useLayoutEffect(() => {
    const mq = matchMedia(STILL), on = () => setStill(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || still) return;
    const scenes = [...root.querySelectorAll<HTMLElement>('.ps-scene')], total = screens(plan);
    let runs: Animation[][] = [];
    let now = -1, t = 0, frame = 0, before = 0, moved = 0, y = 0, back = false;

    const tick = (time: number) => {
      frame = 0;
      /* прячем сцены только в первом кадре: не запустится — они просто стоят друг под другом */
      if (!runs.length) { runs = scenes.map(animate); root.classList.add('is-live'); ran = true; }
      /* по часам, а не по кадрам: на медленном компьютере сцена не стоит пустой */
      const dt = Math.max(0, (time - before) / 1000), box = root.getBoundingClientRect();
      before = time;
      if (!innerHeight || box.top > innerHeight * 0.65 || box.bottom < innerHeight * 0.35) return;
      let left = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight))) * total, i = 0;
      while (i < plan.length - 1 && left >= plan[i][1]) left -= plan[i++][1];
      const len = plan[i][0];
      if (i !== now) {
        t = i > now ? 0 : len;
        now = i;
        root.dataset.scene = String(i);
        scenes.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('is-past', k < i); });
      }
      const idle = time - moved > 160;
      const want = Math.min(1, left / plan[i][1] / ACT) * len;
      t = idle ? Math.min(len, t + dt * 1.2) : t + ((back ? want : Math.max(want, t)) - t) * 0.2;
      runs[i].forEach(a => { a.currentTime = t * 1000; });
      if (!idle || t < len) frame = requestAnimationFrame(tick);
    };
    const go = () => { if (frame) return; before = performance.now(); frame = requestAnimationFrame(tick); };
    const onScroll = () => { back = scrollY < y; y = scrollY; moved = performance.now(); go(); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', go);
    /* смена языка: сцены встают сразу, иначе страница станет короче и прокрутка прыгнет */
    if (ran) tick(performance.now()); else go();
    y = scrollY;
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', go); cancelAnimationFrame(frame); runs.flat().forEach(a => a.cancel()); root.classList.remove('is-live'); };
  }, [lang, still, plan]);
  return ref;
}

/** Заголовок сцены: слова выходят по одному, *отмеченные* — цветные. */
export const Head: React.FC<{ lines: string[]; at: number[] }> = ({ lines, at }) => (
  <h3 className={lines.join(' ').split(' ').length > 5 ? 'is-long' : ''}>
    {lines.map((line, k) => {
      let hot = false, n = 0;
      return <span className="ps-line" key={line}>{line.split(' ').map((raw, i) => {
        if (raw.startsWith('*')) hot = true;
        const word = <React.Fragment key={i}><span className={`ps-word${hot ? ' is-hot' : ''}`} data-at={at[k] + n++ * 0.07}>{raw.replaceAll('*', '')}</span>{' '}</React.Fragment>;
        if (raw.endsWith('*')) hot = false;
        return word;
      })}</span>;
    })}
  </h3>
);

type Tone = 'is-high' | 'is-mid' | 'is-low' | 'is-own' | 'is-done';
const Chip: React.FC<{ tone: Tone; children: React.ReactNode } & Record<`data-${string}`, number | undefined>> = ({ tone, children, ...data }) => <b className={`ps-chip ${tone}`} {...data}>{tone === 'is-own' && <Timer aria-hidden />}{tone === 'is-done' && <Check aria-hidden />}{children}</b>;
const Row: React.FC<{ name: string; ours?: boolean; mv?: string; pop?: number; why?: string; whyAt?: number; children: React.ReactNode }> = ({ name, ours, mv, pop, why, whyAt, children }) => (
  <li className={`${ours ? 'is-ours' : ''}${pop === undefined ? '' : ' ps-pop'}`} data-mv={mv} data-at={pop}><span>{name}{why && <small data-on={whyAt}>{why}</small>}</span><span className="ps-chips">{children}</span></li>
);

export const Story: React.FC<{ lang: Lang }> = ({ lang }) => {
  const s = STORY[lang], { demo, kinds } = PRIORITY[lang];
  const [insurance, lease, sign, photos, menu] = s.rows, [high, mid, low] = demo.levels;
  const ref = useStory(lang);
  const names = kinds.items.map(k => k.name), first = (i: number) => (kinds.items[i].rows as [string, number][])[0][0];
  return (
    <section className="ps" id="how" ref={ref} key={lang} aria-labelledby="pr-story-h" style={{ ['--screens' as string]: screens(SCENES) }}>
      <h2 className="bd-sr" id="pr-story-h">{PRIORITY[lang].nav[1]}</h2>
      <div className="ps-stage">
        <div className="ps-cold" aria-hidden /><div className="ps-warm" aria-hidden />

        <div className="ps-scene is-yellow">
          <div className="ps-pile" aria-hidden><strong>{s.mine}</strong>
            <ul>{[lease, insurance, sign, photos, menu].map((name, i) => <li key={name} data-mv={i ? `1.4,${i === 1 ? 3 : -1}` : undefined} data-dim={i === 1 ? 1.6 : undefined}><span className="ps-pop" data-at={i * 0.1}>{name}<i>{s.urgent}</i></span></li>)}</ul>
            <em className="ps-pop" data-at={0.5}>{s.more}</em></div>
          <Head lines={s.h[0]} at={[0.1, 1.5]} />
        </div>

        <div className="ps-scene">
          <svg className="ps-art" viewBox="0 0 200 150" aria-hidden><path className="ps-fill" d="M22 145 C22 112 74 112 74 145z" /><circle cx="46" cy="88" r="15" fill="#071530" /><circle pathLength={1} cx="46" cy="88" r="15" /><path pathLength={1} d="M17 143 C17 108 75 108 75 143" /><path pathLength={1} d="M41 85 v.1 M51 85 v.1 M40 91 Q46 97 52 91" />
            <path className="ps-fill" d="M86 20 C106 15 168 15 184 21 C196 28 196 66 184 73 C166 79 128 78 112 76 C104 84 94 90 86 93 C90 86 91 81 90 75 C74 70 70 28 86 20z" /><path pathLength={1} d="M80 15 C100 10 162 10 178 16 C190 23 190 61 178 68 C160 74 122 73 106 71 C98 79 88 85 80 88 C84 81 85 76 84 70 C68 65 64 23 80 15z" />
            <path className="is-act" pathLength={1} d="M130 58 L130 28 M130 28 l-13 13 M130 28 l13 13" /></svg>
          <Head lines={s.h[1]} at={[0.2]} />
        </div>

        <div className="ps-scene">
          <div className="ps-ui" aria-hidden>
            <p className="ps-say ps-pop" data-at={0}>{demo.phrases[0].say}</p>
            <div className="ps-card ps-pop" data-at={0}><strong>{demo.col}</strong><ul>
              <Row name={lease} mv="2.1,1"><Chip tone="is-mid">{mid}</Chip></Row>
              <Row name={sign} mv="2.1,1"><Chip tone="is-mid">{mid}</Chip></Row>
              <Row name={insurance} ours mv="2.1,-2" why={s.whyInsurance} whyAt={1.7}><Chip tone="is-mid" data-off={1.45}>{mid}</Chip><Chip tone="is-high" data-on={1.45}>{high}</Chip></Row>
              <Row name={photos}><Chip tone="is-low">{low}</Chip></Row>
            </ul></div>
          </div>
          <Head lines={s.h[2]} at={[0.2, 1.1]} />
        </div>

        <div className="ps-scene">
          <div className="ps-ui" aria-hidden>
            <p className="ps-say ps-pop" data-at={0}>{s.wait[0]}</p>
            <div className="ps-card ps-pop" data-at={0}><strong>{demo.col}</strong><ul>
              <Row name={s.loan} ours mv="2.1,3" why={s.whyLoan} whyAt={1.6}><Chip tone="is-high" data-off={1.4}>{high}</Chip><Chip tone="is-own" data-on={1.4}>{s.wait[1]}</Chip></Row>
              <Row name={insurance} mv="2.1,-1"><Chip tone="is-high">{high}</Chip></Row>
              <Row name={lease} mv="2.1,-1"><Chip tone="is-mid">{mid}</Chip></Row>
              <Row name={sign} mv="2.1,-1"><Chip tone="is-mid">{mid}</Chip></Row>
            </ul></div>
          </div>
          <Head lines={s.h[3]} at={[0.1, 1]} />
        </div>

        <div className="ps-scene">
          <div className="ps-ui" aria-hidden><div className="ps-card is-kinds ps-pop" data-at={0}><strong>{demo.chip}</strong><ul>
            <Row name={names[0]} pop={0.2}><Chip tone="is-high">{high}</Chip><Chip tone="is-mid">{mid}</Chip></Row>
            <Row name={names[1]} pop={0.5}><Chip tone="is-high">{first(1)}</Chip></Row>
            <Row name={names[6]} pop={0.8}><Chip tone="is-own">{first(6)}</Chip></Row>
            <Row name={`${names[3]}, ${names[4]}`} pop={1.1}><Chip tone="is-mid">{s.score}</Chip></Row>
          </ul></div></div>
          <Head lines={s.h[4]} at={[0.2]} />
        </div>

        <div className="ps-scene">
          <div className="ps-ui" aria-hidden><div className="ps-card is-pick ps-pop" data-at={0}>
            <p><strong>{sign}</strong><span className="ps-chips"><Chip tone="is-high" data-off={1.4}>{high}</Chip><Chip tone="is-mid" data-on={1.4}>{mid}</Chip></span></p>
            <ul>
              <li className="ps-pop" data-at={0.2}><i className="is-high" data-off={1.3} />{high}</li>
              <li className="ps-pop" data-at={0.3}><i data-on={1.3} />{mid}<span className="ps-cursor ps-pop" data-at={0.7}>
                <svg viewBox="0 0 100 100"><path d="M20 10 L20 78 L38 62 L50 90 L64 84 L52 57 L76 56 Z" /></svg><em>{s.you}</em></span></li>
              <li className="ps-pop" data-at={0.4}>{low}</li>
            </ul>
          </div></div>
          <Head lines={s.h[5]} at={[0.1, 1.9]} />
        </div>

        <div className="ps-scene is-hero">
          <div className="ps-hero ps-pop" data-at={0}><img src={hero} alt="" loading="lazy" /></div>
          <div className="ps-ui" aria-hidden><div className="ps-card ps-pop" data-at={0}><strong>{s.team}</strong><ul>
            <Row name={insurance} why={s.people[0]} pop={0.2}><Chip tone="is-high" data-off={1.7}>{high}</Chip><Chip tone="is-done" data-on={1.7}>{s.done}</Chip></Row>
            <Row name={lease} why={s.people[1]} pop={0.4}><Chip tone="is-mid" data-off={2.3}>{mid}</Chip><Chip tone="is-done" data-on={2.3}>{s.done}</Chip></Row>
            <Row name={sign} why={s.people[2]} pop={0.6}><Chip tone="is-mid">{mid}</Chip></Row>
          </ul></div></div>
          <Head lines={s.h[6]} at={[0.4, 1.6]} />
        </div>
      </div>
    </section>
  );
};
