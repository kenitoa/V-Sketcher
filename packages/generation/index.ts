export const MODEL = 'sd14-portrait-r4-v1';
export const BASE = '133a221b8aa7292a167afc5127cb63fb5005638b';
export const ADAPTER = 'd1b3253c419b929890c10fa656d7ee521cfe60e2d2cc37730e1d5e5ad22f2a25';
export const COMPARISON_MODEL = 'sd14-portrait-r8-v1';
export const COMPARISON_ADAPTER = '9974292a83fdfa3ba0df7c56fe67c512e62af071a69c7ee72e83100de0b14e4e';
export const ARTWORK_MODEL = 'stable-diffusion-v1-5';
export const ARTWORK_REVISION = '451f4fe16113bff5a5d2269ed5ad43b0592e9a14';
export const ARTWORK_WEIGHTS_SHA = '6ce0161689b3853acaa03779ec93eafe75a02f4ced659bee03f50797806fa2fa';
export const ARTWORK_WEIGHTS_BYTES = 4265146304;
export const EXAMPLE = '짧은 검은 머리, 갈색 눈, 파란 재킷, 안경';
export const RECIPE = {
  promptVersion: 'ko-appearance-v1',
  sampler: 'DDIM',
  steps: 20,
  guidance: 7.5,
  resolution: 512,
} as const;
export const ARTWORK_RECIPE = { ...RECIPE, sampler: 'Euler' } as const;
export interface GenerationReceipt {
  recipe?: typeof RECIPE | typeof ARTWORK_RECIPE;
  requestId: string;
  previousRequestId: string | null;
  candidateId: string;
  seed: number;
  prompt: string;
  conditioning: string;
  model: string;
  baseRevision: string;
  adapterSha: string | null;
  weightsSha?: string;
  pngSha: string;
  createdAt: string;
  adoptedRevision: number;
}
export interface Candidate {
  model: string;
  id: string;
  requestId: string;
  prompt: string;
  seed: number;
  thumbnail: string;
}
export interface GenerationView {
  available: boolean;
  artwork?: { ready: boolean };
  research?: boolean;
  running: boolean;
  phase: string;
  error: string | null;
  index: number;
  step: number;
  filtered: number;
  candidates: Candidate[];
  selected: string | null;
  requestId: string | null;
}
export interface RightsEntry {
  receipt: string;
  sha: string;
  expires: string;
  status: 'active' | 'expired' | 'withdrawn';
}
export interface GenerationBridge {
  rights(
    action: 'list' | 'grant' | 'withdraw',
    args?: unknown,
  ): Promise<{ entries: RightsEntry[]; hasMore?: boolean; error?: string }>;
  view(): Promise<GenerationView>;
  action(action: string, args?: unknown): Promise<{ view: GenerationView; error?: string }>;
}
const colors: Record<string, string> = {
  검정: 'black',
  검은: 'black',
  검은색: 'black',
  검정색: 'black',
  갈색: 'brown',
  금발: 'blond',
  금색: 'blond',
  빨강: 'red',
  빨간: 'red',
  빨간색: 'red',
  분홍: 'pink',
  분홍색: 'pink',
  은색: 'silver',
  주황: 'orange',
  주황색: 'orange',
  파랑: 'blue',
  파란: 'blue',
  파란색: 'blue',
  하늘색: 'sky-blue',
  흰: 'white',
  흰색: 'white',
  하얀: 'white',
  보라: 'purple',
  보라색: 'purple',
  회색: 'gray',
  청록: 'teal',
  초록: 'green',
  초록색: 'green',
  녹색: 'green',
  노랑: 'yellow',
  노란: 'yellow',
  남색: 'navy',
  베이지: 'beige',
  카키: 'khaki',
  크림색: 'cream',
  민트: 'mint',
  황토색: 'ochre',
  연두: 'light-green',
  먹색: 'charcoal',
  연보라: 'lavender',
  연파랑: 'light-blue',
};
const lengths: Record<string, string> = {
  짧은: 'short',
  단발: 'bobbed',
  긴: 'long',
  묶은: 'tied-back',
  땋은: 'braided',
};
const clothes: Record<string, string> = {
  재킷: 'jacket',
  자켓: 'jacket',
  코트: 'coat',
  셔츠: 'shirt',
  티셔츠: 'T-shirt',
  후드: 'hoodie',
  블라우스: 'blouse',
  조끼: 'vest',
  민소매: 'tank-top',
  상의: 'top',
  터틀넥: 'turtleneck',
  멜빵바지: 'overalls',
  카디건: 'cardigan',
  앞치마: 'apron',
  스웨터: 'sweater',
  정장: 'suit',
  원피스: 'dress',
  겉옷: 'outerwear',
  의상: 'costume',
};
const extras: Record<string, string> = {
  안경: 'glasses',
  목걸이: 'necklace',
  귀걸이: 'earrings',
  리본: 'ribbon',
  넥타이: 'tie',
  모자: 'hat',
  머리꽃: 'hair-flower',
  초커: 'choker',
  선글라스: 'sunglasses',
  헤드폰: 'headphones',
  목도리: 'scarf',
  없음: 'no accessories',
};
const alternatives = (words: Record<string, string>) =>
  Object.keys(words)
    .sort((a, b) => b.length - a.length)
    .join('|');
