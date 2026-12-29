// ページに載せる内容はすべてこのファイルで管理する。
// 文言を変えるときは、ここを書き換えて push すれば自動で公開される。

/** "YYYY-MM" 形式の年月 */
export type YearMonth = `${number}-${number}`;

/** 線画アイコンの名前（IconSprite.astro の symbol id から "i-" を除いたもの） */
export type LineIcon =
  | 'code' | 'briefcase' | 'star' | 'flag' | 'link' | 'mic' | 'pen' | 'monitor'
  | 'users' | 'coffee' | 'trophy' | 'loop' | 'sparkles' | 'compass' | 'mail'
  | 'copy' | 'check' | 'award' | 'pin' | 'chat' | 'ball' | 'walk' | 'book' | 'game';

/** ロゴ。brandIcons にあるものはロゴ、ないものは頭文字のバッジで表示する */
export interface Brand {
  name: string;
  /** ロゴがないときに表示する頭文字 */
  mono?: string;
}

export const profile = {
  name: 'Haya',
  initials: 'H',
  title: 'フルスタックエンジニア',
  location: '東京都在住',
  bio: 'フルスタックのWebエンジニアです。要件定義・設計から運用保守までを担当し、現在は新規機能開発のリードとして、開発メンバーのマネジメントも行っています。開発以外では、メンターや採用面接、テックブログの執筆や登壇にも取り組んできました。役者・ナレーター志望から、公的機関での勤務を経て、独学でエンジニアになりました。',
  email: 'haya.earth777.dev@gmail.com',
} as const;

/** 紹介文の下に並べる、ひと目で伝えたい担当領域 */
export interface Highlight {
  label: string;
  value: string;
  text: string;
}

export const highlights: Highlight[] = [
  { label: '開発リード', value: '要件定義 〜 運用', text: 'フィードバックをもとに仕様を決め、割り振りからレビューまで担当' },
  { label: 'AI', value: '開発での活用・機能の実装', text: 'Claude Codeなどで開発し、AIのAPIを使う機能も実装' },
  { label: '採用・育成', value: '書類選考 〜 面接', text: 'カジュアル面談は10回以上。メンターや受け入れの見直しも' },
];

export interface Social extends Brand {
  url: string;
}

export const socials: Social[] = [
  { name: 'GitHub', url: 'https://github.com/Haya-earth777' },
  { name: 'X', url: 'https://x.com/Haya_earth777' },
  { name: 'Zenn', url: 'https://zenn.dev/haya_tech' },
  { name: 'Qiita', url: 'https://qiita.com/Haya_earth777', mono: 'Q' },
  { name: 'note', url: 'https://note.com/97997', mono: 'n' },
];

export type SkillRow =
  | { label: string; kind: 'chips'; items: Brand[] }
  | { label: string; kind: 'tags'; items: string[] }
  | { label: string; kind: 'certs'; items: string[] };

