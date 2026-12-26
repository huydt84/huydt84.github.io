import type { Locale } from "@/lib/locale";
import type { Benchmark, PullRequestKey } from "./links";

export interface ProjectItem {
  name: string;
  description: string;
  url?: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  roles: { title: string; period: string }[];
  highlights: string[];
}

export interface FactItem {
  label: string;
  value: string;
}

export interface LocaleContent {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  name: string;
  ui: {
    about: string;
    projects: string;
    otherProjects: string;
    writing: string;
    language: string;
    theme: string;
    skipToContent: string;
    email: string;
    sourceCode: string;
    onThisPage: string;
    comments: string;
    allPosts: string;
    noPosts: string;
    backHome: string;
    blogDescription: string;
    notFoundTitle: string;
    notFoundBody: string;
    commentsNotConfigured: string;
  };
  hero: {
    headline: string;
    intro: string;
  };
  demo: {
    title: string;
    modes: { static: string; continuous: string };
    /** Placeholders: {step} {done} {total} {busy} */
    status: string;
    legend: { prompt: string; output: string; held: string };
    learnMore: string;
    replay: string;
  };
  mlxAir: {
    description: string;
    benchmarkTitle: string;
    columns: { model: string; metric: string; before: string; after: string };
    metrics: Record<Benchmark["metric"], string>;
    install: string;
  };
  projects: ProjectItem[];
  openSource: {
    title: string;
    intro: string;
    pullRequests: Record<PullRequestKey, string>;
    all: string;
  };
  experience: { title: string; items: ExperienceItem[] };
  writing: { engineeringTitle: string; engineeringAll: string };
  about: { paragraphs: string[]; facts: FactItem[] };
}

const repo = (name: string) => `https://github.com/huydt84/${name}`;