const color = alternatives(colors),
  length = alternatives(lengths);
const hair = new RegExp(
  '^(?:(' + length + ')\\s*)?(?:(' + color + ')\\s*)?(?:(' + length + ')\\s*)?(?:머리카락|머리)',
);
const eyes = new RegExp('^(' + color + ')\\s*(?:눈동자|눈)');
const garment = new RegExp('^(?:(' + color + ')\\s*)?(' + alternatives(clothes) + ')');
const accessory = new RegExp('^(?:액세서리\\s*)?(' + alternatives(extras) + ')');
const framing = /^(?:셀 채색|정면에 가까운|정면|상반신|캐릭터|한 명|한명|그리고|착용한|입은|쓰고|쓴|가진|그려주세요|그려줘|으로|이며|이고|에|와|과|의|을|를|은|는|로|[.,，·\s]+)/;
export class UnsupportedClause extends Error {
  constructor(readonly clause: string) {
    super('E_GEN_UNSUPPORTED');
  }
}
export const vocabulary = {
  '머리 길이': Object.keys(lengths),
  색: [
    ...new Set(
      Object.keys(colors).filter(
        (key, i, keys) => keys.findIndex((other) => colors[other] === colors[key]) === i,
      ),
    ),
  ],
  상의: Object.keys(clothes),
  액세서리: Object.keys(extras),
};
export function describe(raw: unknown): string {
  if (typeof raw !== 'string' || !raw.trim() || [...raw].length > 200 || /[\x00-\x1f]/.test(raw))
    throw Error('E_GEN_PROMPT');
  const normalized = raw.normalize('NFC').trim();
  let rest = normalized;
  const attrs = new Map<string, string>();
  function add(key: string, value: string | undefined) {
    if (!value) return;
    if (attrs.has(key) && attrs.get(key) !== value) throw Error('E_GEN_CONFLICT');
    attrs.set(key, value);
  }
  while (rest) {
    const h = hair.exec(rest),
      e = eyes.exec(rest),
      g = garment.exec(rest),
      a = accessory.exec(rest);
    let consumed: string;
    if (h && (h[1] || h[2] || h[3])) {
      add('length', lengths[h[1] ?? '']);
      add('length', lengths[h[3] ?? '']);
      add('hair', colors[h[2] ?? '']);
      consumed = h[0];
    } else if (e) {
      add('eyes', colors[e[1]!]);
      consumed = e[0];
    } else if (g) {
      add('garment', clothes[g[2]!]);
      add('fabric', colors[g[1] ?? '']);
      consumed = g[0];
    } else if (rest.startsWith('둥글게 부푼 곱슬머리')) {
      add('hairStyle', 'voluminous curly hair');
      consumed = '둥글게 부푼 곱슬머리';
    } else if (a) {
      add('accessory', extras[a[1]!]);
      consumed = a[0];
    } else {
      const join = framing.exec(rest);
      if (!join) {
        const offset = normalized.length - rest.length;
        const prev =
          normalized
            .slice(0, offset)
            .split(/[,，·.]/)
            .at(-1) || '';
        throw new UnsupportedClause((prev + rest.split(/[,，·.]/, 1)[0]).trim());
      }
      consumed = join[0];
    }
    rest = rest.slice(consumed.length).trimStart();
  }
  if (!attrs.size) throw Error('E_GEN_PROMPT');
  const top = [attrs.get('fabric'), attrs.get('garment')].filter(Boolean).join(' ');
  const details = [
    attrs.has('hair') || attrs.has('length')
      ? [attrs.get('length'), attrs.get('hair'), 'hair'].filter(Boolean).join(' ')
      : '',
    attrs.get('hairStyle'),
    attrs.has('eyes') ? attrs.get('eyes') + ' eyes' : '',
    attrs.get('accessory'),
  ].filter(Boolean);
  return (
    'One waist-up character' +
    (top ? ' wearing a ' + top : '') +
    (details.length ? ', ' + details.join(', ') : '') +
    '. Facing the viewer, both shoulders in frame, proportionate face with a defined nose and visible lips. Detailed cel-shaded illustration, clean line art, plain background.'
  );
}
