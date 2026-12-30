import React from 'react';
import { Act, Fill, Line, Sketch } from '../board/Sketches';
import { Person, box, circ } from '../manager/RoleViz';
import type { UseSlug } from './list';

/** ИЛЛЮСТРАЦИИ для обложек страниц /for-* и страниц функций (BRANDBOOK.md, раздел 5). Рисунки, а не снимки интерфейса. */

const YELLOW = 'var(--yellow)';
const MINT = 'var(--mint)';
const GROUND = 'M14 228C120 225 240 231 346 227';
const tick = (x: number, y: number, s = 1) => `M${x} ${y}C${x + 4 * s} ${y + 4 * s} ${x + 7 * s} ${y + 8 * s} ${x + 9 * s} ${y + 11 * s}C${x + 15 * s} ${y + 2 * s} ${x + 21 * s} ${y - 5 * s} ${x + 28 * s} ${y - 11 * s}`;
const rows = (x: number, y: number, w: number, n: number, gap = 16) =>
  Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}L${x + w - (i % 2) * 14} ${y + i * gap}`).join('');

/* ракета взлетает, двое готовят запуск */
const Startups = () => (
  <>
    <g className="sk-bob">
      <Fill d="M180 26C206 52 212 96 202 138L158 138C148 96 154 52 180 26Z" o={1.4} />
      <Line d="M180 26C206 52 212 96 202 138L158 138C148 96 154 52 180 26Z" o={0} />
      <Line d={circ(180, 82, 13)} o={1} />
      <Line d="M156 106C140 116 134 130 134 148L158 138M204 106C220 116 226 130 226 148L202 138" o={1.4} />
      <Fill d="M166 142C166 164 174 176 180 188C186 176 194 164 194 142Z" o={2} color={YELLOW} dx={0} dy={0} />
    </g>
    <Person x={66} by={226} s={0.95} o={2.4} />
    <Person x={294} by={226} s={0.95} o={2.8} tie />
    <Act d={tick(84, 108)} o={4} loop />
    <Line d={GROUND} o={3} />
  </>
);

/* люди вокруг общего сердца */
const Social = () => {
  const heart = 'M180 122C142 98 134 72 150 58C164 46 176 56 180 68C184 56 196 46 210 58C226 72 218 98 180 122Z';
  return (
    <>
      <g className="sk-bob"><Fill d={heart} o={1.6} color={YELLOW} dx={4} dy={4} /><Line d={heart} o={0} /></g>
      <Person x={62} by={226} s={0.95} o={1.6} />
      <Person x={140} by={226} s={0.85} o={2} />
      <Person x={220} by={226} s={0.85} o={2.4} />
      <Person x={298} by={226} s={0.95} o={2.8} />
      <Act d="M78 146C94 122 112 106 136 98" o={3.6} />
      <Act d="M282 146C266 122 248 106 224 98" o={3.8} />
      <Line d={GROUND} o={3} />
    </>
  );
};

/* лавка с навесом, хозяин и галочка */
const Small = () => (
  <>
    <Fill d={box(48, 100, 190, 126)} o={1.6} />
    <Line d={box(48, 100, 190, 126)} o={0} />
    <Fill d="M40 98L58 54L230 54L248 98Z" o={1.2} color={YELLOW} dx={0} dy={0} />
    <Line d="M40 98L58 54L230 54L248 98ZM92 98L98 54M144 98L144 54M196 98L190 54" o={0.6} />
    <Line d={box(66, 122, 74, 58)} o={1.6} />
    <Line d={box(164, 128, 50, 98)} o={2} />
    <Line d="M202 178L202 184" o={2.4} />
    <Person x={296} by={226} o={2.6} />
    <Act d={tick(84, 152, 1.3)} o={3.6} loop />
    <Line d={GROUND} o={3} />
  </>
);

/* отделы соединены с одной общей картиной */
const Corp = () => (
  <>
    <Fill d={box(124, 22, 112, 68)} o={1} color={MINT} dx={4} dy={4} />
    <Line d={box(124, 22, 112, 68)} o={0} />
    <Act d="M140 76L160 58L180 66L216 36" o={1.6} yellow />
    {[26, 136, 246].map((x, i) => (
      <g key={x}>
        <Act d={`M180 94C${180 - (1 - i) * 40} 112 ${x + 44} 112 ${x + 44} 134`} o={2 + i * 0.3} loop />
        <Fill d={box(x, 138, 88, 88)} o={2.4 + i * 0.3} />
        <Line d={box(x, 138, 88, 88)} o={2.2 + i * 0.3} />
        <Line d={rows(x + 14, 158, 60, 4)} o={2.8 + i * 0.3} />
      </g>
    ))}
    <Line d={GROUND} o={3} />
  </>
);

/* здание с колоннами и поручение с отметкой */
const Gov = () => (
  <>
    <Fill d="M30 92L122 40L214 92Z" o={1.2} color={MINT} dx={3} dy={3} />
    <Line d="M30 92L122 40L214 92ZM38 106L206 106" o={0} />
    <Line d="M56 106L56 202M88 106L88 202M156 106L156 202M188 106L188 202" o={0.8} />
    <Line d={box(108, 142, 28, 60)} o={1.4} />
    <Line d="M30 204L214 204M22 226L222 226L214 204" o={1.6} />
    <g className="sk-bob">
      <Fill d={box(246, 74, 88, 118)} o={2.4} />
      <Line d={box(246, 74, 88, 118)} o={2} />
      <Line d={rows(262, 98, 56, 3, 18)} o={2.6} />
      <Act d={tick(272, 168, 1.2)} o={3.4} loop />
    </g>
    <Line d={GROUND} o={3} />
  </>
);

/* эксперт и карточки его клиентов */
const Experts = () => (
  <>
    <Person x={90} by={226} s={1.4} o={0} tie />
    {[34, 98, 162].map((y, i) => (
      <g key={y}>
        <Fill d={box(196, y, 140, 48)} o={1.6 + i * 0.4} color={i === 1 ? YELLOW : undefined} dx={3} dy={3} />
        <Line d={box(196, y, 140, 48)} o={1.4 + i * 0.4} />
        <Line d={circ(220, y + 24, 11)} o={2 + i * 0.4} />
        <Line d={`M242 ${y + 18}L316 ${y + 18}M242 ${y + 32}L292 ${y + 32}`} o={2.2 + i * 0.4} />
      </g>
    ))}
    <Act d="M136 170C156 150 170 130 190 122" o={3.4} loop />
    <Line d={GROUND} o={3} />
  </>
);

/* доска: карточка переезжает к «Готово» */
const Projects = () => (
  <>
    {[20, 132, 244].map((x, i) => (
      <g key={x}>
        <Line d={box(x, 26, 96, 196)} o={i * 0.4} />
        <Line d={`M${x + 16} 46L${x + 62} 46`} o={0.8 + i * 0.4} />
      </g>
    ))}
    <Fill d={box(32, 62, 72, 42)} o={1.6} dx={0} dy={0} />
    <Fill d={box(32, 114, 72, 42)} o={1.8} dx={0} dy={0} />
    <Fill d={box(256, 62, 72, 42)} o={2.2} color={MINT} dx={0} dy={0} />
    <g className="sk-bob"><Fill d={box(144, 82, 72, 46)} o={2} color={YELLOW} dx={0} dy={0} /><Line d={box(144, 82, 72, 46)} o={1.8} /></g>
    <Act d="M188 142C206 178 244 176 282 128M268 132L283 126L288 142" o={3} loop />
    <Line d={tick(278, 82)} o={2.8} />
  </>
);

/* стопка документов и лупа над нужной строкой */
const Documents = () => (
  <>
    <Line d={box(92, 24, 140, 180)} o={0} />
    <Fill d={box(70, 40, 140, 180)} o={1.2} />
    <Line d={box(70, 40, 140, 180)} o={0.8} />
    <Line d={rows(90, 68, 100, 8, 18)} o={1.6} />
    <Fill d="M88 116L192 116L192 130L88 130Z" o={2.4} color={YELLOW} dx={0} dy={0} />
    <g className="sk-bob">
      <Fill d={circ(238, 130, 40)} o={2.6} color={MINT} dx={0} dy={0} />
      <Line d={circ(238, 130, 40)} o={2.2} />
      <Act d="M268 160C282 176 296 192 310 206" o={3} />
      <Line d={tick(224, 132)} o={3.2} />
    </g>
  </>
);

/* у каждого своя комната, общий ключ у вас */
const Access = () => (
  <>
    {[20, 134, 248].map((x, i) => (
      <g key={x}>
        <Fill d={box(x, 110, 94, 116)} o={0.8 + i * 0.4} color={i === 1 ? YELLOW : undefined} dx={0} dy={0} />
        <Line d={box(x, 110, 94, 116)} o={i * 0.4} />
        <Person x={x + 47} by={224} s={0.85} o={1.4 + i * 0.4} />
      </g>
    ))}
    <g className="sk-bob">
      <Fill d={box(152, 44, 56, 46)} o={2.6} color={MINT} dx={0} dy={0} />
      <Line d={box(152, 44, 56, 46)} o={2.2} />
      <Line d="M164 44C164 14 196 14 196 44" o={2.4} />
      <Act d="M180 60L180 74" o={3} />
    </g>
    <Act d="M150 74C112 78 80 88 68 106" o={3.2} loop />
    <Act d="M210 74C248 78 280 88 292 106" o={3.4} loop />
  </>
);

/* клиент пишет, помощник отвечает */
const Bots = () => (
  <>
    <Person x={62} by={226} o={0} />
    <Fill d={box(48, 40, 128, 58)} o={1.2} dx={3} dy={3} />
    <Line d={`${box(48, 40, 128, 58)}M78 100L70 120L100 100`} o={0.8} />
    <Line d={rows(66, 60, 90, 2, 18)} o={1.4} />
    <Fill d={box(170, 112, 122, 52)} o={2.4} color={MINT} dx={0} dy={0} />
    <Line d={`${box(170, 112, 122, 52)}M262 166L276 180L284 164`} o={2} />
    <Act d={tick(212, 138, 1.2)} o={3} loop />
    <Fill d={box(268, 182, 66, 44)} o={2.8} dx={3} dy={2} />
    <Line d={`${box(268, 182, 66, 44)}M288 200L288 206M314 200L314 206M301 180L301 170`} o={2.6} />
    <Line d={GROUND} o={3} />
  </>
);

/* календарь: идём к флажку срока */
const Forecast = () => (
  <>
    <Fill d={box(24, 40, 180, 170)} o={1} />
    <Line d={`${box(24, 40, 180, 170)}M26 80L204 80M66 30L66 54M162 30L162 54`} o={0} />
    {[0, 1, 2].flatMap(r => [0, 1, 2, 3].map(c => <Line key={`${r}${c}`} d={box(44 + c * 38, 96 + r * 36, 20, 18)} o={1.2 + r * 0.3 + c * 0.1} />))}
    <Fill d={box(158, 132, 20, 18)} o={2.6} color={YELLOW} dx={0} dy={0} />
    <Act d="M54 176C96 172 128 158 168 142C208 126 240 112 288 70" o={2.8} loop />
    <Line d="M300 70L300 210" o={2.4} />
    <Fill d="M302 72C316 64 328 80 344 72L344 104C328 112 316 96 302 104Z" o={3} color={MINT} dx={0} dy={0} />
    <Line d={GROUND} o={3} />
  </>
);

/* программы вокруг одной общей */
const Integrations = () => (
  <>
    {([[24, 24], [266, 24], [24, 152], [266, 152]] as const).map(([x, y], i) => (
      <g key={`${x}${y}`}>
        <Act d={`M${x < 100 ? 98 : 262} ${y + 32}C${x < 100 ? 124 : 236} ${y + 32} ${x < 100 ? 126 : 234} ${y < 100 ? 104 : 142} ${x < 100 ? 138 : 222} ${y < 100 ? 108 : 138}`} o={2 + i * 0.3} loop />
        <Fill d={box(x, y, 70, 62)} o={1 + i * 0.3} color={i % 3 === 0 ? MINT : undefined} dx={3} dy={3} />
        <Line d={box(x, y, 70, 62)} o={0.8 + i * 0.3} />
        <Line d={rows(x + 14, y + 20, 44, 2)} o={1.4 + i * 0.3} />
      </g>
    ))}
    <g className="sk-bob">
      <Fill d={circ(180, 122, 42)} o={0.8} color={YELLOW} dx={0} dy={0} />
      <Line d={circ(180, 122, 42)} o={0} />
      <Line d={tick(163, 126, 1.25)} o={3} />
    </g>
  </>
);

const SCENES: Record<UseSlug, React.FC> = {
  'for-startups': Startups, 'for-social-development': Social, 'for-small-business': Small,
  'for-corporations': Corp, 'for-government': Gov, 'for-experts': Experts,
  projects: Projects, documents: Documents, 'team-access': Access, 'client-bots': Bots, forecast: Forecast, integrations: Integrations,
};

export const UseViz: React.FC<{ slug: UseSlug }> = ({ slug }) => {
  const Scene = SCENES[slug];
  return <Sketch w={360} h={240}><Scene /></Sketch>;
};