export const skills: SkillRow[] = [
  { label: 'バックエンド', kind: 'chips', items: [{ name: 'Ruby' }, { name: 'Ruby on Rails' }, { name: 'TypeScript' }] },
  { label: 'フロントエンド', kind: 'chips', items: [{ name: 'TypeScript' }, { name: 'JavaScript' }, { name: 'HTML' }, { name: 'CSS' }, { name: 'Sass' }, { name: 'React' }, { name: 'Next.js' }, { name: 'Tailwind CSS' }, { name: 'TanStack Query', mono: 'T' }, { name: 'TanStack Form', mono: 'T' }, { name: 'React Hook Form', mono: 'R' }, { name: 'MUI', mono: 'M' }, { name: 'nuqs', mono: 'n' }, { name: 'Jotai', mono: 'J' }, { name: 'i18next', mono: 'i' }, { name: 'Orval', mono: 'O' }, { name: 'Zod', mono: 'Z' }, { name: 'jQuery' }, { name: 'Vite' }, { name: 'Storybook' }] },
  { label: 'DB', kind: 'chips', items: [{ name: 'MySQL', mono: 'M' }, { name: 'PostgreSQL', mono: 'P' }, { name: 'Supabase' }] },
  { label: 'テスト・品質', kind: 'chips', items: [{ name: 'RSpec', mono: 'R' }, { name: 'Vitest' }, { name: 'Testing Library', mono: 'T' }, { name: 'MSW', mono: 'M' }, { name: 'Playwright', mono: 'P' }, { name: 'Autify', mono: 'A' }, { name: 'RuboCop' }, { name: 'ESLint' }, { name: 'Prettier' }, { name: 'Biome', mono: 'B' }] },
  { label: 'インフラ', kind: 'chips', items: [{ name: 'AWS' }, { name: 'Vercel' }, { name: 'GitHub Pages' }] },
  { label: '運用・監視', kind: 'chips', items: [{ name: 'New Relic' }, { name: 'Datadog' }, { name: 'Rollbar', mono: 'R' }] },
  { label: 'AI機能の実装', kind: 'chips', items: [{ name: 'Anthropic API', mono: 'A' }, { name: 'Gemini API', mono: 'G' }] },
  {
    label: 'AIツール', kind: 'chips',
    items: [{ name: 'Cursor', mono: 'C' }, { name: 'Devin', mono: 'D' }, { name: 'Claude Code' }, { name: 'Claude Design', mono: 'C' }, { name: 'Codex' }, { name: 'ChatGPT' }, { name: 'Gemini' }, { name: 'CodeRabbit', mono: 'C' }, { name: 'Orca', mono: 'O' }, { name: 'Aqua Voice', mono: 'A' }],
  },
  {
    label: '開発ツール', kind: 'chips',
    items: [{ name: 'GitHub' }, { name: 'GitHub Actions' }, { name: 'Dependabot', mono: 'D' }, { name: 'Docker' }, { name: 'Figma' }],
  },
  { label: 'マネジメント', kind: 'tags', items: ['要件定義・仕様策定', 'タスク・進捗管理', 'コードレビュー', 'メンタリング・オンボーディング', '採用（書類選考・カジュアル面談・面接）'] },
  {
    label: '資格', kind: 'certs',
    items: [
      'AWS Certified Solutions Architect – Associate',
      'AWS Certified Cloud Practitioner',
      'Ruby Association Certified Ruby Programmer Silver version 3',
    ],
  },
];

/** 文中の [[16]] のように囲んだ数字は、PC で表示されたときに 0 から数え上げる */
export interface Job {
  id: string;
  company: string;
  /** 年表のバーに出す短い名前 */
  short: string;
  role: string;
  /** 本業か副業か（年表の段と、ラベルの出し分けに使う） */
  track: 'main' | 'side';
  start: YearMonth;
  /** 在籍中なら null */
  end: YearMonth | null;
  /**
   * 年表のバーの終わり。次の本業と同じ月に切り替わったときなど、
   * end と別の月で区切りたいときだけ指定する
   */
  chartEnd?: YearMonth;
  about: string;
  /** 実績。title は太字の見出しで、流し読みでも伝わるように短く書く */
  achievements: { title: string; text: string }[];
  tech: string[];
}

