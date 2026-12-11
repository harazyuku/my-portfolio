/**
 * 静的記事データ（旧 hara-brog の DB の代わり）。
 *
 * 新しい記事を追加するときは、下の `posts` 配列にオブジェクトを1件足すだけ。
 * - id: 一意な数値（URL /posts/{id} になる。既存と重複させない）
 * - title: 記事タイトル
 * - content: 本文（Markdown。記事ページで HTML に変換される）
 * - category: カテゴリ名
 * - created_at: 表示用日付文字列（例: '2026/12/11'）
 * - has_icon: 一覧カードにアイコン画像を使うなら true（icon_url も指定）
 * - icon_url: アイコン画像パス（public/ 配下、例: 'https://cdn.jsdelivr.net/gh/harazyuku/hara-brog@main/public/images/foo.png'）
 * - comments: 静的コメント（省略可。投稿フォームは無効化されている）
 *
 * 一覧・トップページでは created_at の新しい順（同日なら id の大きい順）に並ぶ。
 */

export interface PostComment {
    id: number;
    name: string;
    content: string;
    created_at: string;
}

export interface Post {
    id: number;
    title: string;
    content: string;
    category: string;
    created_at: string;
    has_icon: boolean;
    icon_url?: string;
    comments?: PostComment[];
}

// hara-brog の database/seeders/DatabaseSeeder.php にあったテスト記事2件を移行。
// 日付はブログ側に記録がなかったため、トップページの LAST UPDATE（2026/07/28）を仮置き。
export const posts: Post[] = [
    {
        id: 1,
        title: 'データベースからこんにちは',
        content: 'これはDBから取得した記事です。',
        category: '日常',
        created_at: '2026/07/28',
        has_icon: false,
        comments: [
            {
                id: 1,
                name: '名無し',
                content: 'テストコメント',
                created_at: '2026/07/28',
            },
            {
                id: 2,
                name: 'SEIKIN',
                content: 'ヒカキンさんですか？',
                created_at: '2026/07/28',
            },
        ],
    },
    {
        id: 2,
        title: 'テストおおおおおおおおおお',
        content: 'あああああああｓ',
        category: '食べログアンチスレ',
        created_at: '2026/07/28',
        has_icon: false,
        comments: [
            {
                id: 1,
                name: 'ｾｲｷﾝ',
                content: 'テストコメント',
                created_at: '2026/07/28',
            },
        ],
    },
    {
        id: 3,
        title: 'IKEHARA PRESS、ポートフォリオに移植した',
        content: `昔作ったブログ「IKEHARA PRESS」の画面を、自己紹介サイトのほうにまるっと移植した。PHPなしで、記事は静的データで持つ形にした。スクショ見て「まあいいやそのままあげちゃって」で公開まで行ったので、この記事がその第一号みたいなものだ。

プロフィール欄に「Webエンジニアを目指して上京しました」とか書いてあって、あれ言ってたの1年前か……とちょっと懐かしくなった。とりあえずそのまま残してある。

あとは骨伝導ヘッドセットの安いやつを探したり、中古のFire HD 8が欲しくなったり、プログラムを書いて農業を自動化するSteamのゲーム『農家は Replace() されました』を見つけたりしていた。あのゲーム、言語はJavaScriptじゃなくてPython似らしい。給料入ったら買う。

ちなみに案件先はコーラ飲み放題で、しかもメロン味にもできる。地味にすごい。

引越し先のエリアも川崎でいいや、という結論になった。今日はそんな一日。`,
        category: '開発',
        created_at: '2026/12/11',
        has_icon: false,
    },
];

/** 新しい順（created_at 降順、同日は id 降順）に並べた全記事 */
export function getAllPosts(): Post[] {
    return [...posts].sort((a, b) => {
        if (a.created_at !== b.created_at) {
            return a.created_at < b.created_at ? 1 : -1;
        }
        return b.id - a.id;
    });
}

export function getLatestPosts(limit = 6): Post[] {
    return getAllPosts().slice(0, limit);
}

export function getPostById(id: number): Post | undefined {
    return posts.find((post) => post.id === id);
}

/** トップページの LAST UPDATE 表示用（最新記事の日付） */
export function getLastUpdate(): string {
    return getAllPosts()[0]?.created_at ?? '2026/12/11';
}
