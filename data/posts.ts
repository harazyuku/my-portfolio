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
    {
        id: 4,
        title: 'YouTubeショートはなぜあんなに速いのか',
        content: `土曜日。やることはあるんだけど死ぬほどだるい、という日だった。そういう日は調べ物が捗る。

YouTubeショートって、スワイプした瞬間に次の動画がもう再生されている。あれどういう仕組みなんだと気になって調べた。結論としては魔法じゃなくて、次に流す動画が推薦フィードで先に決まっているから、スワイプする前に裏で準備が終わっている、という話だった。次の1本は尺の2〜4割くらい先読みされていて、最初は小さい画質で即再生してから上げていく。配信サーバーも物理的に近いし、プレイヤー自体も温まったまま使い回される。速いのは回線の力じゃなくて「待たせない設計」の積み重ねだった。自分の作っているものにも、次を先読みするとかポスター画像を先に用意するとか、真似できそうなところが色々あった。

あとはPCのリモート操作をSunshine + Moonlightでやることに決めた。RustDeskは遅くて無理だった。受ける側にMoonlightは入れたので、あとはもう一台にSunshineを入れてPINで繋ぐだけ。……それがまだ終わっていない。

gitのエラーが英語で読む気になれない問題も考えていた。エラー文なんて有限なんだから、全部翻訳して組み込めばいいんじゃないか、という発想。公式の日本語訳が自然なのかは気になるところ。

中古のFire HD 8もまだ迷っている。出品者への質問文は用意した。あとは送るだけ。今日はそういう「あとはやるだけ」が増えた日だった。`,
        category: '開発',
        created_at: '2026/12/12',
        has_icon: false,
    },
    {
        id: 5,
        title: 'Python練習場を作って、時計で迷った日',
        content: `# Python練習場を作った

Pythonを鍛えたいと思って、paizaみたいな練習サイトを自分用に作ってもらった。ブラウザの中でPythonが動いて、テストケースで○×判定してくれるやつ。

## 苦戦したところ

最初は読み込みが遅くて固まったり、100%で止まったり、0%で止まったり。最終的に実行エンジンを軽いやつに差し替えて、1秒未満で準備完了するようになった。

> エラー文は全部日本語にした。英語のエラーは読む気になれないから。

VSCodeみたいな補完も付けてもらった。\`pr\`って打ったら\`print\`が出てくるやつ。コメントアウトのCtrl+/も効く。

## 解いた問題

- 2つの数の和：\`a, b = map(int, input().split())\` の意味を理解した
- 文字列反転：\`s[::-1]\` で一発
- リストの合計と最大値：\`sum(xs)\` と \`max(xs)\`

JavaScriptで書くとこうなる、という対応で覚えると早い。

---

# 時計で迷った

Seikoのクロノグラフと、CASIOのムーンフェイズで迷っていた。

| 候補 | 価格 | 特徴 |
| --- | --- | --- |
| Seiko SBTQ041 | 約14,000円 | クロノグラフ、ステンレスバンド |
| CASIO MTP-M305L | 約12,000円 | ムーンフェイズ、レザーバンド |

本能はCASIOと言っていたけど、2,000円差ならSeikoか、という結論に傾いた。……が、考えすぎると欲が冷める。

## 結論

俺はLinux使ってるし、新品よりジャンクを自分で直すタイプだし、結局チープカシオが一番合ってるんじゃないかという始末。

2022年に3,080円で買ったカシオが今9,000円になってて笑った。大事にしよう。

---

あとはノートPCのバッテリーがカスになってきたので、交換用バッテリーの候補をAliExpressで探した。グラボはローカルAIのやる気がなくなってきたので一旦なし。今日はそんな日。`,
        category: '開発',
        created_at: '2026/12/13',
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