/** 職歴。上から順に表示する */
export const jobs: Job[] = [
  {
    id: 'job-sec',
    company: 'セキュリティ認証SaaS企業',
    short: 'セキュリティ認証SaaS',
    role: 'フルスタックエンジニア（新規機能開発のリード）',
    track: 'main',
    start: '2025-02',
    end: null,
    about: 'ISMS認証の取得・運用を支援するSaaSの自社開発',
    achievements: [
      { title: '新規機能開発を要件定義からリード', text: 'ユーザーや社内からのフィードバックをもとに要件を整理して仕様を決め、メンバーへの開発の割り振り・進捗管理・レビューまでを担当。部門の改編に合わせて権限などをまとめて移せる機能を、約[[40]]本のPRに分けて進め、予定どおり不具合なしでリリース' },
      { title: '16万件規模の処理を1分半から5秒に短縮', text: 'タイムアウトしていた処理を改善。約7万件の一覧画面も、本番環境で25秒から6秒に。ログから重いAPIを特定し、JOINの分離や2段階クエリでSQLを改善' },
      { title: '機能の開発', text: '操作履歴、Amazon SQSを使ったエクスポートの非同期化（1万件以上を想定）、CSVでの一括登録などを、設計から運用まで一貫して開発' },
      { title: '開発の進め方の改善', text: 'アーカイブ・復元機能のリリース後に振り返り会を提案・司会し、決めたPRの分け方を次の開発で実践。リリースノートの作成と社内への告知も自動化' },
      { title: '採用・育成', text: '採用では書類選考、[[10]]回以上のカジュアル面談、一次面接を担当。メンターとして受け入れの内容も見直し、オンボーディング期間を5日から4日に短縮' },
      { title: '顧客理解・発信', text: '入社前に自社サービスのユーザーとしてISMS認証を取得した経験を活かし、社内勉強会を主催。テックブログの執筆やイベントへの登壇も' },
    ],
    tech: ['Ruby', 'Ruby on Rails', 'TypeScript', 'React', 'MySQL', 'AWS', 'RSpec', 'Vitest', 'Playwright', 'GitHub Actions', 'Datadog', 'Rollbar', 'Claude Code', 'Claude Design', 'Cursor', 'Devin', 'CodeRabbit'],
  },
  {
    id: 'job-ai',
    company: '研究支援スタートアップ',
    short: '研究支援',
    role: 'フルスタックエンジニア（業務委託）',
    track: 'side',
    start: '2026-11',
    end: null,
    about: '素材技術と企業のニーズをAIでマッチングするWebサービスの新規開発',
    achievements: [
      { title: 'エンジニア1名で開発全般を担当', text: '企画のタスク分解から設計・実装・テスト・リリースまでを担い、参画から約2か月で[[81]]本のPRをマージ、本番リリースを10回担当' },
      { title: 'AIによる下書きの作成', text: 'PDFの資料やURLをAnthropic APIで読み取り、素材の紹介ページの下書きとQ&Aを作る機能を開発。手入力だったページ作成を、下書きから始める流れに置き換えた' },
      { title: 'AIによる画像の生成', text: '資料やWebページの写真から素材の見た目を読み取り、Gemini APIで画像の候補を作る機能を開発。キャッチコピーの提案機能も追加' },
      { title: '入力画面の作り直し', text: '約[[20]]本のPRに分けて共通の土台から順に実装し、切り替え後に古い画面のコード約3,500行を削除' },
      { title: 'セキュリティ・品質', text: 'SSRF対策、レート制限、アップロードファイルの検証、個人情報の保護などを実施。テストファイルを[[75]]件追加し、脆弱性のある依存パッケージも更新' },
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zod', 'Supabase', 'PostgreSQL', 'Vercel', 'Vitest', 'Biome', 'GitHub Actions', 'Dependabot', 'Anthropic API', 'Gemini API', 'Claude Code', 'Claude Design'],
  },
  {
    id: 'job-front',
    company: '自社開発・受託開発を行うIT企業',
    short: 'セキュリティサービス',
    role: 'Webエンジニア（業務委託）',
    track: 'side',
    start: '2025-08',
    end: '2026-09',
    about: '大手企業向けセキュリティサービスの開発',
    achievements: [
      { title: '画面の開発とAPIの結合', text: 'モックAPI（MSW）で先に画面を作り、Orvalで生成した型とAPIクライアントで本番のAPIと結合。レスポンスの内容が仕様どおりかも確認。約1年2か月で[[113]]本のPRに携わる' },
      { title: 'E2Eテストを約30件から100件以上に拡充', text: 'Playwrightのテストをチームで増やし、主要な画面の動作確認を自動化' },
      { title: '一覧と詳細を並べて見られる画面', text: '表示幅をドラッグとキーボードで変えられる部品を自作し、アクセシビリティにも対応' },
      { title: '編集中の離脱防止', text: 'ブラウザ標準の離脱イベントでは検知できない「戻る」の操作でも、確認を出せる仕組みをNext.jsで実装' },
      { title: '検索・絞り込みの共通化', text: '処理を共通の部品にまとめて複数の画面に展開。検索条件はnuqsでURLと同期' },
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'TanStack Form', 'nuqs', 'Jotai', 'i18next', 'Orval', 'MSW', 'Playwright', 'Vitest', 'Testing Library', 'Storybook', 'Biome', 'GitHub Actions', 'Cursor', 'Claude'],
  },
  {
    id: 'job-hr',
    company: 'HRテック企業',
    short: 'HRテック',
    role: 'フルスタックエンジニア（業務委託）',
    track: 'side',
    start: '2025-04',
    end: '2025-06',
    about: 'スキルシートを自動作成するSaaSの機能開発',
    achievements: [
      { title: '入力フォームを全18ステップに作り直し', text: 'RailsのViewで1画面に長く並んでいたフォームを、ステップに分けてReactで作り直し、順番に入力できる形に改善' },
      { title: '入力画面の共通化', text: '似た構造の画面を共通の部品にまとめ、開発中のコードを約4,000行削減' },
      { title: 'スキルの入力欄の改修', text: 'カテゴリとサービスの2段階で選べる形に変更。データベースからAPI・画面・PDFの出力まで一貫して対応し、約3か月で大型の機能改修[[3]]件の開発を完了' },
    ],
    tech: ['Ruby on Rails', 'React', 'React Hook Form', 'MUI', 'Tailwind CSS', 'PostgreSQL', 'RSpec', 'Docker'],
  },
  {
    id: 'job-dx',
    company: 'コンサルティング企業',
    short: 'サイト制作',
    role: 'フルスタックエンジニア（業務委託）',
    track: 'side',
    start: '2023-10',
    end: '2024-03',
    about: '3名で企業サイトを制作。実装からサーバー設定、公開まで担当',
    achievements: [],
    tech: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
  },
  {
    id: 'job-lab',
    company: '研究業界向けSaaS企業',
    short: '研究業界向けSaaS',
    role: 'フルスタックエンジニア',
    track: 'main',
    start: '2023-02',
    end: '2025-02',
    chartEnd: '2025-01',
    about: '研究者向けの購買・在庫管理SaaSの開発',
    achievements: [
      { title: '機能の開発・改善', text: 'セールスやカスタマーサクセスと連携し、機能追加・UI改善・バグ修正を、要件定義から運用まで一貫して担当' },
      { title: 'インフラ・運用の改善', text: 'EC2のメモリリーク対応、Lambdaの言語バージョン移行、RDS / Glue / Athenaを使ったデータ抽出を担当' },
      { title: 'テスト・監視', text: 'AutifyによるE2Eテストの自動化と、New Relicによる監視体制の整備' },
      { title: '社内のセキュリティ・制度', text: 'ISMS認証の取得に向けて社内の統制を整備し、取得に貢献。資格手当制度の提案やCoffee Chatの推進も担当' },
    ],
    tech: ['Ruby on Rails', 'React', 'AWS', 'Autify', 'New Relic'],
  },
];

/** 年表の範囲（この年の1月から、4年分） */
export const chartStartYear = 2023;

export interface Activity {
  /** 年月（"2026-06"）か年だけ（"2024"）。表示は年ごとにまとめ、新しい順に自動で並ぶ（月は並び順にだけ使う） */
  when: YearMonth | `${number}`;
  kind: { label: string; icon: LineIcon };
  title: string;
  /** 記事やイベントのページ。一覧からリンクし、画像（OGP）をビルド時に取得して並べる */
  url?: string;
  /** 一覧に出す画像（public/ からのパス）。省くとリンク先の OGP 画像を使う。X のように取得が安定しないものは、ここで指定する */
  image?: string;
  text?: string;
}

const kinds = {
  make: { label: '制作', icon: 'monitor' },
  talk: { label: '登壇', icon: 'mic' },
  write: { label: '執筆', icon: 'pen' },
  interview: { label: '取材', icon: 'chat' },
} as const satisfies Record<string, Activity['kind']>;

export const activities: Activity[] = [
  { when: '2026', kind: kinds.make, title: '自己紹介サイトを制作', text: 'Astro・TypeScript・Tailwind CSSで構築し、GitHub ActionsでGitHub Pagesに自動デプロイ。View Transitions APIなど新しいブラウザ機能も活用', url: 'https://github.com/Haya-earth777/Haya-earth777.github.io', image: 'og.png' },
  { when: '2026-06', kind: kinds.talk, title: 'エンジニア向けの共催イベントに登壇', text: 'AI活用やフルリモートでの働き方について発表', url: 'https://note.com/secure_navi/n/n34f072153f64' },
  { when: '2026-04', kind: kinds.write, title: 'タイムアウトする画面の処理時間を約80%短縮した方法をZennで紹介', text: 'JOINの分離や不要なデータ取得の削減を、AIでの分析と検証を繰り返しながら進めた記事', url: 'https://zenn.dev/securenavi_tech/articles/ai-performance-tuning' },
  { when: '2025-06', kind: kinds.write, title: 'エンジニアが顧客理解を深める取り組みをZennで紹介', text: 'ユーザーインタビューへの同席や、商談を題材にした勉強会についての記事', url: 'https://zenn.dev/securenavi_tech/articles/36414c796b6a10' },
  { when: '2025-06', kind: kinds.write, title: 'フルリモートでのオンボーディングをZennで紹介', text: 'メンター制度や資料づくりなど、新メンバーを支える仕組みについての記事', url: 'https://zenn.dev/securenavi_tech/articles/5bd78efa406f8e' },
  { when: '2024', kind: kinds.write, title: 'Qiitaのトレンドランキングで2位', text: 'コミュニケーションをテーマにした記事が[[120]]以上のいいねを獲得', url: 'https://qiita.com/Haya_earth777/items/cbf8a832a31d3c2b29b6' },
  { when: '2025', kind: kinds.interview, title: 'フルリモートで働くエンジニアとしてインタビュー記事に掲載', text: 'フルリモートでの働き方について回答', url: 'https://note.com/dear_ixora4308/n/n39611eac4a98' },
  { when: '2024', kind: kinds.talk, title: 'エンジニアコミュニティのイベントでLT', text: 'Ruby技術者認定試験Silverの取得について発表', url: 'https://progaku.connpass.com/event/325129/' },
  { when: '2022-10', kind: kinds.talk, title: 'エンジニア転職をテーマにした座談会に登壇', text: '未経験からエンジニアに転職した経験を共有', url: 'https://x.com/Haya_earth777/status/1585228761922146305', image: 'activities/2022-talk.jpg' },
];

export interface Hobby {
  icon: LineIcon;
  title: string;
  text: string;
}

export const hobbies: Hobby[] = [
  { icon: 'ball', title: 'プロ野球観戦', text: '中日ドラゴンズファン歴10年' },
  { icon: 'walk', title: 'ウォーキング', text: '毎日1万歩以上' },
  { icon: 'book', title: '漫画', text: '中学生のころから週刊少年ジャンプを購読' },
  { icon: 'game', title: 'ゲーム', text: '人気のFPSを中心にプレイ' },
];

export interface ContactLink extends Brand {
  url: string;
  sub: string;
}

/** 連絡先のカード（メールは別枠で、先頭に表示） */
export const contactLinks: ContactLink[] = [
  { name: 'X', url: 'https://x.com/Haya_earth777', sub: '@Haya_earth777' },
];