export const localeContent: Record<Locale, LocaleContent> = {
  en: {
    meta: {
      siteTitle: "Dinh Trong Huy | AI Engineer",
      siteDescription:
        "Dinh Trong Huy leads an AI team at avatarin in Tokyo and builds MLX Air, an inference server for Apple Silicon.",
    },
    name: "Dinh Trong Huy",
    ui: {
      about: "About",
      projects: "Projects",
      otherProjects: "Other projects",
      writing: "Writing",
      language: "Language",
      theme: "Toggle light and dark theme",
      skipToContent: "Skip to content",
      email: "Email",
      sourceCode: "Source code",
      onThisPage: "On this page",
      comments: "Comments",
      allPosts: "All posts",
      noPosts: "No posts yet.",
      backHome: "Back to home",
      blogDescription: "Notes on LLM serving: caching, batching, and memory.",
      notFoundTitle: "Page not found",
      notFoundBody: "This page doesn’t exist or may have moved.",
      commentsNotConfigured: "Comments are not set up yet.",
    },
    hero: {
      headline: "Hi, I’m Huy. I work on LLM inference and AI systems.",
      intro:
        "I lead a team of four engineers at avatarin in Tokyo, working on document search and conversational AI. In my spare time, I build MLX Air, an inference server for Apple Silicon Macs.",
    },
    demo: {
      title: "12 requests sharing 4 GPU slots",
      modes: { static: "Static batching", continuous: "Continuous batching" },
      status: "{done}/{total} done in {step} steps, {busy}% slot utilization",
      legend: { prompt: "Prompt prefill", output: "Token generation", held: "Idle (waiting on batch)" },
      learnMore: "Read my post on batching",
      replay: "Replay",
    },
    mlxAir: {
      description:
        "An OpenAI-compatible inference server for Apple Silicon. A Rust gateway handles HTTP, streaming, queueing, and request cancellation, while a Python worker runs models on MLX with a custom scheduler, paged KV cache, and Metal kernels. Supports chat, speech-to-text, and text-to-speech.",
      benchmarkTitle: "Before and after optimization",
      columns: { model: "Model", metric: "Metric", before: "Before", after: "After" },
      metrics: { timePerToken: "Time per token", timeToFirstToken: "First token (3,725-token prompt)" },
      install: "Install latest release",
    },
    projects: [
      {
        name: "SecretGuard",
        url: repo("secret-guard"),
        description:
          "Go CLI that scans code, git history, AI agent logs, and Docker metadata for leaked secrets and helps clean them up.",
      },
      {
        name: "Kotoba",
        url: repo("japanese-flashcard"),
        description:
          "Japanese vocabulary app for Vietnamese learners. Teachers create classes and flashcards, and students review them on their own schedule.",
      },
      {
        name: "House Checklist",
        url: repo("house-checklist"),
        description:
          "Apartment-hunting app for Japan to track a shortlist, take viewing notes, and compare places by cost and commute.",
      },
      {
        name: "Trip planner",
        url: repo("travel-plan"),
        description:
          "Shared itinerary for group trips with comments, suggested changes, and shared expenses.",
      },
      {
        name: "Gmail assistant",
        url: repo("google-management"),
        description:
          "Rust service that sorts incoming emails, summarizes the important ones with a local model on MLX Air, and sends them to me on Telegram.",
      },
      {
        name: "Vietnamese text-to-speech",
        description:
          "Graduation thesis: 5 regional voices trained on a dataset I put together, plus a pipeline that converts online news into audio.",
      },
    ],
    openSource: {
      title: "Open source",
      intro:
        "In 2025, I contributed embedding and reranking model support to llama.cpp, converting weights to GGUF and implementing their inference graphs.",
      pullRequests: {
        neobert: "Support for NeoBERT",
        distilbert: "Support for DistilBERT",
        bertRerank: "Reranking with BERT sequence classifiers",
        geglu: "GEGLU activation function",
        replicaSet: "MongoDB replica set support",
      },
      all: "All merged llama.cpp PRs",
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "avatarin",
          location: "Tokyo",
          roles: [
            { title: "AI Team Lead", period: "Jan 2026 - Present" },
            { title: "AI Engineer", period: "Oct 2025 - Jan 2026" },
          ],
          highlights: [
            "Lead the team building avatarin EMI, an enterprise platform for multimodal documents (text and images).",
            "Built the document pipeline from parsing to reranking, cutting search operations by about 25% through caching and query filtering.",
            "Built guided agents for Q&A and flight booking, cutting their LLM calls in half.",
            "Built a moderation service with a Rust tokenizer, reaching 20x the throughput of the Python Triton server.",
            "Designed request clustering and routing to improve KV cache reuse across LLM servers.",
          ],
        },
        {
          company: "Brains Technology",
          location: "Tokyo",
          roles: [{ title: "Software Engineer", period: "Nov 2024 - Sep 2025" }],
          highlights: [
            "Built ChatEI, an enterprise document Q&A system, along with an agent-based search product.",
            "Reduced time to first response from 3.5s to 2.5s using faster search, llama.cpp embeddings, and caching.",
          ],
        },
        {
          company: "Sun Asterisk Vietnam",
          location: "Hanoi",
          roles: [{ title: "AI Engineer Intern", period: "May 2022 - Sep 2023" }],
          highlights: [
            "Built an internal taxpayer verification tool that cut manual review time by 83%.",
            "Prototyped a platform that turns text into talking-head videos.",
          ],
        },
      ],
    },
    writing: {
      engineeringTitle: "MLX Air posts",
      engineeringAll: "All MLX Air posts",
    },
    about: {
      paragraphs: [
        "Most of my work focuses on LLM serving and infrastructure: schedulers, caches, kernels, and retrieval.",
        "In my free time, I play chess and football.",
      ],
      facts: [
        { label: "Education", value: "Bachelor’s in Information Technology, Hanoi University of Science and Technology (2024), GPA 3.5" },
        { label: "Languages", value: "English (IELTS 7.0), Japanese (JLPT N3)" },
        { label: "Inference", value: "MLX, Metal, llama.cpp, Triton, ONNX, PyTorch" },
        { label: "Programming", value: "Python, Rust, Go, C++, JavaScript" },
        { label: "Backend", value: "FastAPI, Gin, Node.js, Docker" },
        { label: "Data", value: "PostgreSQL, MongoDB, MySQL, Milvus" },
      ],
    },
  },
  vi: {
    meta: {
      siteTitle: "Đinh Trọng Huy | Kỹ sư AI",
      siteDescription:
        "Đinh Trọng Huy dẫn dắt nhóm AI tại avatarin ở Tokyo và phát triển MLX Air, inference server cho Apple Silicon.",
    },
    name: "Đinh Trọng Huy",
    ui: {
      about: "Giới thiệu",
      projects: "Dự án",
      otherProjects: "Dự án khác",
      writing: "Bài viết",
      language: "Ngôn ngữ",
      theme: "Chuyển giao diện sáng/tối",
      skipToContent: "Đến nội dung chính",
      email: "Email",
      sourceCode: "Mã nguồn",
      onThisPage: "Trong bài này",
      comments: "Bình luận",
      allPosts: "Tất cả bài viết",
      noPosts: "Chưa có bài viết nào.",
      backHome: "Về trang chủ",
      blogDescription: "Ghi chép về LLM serving: cache, batching và bộ nhớ.",
      notFoundTitle: "Không tìm thấy trang",
      notFoundBody: "Có thể đường dẫn bị gõ sai hoặc trang đã được chuyển đi.",
      commentsNotConfigured: "Phần bình luận chưa được thiết lập.",
    },
    hero: {
      headline: "Chào bạn, tôi là Huy. Tôi làm về suy luận LLM và hệ thống AI.",
      intro:
        "Tôi đang dẫn dắt nhóm 4 kỹ sư tại avatarin ở Tokyo, xây dựng hệ thống tìm kiếm tài liệu và AI hội thoại. Ngoài giờ làm, tôi phát triển MLX Air, một inference server cho máy Mac Apple Silicon.",
    },
    demo: {
      title: "12 request dùng chung 4 slot GPU",
      modes: { static: "Static batching", continuous: "Continuous batching" },
      status: "Xong {done}/{total} sau {step} bước, slot hoạt động {busy}%",
      legend: { prompt: "Prefill (prompt)", output: "Sinh token", held: "Chờ batch kết thúc" },
      learnMore: "Đọc bài viết về batching",
      replay: "Chạy lại",
    },
    mlxAir: {
      description:
        "Inference server cho Apple Silicon, tương thích API của OpenAI. Gateway viết bằng Rust xử lý HTTP, streaming, hàng đợi và hủy request, còn worker Python chạy mô hình trên MLX với scheduler, paged KV cache và Metal kernel tự viết. Hỗ trợ chat, speech-to-text và text-to-speech.",
      benchmarkTitle: "Kết quả trước và sau khi tối ưu",
      columns: { model: "Mô hình", metric: "Chỉ số", before: "Trước", after: "Sau" },
      metrics: { timePerToken: "Thời gian mỗi token", timeToFirstToken: "Token đầu tiên (prompt 3.725 token)" },
      install: "Cài đặt bản mới nhất",
    },
    projects: [
      {
        name: "SecretGuard",
        url: repo("secret-guard"),
        description:
          "Công cụ CLI viết bằng Go giúp quét secret bị lộ trong mã nguồn, lịch sử git, log của AI agent và metadata của Docker, kèm hỗ trợ xử lý.",
      },
      {
        name: "Kotoba",
        url: repo("japanese-flashcard"),
        description:
          "Ứng dụng học từ vựng tiếng Nhật cho người Việt. Giáo viên tạo lớp và bộ flashcard, còn học sinh ôn tập theo lịch riêng.",
      },
      {
        name: "House Checklist",
        url: repo("house-checklist"),
        description:
          "Ứng dụng hỗ trợ tìm thuê nhà ở Nhật. Lưu danh sách nhà đang cân nhắc, ghi chú khi đi xem và so sánh theo chi phí lẫn thời gian đi lại.",
      },
      {
        name: "Lên kế hoạch du lịch",
        url: repo("travel-plan"),
        description:
          "Lịch trình dùng chung cho các chuyến đi nhóm, hỗ trợ bình luận, đề xuất chỉnh sửa và theo dõi chi phí chung.",
      },
      {
        name: "Trợ lý Gmail",
        url: repo("google-management"),
        description:
          "Service viết bằng Rust giúp phân loại email đến, tóm tắt các thư quan trọng bằng mô hình chạy cục bộ trên MLX Air rồi gửi qua Telegram.",
      },
      {
        name: "Chuyển văn bản tiếng Việt thành giọng nói",
        description:
          "Đồ án tốt nghiệp: 5 giọng vùng miền huấn luyện trên bộ dữ liệu tự xây dựng, kèm pipeline chuyển tin tức trực tuyến thành audio.",
      },
    ],
    openSource: {
      title: "Mã nguồn mở",
      intro:
        "Năm 2025, tôi đóng góp hỗ trợ cho các mô hình embedding và reranking vào llama.cpp bằng cách chuyển đổi sang định dạng GGUF và cài đặt đồ thị suy luận.",
      pullRequests: {
        neobert: "Hỗ trợ NeoBERT",
        distilbert: "Hỗ trợ DistilBERT",
        bertRerank: "Reranking với mô hình phân loại chuỗi BERT",
        geglu: "Hàm kích hoạt GEGLU",
        replicaSet: "Hỗ trợ MongoDB replica set",
      },
      all: "Tất cả PR đã được merge trên llama.cpp",
    },
    experience: {
      title: "Kinh nghiệm",
      items: [
        {
          company: "avatarin",
          location: "Tokyo",
          roles: [
            { title: "Trưởng nhóm AI", period: "01/2026 - hiện tại" },
            { title: "Kỹ sư AI", period: "10/2025 - 01/2026" },
          ],
          highlights: [
            "Dẫn dắt nhóm phát triển avatarin EMI, nền tảng doanh nghiệp xử lý tài liệu đa phương thức (văn bản và hình ảnh).",
            "Xây dựng pipeline xử lý tài liệu từ parsing đến reranking, giảm khoảng 25% số lượt tìm kiếm nhờ caching và lọc truy vấn.",
            "Xây dựng các agent theo kịch bản cho hỏi đáp và đặt vé máy bay, giảm một nửa số lần gọi LLM.",
            "Xây dựng service kiểm duyệt dùng Rust tokenizer, đạt throughput cao gấp 20 lần Triton server viết bằng Python.",
            "Thiết kế cơ chế gom nhóm và định tuyến request giúp các LLM server tái sử dụng KV cache hiệu quả hơn.",
          ],
        },
        {
          company: "Brains Technology",
          location: "Tokyo",
          roles: [{ title: "Kỹ sư phần mềm", period: "11/2024 - 09/2025" }],
          highlights: [
            "Xây dựng ChatEI, hệ thống hỏi đáp trên tài liệu doanh nghiệp, cùng một sản phẩm tìm kiếm dùng agent.",
            "Giảm thời gian phản hồi đầu tiên từ 3,5 giây xuống 2,5 giây nhờ tối ưu tìm kiếm, chạy embedding bằng llama.cpp và caching.",
          ],
        },
        {
          company: "Sun Asterisk Vietnam",
          location: "Hà Nội",
          roles: [{ title: "Thực tập sinh kỹ sư AI", period: "05/2022 - 09/2023" }],
          highlights: [
            "Xây dựng công cụ nội bộ xác minh người nộp thuế, giảm 83% thời gian kiểm tra thủ công.",
            "Làm bản thử nghiệm nền tảng tạo video talking-head từ văn bản.",
          ],
        },
      ],
    },
    writing: {
      engineeringTitle: "Bài viết về MLX Air (tiếng Anh)",
      engineeringAll: "Tất cả bài viết về MLX Air",
    },
    about: {
      paragraphs: [
        "Phần lớn công việc của tôi tập trung vào mảng suy luận và vận hành LLM: scheduler, KV cache, kernel và hệ thống truy xuất.",
        "Lúc rảnh tôi chơi cờ vua và đá bóng.",
      ],
      facts: [
        { label: "Học vấn", value: "Cử nhân Công nghệ Thông tin, Đại học Bách khoa Hà Nội (2024), GPA 3.5" },
        { label: "Ngoại ngữ", value: "Tiếng Anh (IELTS 7.0), tiếng Nhật (JLPT N3)" },
        { label: "Suy luận", value: "MLX, Metal, llama.cpp, Triton, ONNX, PyTorch" },
        { label: "Lập trình", value: "Python, Rust, Go, C++, JavaScript" },
        { label: "Backend", value: "FastAPI, Gin, Node.js, Docker" },
        { label: "Dữ liệu", value: "PostgreSQL, MongoDB, MySQL, Milvus" },
      ],
    },
  },
  ja: {
    meta: {
      siteTitle: "Dinh Trong Huy | AIエンジニア",
      siteDescription:
        "東京のavatarinでAIチームをリードするDinh Trong Huyのサイト。Apple Silicon向け推論サーバー「MLX Air」を開発しています。",
    },
    name: "Dinh Trong Huy",
    ui: {
      about: "自己紹介",
      projects: "プロジェクト",
      otherProjects: "そのほかのプロジェクト",
      writing: "記事",
      language: "言語",
      theme: "ライト／ダーク表示を切り替える",
      skipToContent: "本文へ移動",
      email: "メール",
      sourceCode: "ソースコード",
      onThisPage: "目次",
      comments: "コメント",
      allPosts: "すべての記事",
      noPosts: "記事はまだありません。",
      backHome: "ホームへ戻る",
      blogDescription: "LLMサービングについてのメモ。キャッシュ、バッチ処理、メモリ管理など。",
      notFoundTitle: "ページが見つかりません",
      notFoundBody: "URLが間違っているか、ページが移動した可能性があります。",
      commentsNotConfigured: "コメント欄はまだ設定されていません。",
    },
    hero: {
      headline: "Huyです。LLMの推論とAIシステムを開発しています。",
      intro:
        "東京のavatarinで4人のエンジニアチームをリードし、文書検索と会話AIを開発しています。個人開発では、Apple Silicon搭載Mac向けの推論サーバー「MLX Air」を作っています。",
    },
    demo: {
      title: "12件のリクエストで4つのGPUスロットを共有",
      modes: { static: "静的バッチ", continuous: "連続バッチ" },
      status: "{step}ステップで{total}件中{done}件完了、稼働率{busy}%",
      legend: { prompt: "プリフィル（プロンプト）", output: "トークン生成", held: "バッチ終了待ち" },
      learnMore: "バッチ処理の記事を読む",
      replay: "もう一度再生",
    },
    mlxAir: {
      description:
        "OpenAI互換のApple Silicon向け推論サーバーです。Rust製のゲートウェイでHTTP、ストリーミング、キュー管理、キャンセルを処理し、MLX上のPythonワーカーでモデルを実行します。スケジューラ、Paged KVキャッシュ、Metalカーネルを独自に実装しており、チャット、音声認識、音声合成に対応しています。",
      benchmarkTitle: "最適化前後のベンチマーク",
      columns: { model: "モデル", metric: "指標", before: "改善前", after: "改善後" },
      metrics: { timePerToken: "1トークンあたりの時間", timeToFirstToken: "初回トークンまで（3,725トークンのプロンプト）" },
      install: "最新版をインストール",
    },
    projects: [
      {
        name: "SecretGuard",
        url: repo("secret-guard"),
        description:
          "Go製のCLIツール。コード、git履歴、AIエージェントのログ、Dockerのメタデータから漏えいしたシークレットを検出し、対処を支援します。",
      },
      {
        name: "Kotoba",
        url: repo("japanese-flashcard"),
        description:
          "ベトナム語話者向けの日本語単語アプリ。先生がクラスと単語カードを作り、生徒が自分のペースで復習できます。",
      },
      {
        name: "House Checklist",
        url: repo("house-checklist"),
        description:
          "日本での賃貸探し向けアプリ。候補物件の整理、内見メモ、費用や通勤時間での比較ができます。",
      },
      {
        name: "旅行プランナー",
        url: repo("travel-plan"),
        description:
          "グループ旅行向けの共有旅程アプリ。コメント、変更の提案、共通費用の管理ができます。",
      },
      {
        name: "Gmailアシスタント",
        url: repo("google-management"),
        description:
          "Rust製のメール管理サービス。届いたメールを仕分けし、重要なものをMLX Air上のローカルモデルで要約してTelegramに通知します。",
      },
      {
        name: "ベトナム語音声合成",
        description:
          "卒業研究。自作のデータセットで5種類の方言音声を学習し、オンラインニュースを音声に変換するパイプラインを構築しました。",
      },
    ],
    openSource: {
      title: "オープンソース",
      intro:
        "2025年に llama.cpp へ埋め込みモデルとリランキングモデルの対応をコントリビュートし、GGUFへの変換と推論グラフの実装を行いました。",
      pullRequests: {
        neobert: "NeoBERTへの対応",
        distilbert: "DistilBERTへの対応",
        bertRerank: "BERT系列分類モデルによるリランキング",
        geglu: "GEGLU活性化関数",
        replicaSet: "MongoDBレプリカセット対応",
      },
      all: "llama.cppでマージされたプルリクエスト一覧",
    },
    experience: {
      title: "経歴",
      items: [
        {
          company: "avatarin",
          location: "東京",
          roles: [
            { title: "AIチームリード", period: "2026年1月〜現在" },
            { title: "AIエンジニア", period: "2025年10月〜2026年1月" },
          ],
          highlights: [
            "テキストと画像が混在する文書を扱う企業向けプラットフォーム「avatarin EMI」の開発チームをリードしています。",
            "文書の解析からリランキングまでのパイプラインを構築し、キャッシュとクエリの絞り込みで検索処理を約25%削減しました。",
            "質問応答と航空券予約のためのガイド付き対話エージェントを開発し、LLMの呼び出し回数を半分に削減しました。",
            "Rust製トークナイザーを用いたモデレーションサービスを開発し、PythonのTritonサーバー比で20倍のスループットを達成しました。",
            "LLMサーバーのKVキャッシュ再利用を高めるため、リクエストのクラスタリングとルーティングを設計しました。",
          ],
        },
        {
          company: "Brains Technology",
          location: "東京",
          roles: [{ title: "ソフトウェアエンジニア", period: "2024年11月〜2025年9月" }],
          highlights: [
            "社内文書向けの質問応答システム「ChatEI」と、エージェント型検索製品を開発しました。",
            "検索の改善、llama.cppによる埋め込み処理の高速化、キャッシュ導入により、初回応答時間を3.5秒から2.5秒に短縮しました。",
          ],
        },
        {
          company: "Sun Asterisk Vietnam",
          location: "ハノイ",
          roles: [{ title: "AIエンジニア インターン", period: "2022年5月〜2023年9月" }],
          highlights: [
            "社内向けの納税者確認ツールを開発し、手作業の確認時間を83%削減しました。",
            "テキストからトーキングヘッド動画を生成するプラットフォームのプロトタイプを開発しました。",
          ],
        },
      ],
    },
    writing: {
      engineeringTitle: "MLX Airの記事（英語）",
      engineeringAll: "MLX Airの記事一覧",
    },
    about: {
      paragraphs: [
        "スケジューラ、KVキャッシュ、カーネル、検索パイプラインなど、LLMの推論・サービング基盤を中心に開発しています。",
        "趣味はチェスとサッカーです。",
      ],
      facts: [
        { label: "学歴", value: "ハノイ工科大学 情報技術 学士（2024年）、GPA 3.5" },
        { label: "語学", value: "英語（IELTS 7.0）、日本語（JLPT N3）" },
        { label: "推論", value: "MLX、Metal、llama.cpp、Triton、ONNX、PyTorch" },
        { label: "プログラミング", value: "Python、Rust、Go、C++、JavaScript" },
        { label: "バックエンド", value: "FastAPI、Gin、Node.js、Docker" },
        { label: "データ", value: "PostgreSQL、MongoDB、MySQL、Milvus" },
      ],
    },
  },
};

export function getLocaleContent(locale: Locale): LocaleContent {
  return localeContent[locale];
}
