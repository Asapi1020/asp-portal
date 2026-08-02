import type { MusicGenreCategory } from "../domain/music/Recommend";

export const RECOMMENDED_MUSIC_GENRES: readonly MusicGenreCategory[] = [
	{
		id: "jazz",
		label: "ジャズ",
		description:
			"楽譜は「骨組み（コードやテーマ旋律）」として利用し、実際の演奏はその場のプレイヤー同士の対話や即興によって変化します。ジャズをよく知らない人には、Blue Giantというアニメ映画をおすすめします。きっとジャズって面白い、となります。",
		items: [
			{
				id: "jazz-0",
				title: "FIRST NOTE",
				artist: "上原ひろみ",
				description:
					"Blue Giantという漫画原作のアニメ映画で登場する楽曲です。ジャズピアノの名手、上原ひろみが作曲・演奏しています。テナーサックス、ピアノ、ドラムのトリオです。",
				youtubeEmbedId: "zPaReFxjc0k",
			},
			{
				id: "jazz-2",
				title: "Alive",
				artist: "上原ひろみ",
				description:
					"世界的なベーシストであるアンソニー・ジャクソンと、元TOTOの名ドラマーであるサイモン・フィリップスを迎えた最強トリオによるプロジェクトの第3弾アルバムおよびそのリードトラックです。",
				youtubeEmbedId: "4ptrsQ9Ju98",
			},
			{
				id: "jazz-3",
				title: "Inner Glimpse",
				artist: 'SOIL&"PIMP"SESSIONS',
				description:
					'日本のクラブジャズ・シーンを牽引してきたSOIL&"PIMP"SESSIONSの「激しく、格好良く、踊れるジャズ」というアイデンティティが凝縮された一曲です。',
				youtubeEmbedId: "p_UX8SjHenw",
			},
			{
				id: "jazz-4",
				title: "Clash By Night",
				artist: "Loarraine Geller",
				description:
					"1950年代のアメリカ西海岸ジャズ・シーンでは数少ない女性ピアニストの一人であるロレイン・ゲラーが遺したアップテンポなビバップ/ハードバップ・ナンバーです。",
				youtubeEmbedId: "6Gud6cBARhA",
			},
			{
				id: "jazz-5",
				title: "Four Brothers",
				artist: "Woody Herman Orchestra",
				description:
					"Jimmy Giuffreがウディ・ハーマン率いるビッグバンドのために書き下ろした楽曲です。この曲の最大の革新性は、フロントを飾る4人のサックス奏者をフィーチャーしたアンサンブルにあります。",
				youtubeEmbedId: "HUhnGNHQEFA",
			},
			{
				id: "jazz-6",
				title: "Donna Lee",
				artist: "Charlie Parker or Miles Davis",
				description:
					"ビバップという音楽様式の美学（複雑なメロディ、スピード感、コード変化への対応力）が凝縮された傑作です。ジャズを学ぶプレイヤーにとっては技術と理論の到達点を測る曲であり、聴き手にとってはビバップの持つスリリングなエネルギーを体感できる代表曲です。",
				youtubeEmbedId: "5h3BBcAPobw",
			},
			{
				id: "jazz-8",
				title: "Be Bop",
				artist: "Dizzy Gillespie",
				description:
					"ビバップ（Bebop）という新スタイルの創始者であるディジー・ガレスピーとチャーリー・パーカーらが、自分たちの革新的な音楽スタイルをそのままタイトルにして提示した楽曲です。「ダンスのための音楽」から「鑑賞し、技量を競い合うための高度なアート」へとジャズが進化を遂げた瞬間を象徴する作品です。",
				youtubeEmbedId: "C0wEX1tgyNw",
			},
			{
				id: "jazz-1",
				title: "The Jazz Police",
				artist: "Gordon Goodwin's Big Phat Band",
				description:
					"伝統的なビッグバンドの表現力を極限まで拡張し、現代的なロック・ポップスのエネルギーと融合させた傑作です。圧倒的な音圧とテクニカルなアンサンブルにより、聴き手に強烈なスリルを与える現代ジャズの必聴トラックと言えます。",
				youtubeEmbedId: "lo-yyWE-28k",
			},
			{
				id: "jazz-7",
				title: "La Fiesta",
				artist: "Chick Corea Arr. Maynard Ferguson",
				description:
					"チック・コリア（Chick Corea）が作曲したラテン・ジャズ/ジャズ・フュージョンの歴史的名曲です。その情熱的でダンサブルなリズムとドラマチックな旋律は、聴く者を惹きつけて止まないラテン・ジャズの至高の一曲と言えます。",
				youtubeEmbedId: "ZX2K5AKYIaQ",
			},
			{
				id: "jazz-9",
				title: "Time Check",
				artist: "Buddy Rich",
				description:
					"史上最強のドラマーと称されるバディ・リッチ（Buddy Rich）のビッグバンドを象徴する、ビッグバンド・ジャズ史上屈指の超高速アップテンポ・ナンバーです。",
				youtubeEmbedId: "PZCvG1vJ3z0",
			},
		],
	},
	{
		id: "classical",
		label: "クラシック",
		description:
			"主に17世紀から19世紀にかけてヨーロッパで発展し、洗練されてきた西洋伝統音楽の総称です。作曲家が記した楽譜（スコア）を極めて忠実に再現・解釈することが重視されます。一音一音の組み合わせや音色のグラデーションが厳密に設計されています。",
		items: [
			{
				id: "classical-1",
				title: "Prokofiev: Concerto No.3 pf",
				artist: "Sergei Prokofiev",
				description:
					"セルゲイ・プロコフィエフの遺した5つのピアノ協奏曲の中で最も傑作と称され、世界中で頻繁に演奏される代表作です。映画「蜜蜂と遠雷」の劇中でも演奏され、主人公のピアニストが挑戦する曲として描かれています。",
				youtubeEmbedId: "Jsmj5rYSmqA",
			},
			{
				id: "classical-2",
				title: "Chopin: Piano Concerto No. 1 in E minor, Op. 11",
				artist: "Frédéric Chopin",
				description:
					"フレデリック・ショパンの遺した2曲のピアノ協奏曲の中でも特に人気が高く、古今東西のピアニストにとって重要なレパートリーとなっている名曲です。",
				youtubeEmbedId: "iYhUtZWsCQg",
			},
			{
				id: "classical-3",
				title: "Beethoven Sonata No.14 in C-sharp minor, Op.27-2 'Moonlight'",
				artist: "Ludwig van Beethoven",
				description:
					"ピアノソナタ第14年 嬰ハ短調 作品27-2《月光》は、ルートヴィヒ・ヴァン・ベートーヴェンの32曲のピアノソナタの中で最も知名度が高く、世界中で親しまれている傑作です。全部で3つの楽章から構成されます。僕は第二楽章が一番好きです。",
				youtubeEmbedId: "ITidiBe-0T0",
			},
		],
	},
	{
		id: "jpop-rock",
		label: "J-ポップ / ロック",
		description: "特に身近な音楽ジャンルであり、歌詞の内容やメロディーが日常生活に密接に関わることが多いです。",
		items: [
			{
				id: "jpop-rock-1",
				title: "あいつら全員同窓会",
				artist: "ずっと真夜中でいいのに。",
				description: "ずとまよを聴くきっかけとなった曲です。",
				youtubeEmbedId: "ZUwaudw8ht0",
			},
			{
				id: "jpop-rock-2",
				title: "サターン",
				artist: "ずっと真夜中でいいのに。",
				description: "",
				youtubeEmbedId: "ubrovjZUi64",
			},
			{
				id: "jpop-rock-3",
				title: "猫リセット",
				artist: "ずっと真夜中でいいのに。",
				description: "",
				youtubeEmbedId: "Sfz5TpCRSiI",
			},
			{
				id: "jpop-rock-4",
				title: "マイノリティ脈絡",
				artist: "ずっと真夜中でいいのに。",
				description: "",
				youtubeEmbedId: "v43Ke1W7zb4",
			},
			{
				id: "jpop-rock-5",
				title: "Ham",
				artist: "ずっと真夜中でいいのに。",
				description: "",
				youtubeEmbedId: "ouLndhBRL4w",
			},
			{
				id: "jpop-rock-6",
				title: "春泥棒",
				artist: "ヨルシカ",
				description: "野生のコーギーが最後は捕獲されてしまうMV",
				youtubeEmbedId: "Sw1Flgub9s8",
			},
			{
				id: "jpop-rock-7",
				title: "有心論",
				artist: "RADWIMPS",
				description: "中3の終わりに聴いて、以後2年間くらいRADにハマりました。Human Bloomツアーにも行きました。",
				youtubeEmbedId: "c2y8Ba3WwPY",
			},
			{
				id: "jpop-rock-8",
				artist: "RADWIMPS",
				title: "ラストバージン",
				description: "",
				youtubeEmbedId: "msSGCeCrJos",
			},
			{
				id: "jpop-rock-9",
				title: "蛍",
				artist: "RADWIMPS",
				description: "",
				youtubeEmbedId: "429UuB3Y6_E",
			},
			{
				id: "jpop-rock-10",
				title: "君という花",
				artist: "ASIAN KUNG-FU GENERATION",
				description: "",
				youtubeEmbedId: "MIY3lM-jGkI",
			},
			{
				id: "jpop-rock-11",
				title: "新世紀のラブソング",
				artist: "ASIAN KUNG-FU GENERATION",
				description: "",
				youtubeEmbedId: "OH5hK-8jn8k",
			},
			{
				id: "jpop-rock-12",
				title: "ソラニン",
				artist: "ASIAN KUNG-FU GENERATION",
				description: "",
				youtubeEmbedId: "XNURRmk8YrQ",
			},
			{
				id: "jpop-rock-13",
				title: "未来になれなかったあの夜に",
				artist: "amazarashi",
				description:
					"高2のころからamazarashiにハマり、3年間くらい聴いていました。ライブツアー「ボイコット」にも行きました。しかし、感性が過剰に刺激されてつらいので聴くのをやめました。",
				youtubeEmbedId: "IDcxxXCO_mg",
			},
			{
				id: "jpop-rock-14",
				title: "無題",
				artist: "amazarashi",
				description: "",
				youtubeEmbedId: "CTv9xLPu7Q8",
			},
			{
				id: "jpop-rock-15",
				title: "美しき思い出",
				artist: "amazarashi",
				description: "",
				youtubeEmbedId: "CsTOar4BXYA",
			},
		],
	},
];
