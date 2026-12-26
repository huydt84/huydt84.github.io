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
    home: string;
    blog: string;
    about: string;
    work: string;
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
    note: string;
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
  projects: { title: string; items: ProjectItem[] }[];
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
      siteTitle: "Dinh Trong Huy, AI engineer",
      siteDescription:
        "Dinh Trong Huy leads an AI team at avatarin in Tokyo and builds MLX Air, an inference server for Apple Silicon.",
    },
    name: "Dinh Trong Huy",
    ui: {
      home: "Home",
      blog: "Blog",
      about: "About",
      work: "Work",
      writing: "Writing",
      language: "Language",
      theme: "Switch between light and dark",
      skipToContent: "Skip to content",
      email: "Email",
      sourceCode: "Source code",
      onThisPage: "On this page",
      comments: "Comments",
      allPosts: "All posts",
      noPosts: "No posts yet.",
      backHome: "Go to the homepage",
      blogDescription: "Notes on how language models are served: caching, batching and memory.",
      notFoundTitle: "This page doesn’t exist",
      notFoundBody: "The address may be mistyped, or the page may have moved.",
      commentsNotConfigured: "Comments are not set up yet.",
    },
    hero: {
      headline: "I’m Huy. I make language models run faster.",
      intro:
        "I lead a team of four engineers at avatarin in Tokyo, building document search and conversational AI. Outside work I write MLX Air, an inference server for Apple Silicon Macs.",
    },
    demo: {
      title: "Twelve requests sharing four GPU slots",
      modes: { static: "Static batching", continuous: "Continuous batching" },
      status: "{done} of {total} requests finished after {step} steps. Slots busy {busy}% of the time.",
      legend: { prompt: "Reading the prompt", output: "Writing tokens", held: "Waiting for the batch to end" },
      note: "Simplified: each request spends two steps on its prompt, then writes one token per step.",
      learnMore: "Read how batching works",
      replay: "Replay",
    },
    mlxAir: {
      description:
        "An OpenAI-compatible inference server for Apple Silicon. A Rust gateway handles HTTP, streaming, queueing and cancellation. A Python worker runs the model on MLX, with its own scheduler, paged KV cache and Metal kernels. It serves chat, speech-to-text and text-to-speech.",
      benchmarkTitle: "What the optimization work changed (lower is better)",
      columns: { model: "Model", metric: "Measured", before: "Before", after: "After" },
      metrics: { timePerToken: "Time per token", timeToFirstToken: "First token, 3,725-token prompt" },
      install: "Install the latest release",
    },
    projects: [
      {
        title: "At work",
        items: [
          {
            name: "avatarin EMI",
            description:
              "Enterprise platform for document search and conversational AI. It handles mixed text and image documents, guided agents, and text and image moderation.",
          },
          {
            name: "ChatEI",
            description:
              "Question answering over company documents, built at Brains Technology, with agents that plan their own searches.",
          },
        ],
      },
      {
        title: "On my own",
        items: [
          {
            name: "SecretGuard",
            url: repo("secret-guard"),
            description:
              "Command-line tool in Go that finds leaked secrets in code, git history, AI agent logs and Docker metadata, then helps you clean them up.",
          },
          {
            name: "Kotoba",
            url: repo("japanese-flashcard"),
            description:
              "Japanese vocabulary app for Vietnamese speakers. Teachers create classes and flashcards; students review on a personal schedule.",
          },
          {
            name: "House Checklist",
            url: repo("house-checklist"),
            description:
              "Apartment-hunting app for Japan. Keep a shortlist, take notes at viewings, and compare up to four apartments by cost and commute. You can fill it in offline and invite others to search with you.",
          },
          {
            name: "Trip planner",
            url: repo("travel-plan"),
            description:
              "Live itinerary for group trips that shows what is happening now and counts down to what comes next. Members can comment and suggest changes, and the group can track its expenses.",
          },
          {
            name: "Gmail assistant",
            url: repo("google-management"),
            description:
              "Rust service that sorts incoming mail, summarizes what matters with a local model on MLX Air, and messages me on Telegram.",
          },
          {
            name: "Vietnamese text-to-speech",
            description:
              "Graduation thesis: five regional voices trained on a dataset I built, and a pipeline that turns online news into audio.",
          },
        ],
      },
    ],
    openSource: {
      title: "Open source",
      intro:
        "In 2025 I added embedding and reranking models to llama.cpp, a C/C++ inference engine, by converting them to GGUF and writing their inference graphs.",
      pullRequests: {
        neobert: "Support for NeoBERT",
        distilbert: "Support for DistilBERT",
        bertRerank: "Reranking with BERT sequence classifiers",
        geglu: "GEGLU activation function",
        replicaSet: "MongoDB replica sets in test containers",
      },
      all: "All my merged llama.cpp pull requests",
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "avatarin",
          location: "Tokyo",
          roles: [
            { title: "AI Team Lead", period: "Jan 2026 to now" },
            { title: "AI Engineer", period: "Oct 2025 to Jan 2026" },
          ],
          highlights: [
            "Lead four engineers building document search and conversational AI in production.",
            "Built the document pipeline from parsing to reranking, and cut search operations by about 25% with caching and query filtering.",
            "Built guided agents for Q&A and flight booking, and halved the number of LLM calls they make.",
            "Wrote a moderation service with a Rust tokenizer that handles 20 times the throughput of the Python Triton server.",
            "Designed request clustering and routing so LLM servers reuse more of their KV cache.",
          ],
        },
        {
          company: "Brains Technology",
          location: "Tokyo",
          roles: [{ title: "Software Engineer", period: "Nov 2024 to Sep 2025" }],
          highlights: [
            "Built ChatEI and an agent-based search product for enterprise documents.",
            "Cut time to first response from 3.5 s to 2.5 s with faster search, llama.cpp embeddings and caching.",
          ],
        },
        {
          company: "Sun Asterisk Vietnam",
          location: "Hanoi",
          roles: [{ title: "AI Engineer Intern", period: "May 2022 to Sep 2023" }],
          highlights: [
            "Built an internal taxpayer verification tool that cut manual checking time by 83%.",
            "Prototyped a platform that turns text into talking-head videos.",
          ],
        },
      ],
    },
    writing: {
      engineeringTitle: "Engineering notes from MLX Air",
      engineeringAll: "All MLX Air posts",
    },
    about: {
      paragraphs: [
        "I studied information technology at Hanoi University of Science and Technology and have worked in Tokyo since November 2024. Most of my time goes into the layer between a model and the people using it: schedulers, caches, kernels and retrieval.",
        "Away from the keyboard I play chess and football.",
      ],
      facts: [
        { label: "Education", value: "Bachelor’s in Information Technology, Hanoi University of Science and Technology, 2024. GPA 3.5." },
        { label: "Languages", value: "English (IELTS 7.0) and Japanese (JLPT N3)" },
        { label: "Inference", value: "MLX, Metal, llama.cpp, Triton, ONNX, PyTorch" },
        { label: "Programming", value: "Python, Rust, Go, C++, JavaScript" },
        { label: "Services", value: "FastAPI, Gin, Node.js, Docker" },
        { label: "Data", value: "PostgreSQL, MongoDB, MySQL, Milvus" },
      ],
    },
  },
  vi: {
    meta: {
      siteTitle: "Đinh Trọng Huy, kỹ sư AI",
      siteDescription:
        "Đinh Trọng Huy dẫn dắt nhóm AI tại avatarin ở Tokyo và phát triển MLX Air, inference server cho Apple Silicon.",
    },
    name: "Đinh Trọng Huy",
    ui: {
      home: "Trang chủ",
      blog: "Blog",
      about: "Giới thiệu",
      work: "Dự án",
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
      blogDescription: "Ghi chép về cách vận hành mô hình ngôn ngữ: cache, batching và bộ nhớ.",
      notFoundTitle: "Trang này không tồn tại",
      notFoundBody: "Có thể địa chỉ bị gõ sai hoặc trang đã được chuyển đi.",
      commentsNotConfigured: "Phần bình luận chưa được thiết lập.",
    },
    hero: {
      headline: "Tôi là Huy. Tôi giúp mô hình ngôn ngữ chạy nhanh hơn.",
      intro:
        "Tôi dẫn dắt nhóm bốn kỹ sư tại avatarin ở Tokyo, xây dựng hệ thống tìm kiếm tài liệu và AI hội thoại. Ngoài giờ làm, tôi viết MLX Air, một inference server cho máy Mac dùng Apple Silicon.",
    },
    demo: {
      title: "Mười hai request dùng chung bốn slot GPU",
      modes: { static: "Static batching", continuous: "Continuous batching" },
      status: "{done}/{total} request hoàn thành sau {step} bước. Các slot bận {busy}% thời gian.",
      legend: { prompt: "Đọc prompt", output: "Sinh token", held: "Chờ cả batch kết thúc" },
      note: "Mô hình đơn giản hóa: mỗi request mất hai bước để đọc prompt, sau đó sinh một token mỗi bước.",
      learnMore: "Đọc về cách batching hoạt động",
      replay: "Chạy lại",
    },
    mlxAir: {
      description:
        "Inference server cho Apple Silicon, tương thích với API của OpenAI. Gateway viết bằng Rust lo HTTP, streaming, hàng đợi và hủy request. Worker Python chạy mô hình trên MLX với scheduler, paged KV cache và Metal kernel riêng. Hỗ trợ chat, chuyển giọng nói thành văn bản và ngược lại.",
      benchmarkTitle: "Kết quả của quá trình tối ưu (càng thấp càng tốt)",
      columns: { model: "Mô hình", metric: "Chỉ số", before: "Trước", after: "Sau" },
      metrics: { timePerToken: "Thời gian mỗi token", timeToFirstToken: "Token đầu tiên, prompt 3.725 token" },
      install: "Cài bản mới nhất",
    },
    projects: [
      {
        title: "Tại công ty",
        items: [
          {
            name: "avatarin EMI",
            description:
              "Nền tảng tìm kiếm tài liệu và AI hội thoại cho doanh nghiệp. Hệ thống xử lý tài liệu gồm cả văn bản lẫn hình ảnh, agent theo kịch bản, và kiểm duyệt văn bản, hình ảnh.",
          },
          {
            name: "ChatEI",
            description:
              "Sản phẩm hỏi đáp trên tài liệu doanh nghiệp, làm tại Brains Technology, với agent tự lên kế hoạch tìm kiếm.",
          },
        ],
      },
      {
        title: "Dự án cá nhân",
        items: [
          {
            name: "SecretGuard",
            url: repo("secret-guard"),
            description:
              "Công cụ dòng lệnh viết bằng Go, tìm secret bị lộ trong mã nguồn, lịch sử git, log của AI agent và metadata của Docker, rồi hỗ trợ xử lý.",
          },
          {
            name: "Kotoba",
            url: repo("japanese-flashcard"),
            description:
              "Ứng dụng học từ vựng tiếng Nhật cho người Việt. Giáo viên tạo lớp và flashcard, học sinh ôn theo lịch riêng.",
          },
          {
            name: "House Checklist",
            url: repo("house-checklist"),
            description:
              "Ứng dụng tìm thuê nhà ở Nhật. Lưu danh sách nhà quan tâm, ghi chú khi đi xem và so sánh tối đa bốn căn theo chi phí và quãng đường đi lại. Có thể ghi chép khi không có mạng và mời người khác cùng tìm.",
          },
          {
            name: "Lên kế hoạch du lịch",
            url: repo("travel-plan"),
            description:
              "Lịch trình trực tiếp cho chuyến đi theo nhóm, hiển thị hoạt động đang diễn ra và đếm ngược đến hoạt động tiếp theo. Thành viên có thể bình luận, đề xuất thay đổi, và cả nhóm theo dõi được chi phí.",
          },
          {
            name: "Trợ lý Gmail",
            url: repo("google-management"),
            description:
              "Dịch vụ viết bằng Rust, phân loại thư đến, tóm tắt thư quan trọng bằng mô hình chạy cục bộ trên MLX Air và nhắn cho tôi qua Telegram.",
          },
          {
            name: "Chuyển văn bản tiếng Việt thành giọng nói",
            description:
              "Đồ án tốt nghiệp: năm giọng vùng miền huấn luyện trên bộ dữ liệu tự xây dựng, cùng pipeline chuyển tin tức trên mạng thành audio.",
          },
        ],
      },
    ],
    openSource: {
      title: "Mã nguồn mở",
      intro:
        "Năm 2025, tôi thêm các mô hình embedding và reranking vào llama.cpp, một inference engine viết bằng C/C++, bằng cách chuyển chúng sang GGUF và viết đồ thị suy luận.",
      pullRequests: {
        neobert: "Hỗ trợ NeoBERT",
        distilbert: "Hỗ trợ DistilBERT",
        bertRerank: "Reranking bằng BERT phân loại chuỗi",
        geglu: "Hàm kích hoạt GEGLU",
        replicaSet: "MongoDB replica set trong test container",
      },
      all: "Tất cả pull request llama.cpp đã được merge",
    },
    experience: {
      title: "Kinh nghiệm",
      items: [
        {
          company: "avatarin",
          location: "Tokyo",
          roles: [
            { title: "Trưởng nhóm AI", period: "01/2026 đến nay" },
            { title: "Kỹ sư AI", period: "10/2025 đến 01/2026" },
          ],
          highlights: [
            "Dẫn dắt bốn kỹ sư xây dựng hệ thống tìm kiếm tài liệu và AI hội thoại trong môi trường production.",
            "Xây dựng pipeline tài liệu từ parsing đến reranking, giảm khoảng 25% số lượt tìm kiếm nhờ cache và lọc truy vấn.",
            "Xây dựng agent theo kịch bản cho hỏi đáp và đặt vé máy bay, giảm một nửa số lần gọi LLM.",
            "Viết dịch vụ kiểm duyệt dùng tokenizer Rust, throughput cao gấp 20 lần Triton server bằng Python.",
            "Thiết kế cơ chế gom nhóm và định tuyến request để LLM server tái sử dụng KV cache nhiều hơn.",
          ],
        },
        {
          company: "Brains Technology",
          location: "Tokyo",
          roles: [{ title: "Kỹ sư phần mềm", period: "11/2024 đến 09/2025" }],
          highlights: [
            "Xây dựng ChatEI và sản phẩm tìm kiếm dựa trên agent cho tài liệu doanh nghiệp.",
            "Giảm thời gian phản hồi đầu tiên từ 3,5 s xuống 2,5 s nhờ tối ưu tìm kiếm, chạy embedding bằng llama.cpp và cache.",
          ],
        },
        {
          company: "Sun Asterisk Vietnam",
          location: "Hà Nội",
          roles: [{ title: "Thực tập sinh kỹ sư AI", period: "05/2022 đến 09/2023" }],
          highlights: [
            "Xây dựng công cụ nội bộ xác minh người nộp thuế, giảm 83% thời gian kiểm tra thủ công.",
            "Làm bản thử nghiệm nền tảng tạo video người nói từ văn bản.",
          ],
        },
      ],
    },
    writing: {
      engineeringTitle: "Ghi chép kỹ thuật từ MLX Air (tiếng Anh)",
      engineeringAll: "Tất cả bài viết về MLX Air",
    },
    about: {
      paragraphs: [
        "Tôi học Công nghệ Thông tin tại Đại học Bách khoa Hà Nội và làm việc ở Tokyo từ tháng 11 năm 2024. Phần lớn thời gian tôi làm với lớp nằm giữa mô hình và người dùng: scheduler, cache, kernel và hệ thống truy xuất.",
        "Lúc rảnh tôi chơi cờ vua và đá bóng.",
      ],
      facts: [
        { label: "Học vấn", value: "Cử nhân Công nghệ Thông tin, Đại học Bách khoa Hà Nội, 2024. GPA 3.5." },
        { label: "Ngoại ngữ", value: "Tiếng Anh (IELTS 7.0) và tiếng Nhật (JLPT N3)" },
        { label: "Suy luận mô hình", value: "MLX, Metal, llama.cpp, Triton, ONNX, PyTorch" },
        { label: "Lập trình", value: "Python, Rust, Go, C++, JavaScript" },
        { label: "Dịch vụ", value: "FastAPI, Gin, Node.js, Docker" },
        { label: "Dữ liệu", value: "PostgreSQL, MongoDB, MySQL, Milvus" },
      ],
    },
  },
  ja: {
    meta: {
      siteTitle: "Dinh Trong Huy | AIエンジニア",
      siteDescription:
        "東京のavatarinでAIチームを率いるDinh Trong Huyのサイト。Apple Silicon向け推論サーバー「MLX Air」を開発しています。",
    },
    name: "Dinh Trong Huy",
    ui: {
      home: "ホーム",
      blog: "ブログ",
      about: "自己紹介",
      work: "開発",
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
      blogDescription: "言語モデルを動かす仕組みについてのノート。キャッシュ、バッチ処理、メモリなど。",
      notFoundTitle: "ページが見つかりません",
      notFoundBody: "URLが間違っているか、ページが移動した可能性があります。",
      commentsNotConfigured: "コメント欄はまだ設定されていません。",
    },
    hero: {
      headline: "Huyです。言語モデルの推論を速くしています。",
      intro:
        "東京のavatarinで4人のエンジニアチームを率い、文書検索と会話AIを開発しています。個人では、Apple Silicon搭載Mac向けの推論サーバー「MLX Air」を作っています。",
    },
    demo: {
      title: "12件のリクエストで4つのGPUスロットを共有",
      modes: { static: "静的バッチ", continuous: "連続バッチ" },
      status: "{step}ステップで{total}件中{done}件が完了。スロット稼働率は{busy}%。",
      legend: { prompt: "プロンプトを読み込み中", output: "トークンを生成中", held: "バッチの終了待ち" },
      note: "簡略化したモデルです。各リクエストは2ステップでプロンプトを読み、その後1ステップに1トークンを生成します。",
      learnMore: "バッチ処理の仕組みを読む",
      replay: "もう一度再生",
    },
    mlxAir: {
      description:
        "OpenAI互換のApple Silicon向け推論サーバーです。HTTP、ストリーミング、キュー、キャンセルはRust製ゲートウェイが担当し、モデルの実行はMLX上のPythonワーカーが担当します。スケジューラ、ページ化KVキャッシュ、Metalカーネルは自作です。チャット、音声認識、音声合成に対応しています。",
      benchmarkTitle: "最適化による変化（低いほど良い）",
      columns: { model: "モデル", metric: "指標", before: "改善前", after: "改善後" },
      metrics: { timePerToken: "1トークンあたりの時間", timeToFirstToken: "最初のトークンまで（3,725トークンのプロンプト）" },
      install: "最新版をインストール",
    },
    projects: [
      {
        title: "仕事",
        items: [
          {
            name: "avatarin EMI",
            description:
              "文書検索と会話AIのための企業向けプラットフォーム。文章と画像が混在する文書の処理、フローに沿って対話するエージェント、テキストと画像のモデレーションを備えています。",
          },
          {
            name: "ChatEI",
            description: "Brains Technologyで開発した社内文書向けの質問応答製品。エージェントが検索の手順を自分で組み立てます。",
          },
        ],
      },
      {
        title: "個人開発",
        items: [
          {
            name: "SecretGuard",
            url: repo("secret-guard"),
            description:
              "Go製のコマンドラインツール。コード、git履歴、AIエージェントのログ、Dockerのメタデータから漏えいしたシークレットを見つけ、対処を支援します。",
          },
          {
            name: "Kotoba",
            url: repo("japanese-flashcard"),
            description:
              "ベトナム語話者のための日本語単語アプリ。先生がクラスと単語カードを作り、生徒は自分のスケジュールで復習します。",
          },
          {
            name: "House Checklist",
            url: repo("house-checklist"),
            description:
              "日本での賃貸探しのためのアプリ。候補の整理、内見メモ、費用と通勤・移動時間による最大4件の比較ができます。オフラインでも記入でき、一緒に探す人を招待できます。",
          },
          {
            name: "旅行プランナー",
            url: repo("travel-plan"),
            description:
              "グループ旅行のためのライブ旅程表。今の予定を表示し、次の予定までをカウントダウンします。メンバーはコメントや変更の提案ができ、グループの費用も管理できます。",
          },
          {
            name: "Gmailアシスタント",
            url: repo("google-management"),
            description:
              "Rust製のサービス。届いたメールを仕分けし、重要なものをMLX Air上のローカルモデルで要約してTelegramに通知します。",
          },
          {
            name: "ベトナム語音声合成",
            description:
              "卒業研究。自作のデータセットで5種類の方言音声を学習し、オンラインニュースを音声に変換するパイプラインを作りました。",
          },
        ],
      },
    ],
    openSource: {
      title: "オープンソース",
      intro:
        "2025年に、C/C++製の推論エンジンllama.cppへ埋め込みモデルとリランキングモデルの対応を追加しました。GGUFへの変換と推論グラフの実装を担当しています。",
      pullRequests: {
        neobert: "NeoBERTに対応",
        distilbert: "DistilBERTに対応",
        bertRerank: "BERT系列分類モデルによるリランキング",
        geglu: "GEGLU活性化関数",
        replicaSet: "テストコンテナでのMongoDBレプリカセット",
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
            "4人のエンジニアを率い、本番環境の文書検索と会話AIを開発しています。",
            "文書の解析からリランキングまでのパイプラインを構築し、キャッシュとクエリの絞り込みで検索処理を約25%削減しました。",
            "質問応答と航空券予約のための対話エージェントを開発し、LLMの呼び出し回数を半分に減らしました。",
            "Rust製トークナイザーを使ったモデレーションサービスを開発し、PythonのTritonサーバーの20倍のスループットを達成しました。",
            "LLMサーバーのKVキャッシュ再利用を増やすため、リクエストのクラスタリングとルーティングを設計しました。",
          ],
        },
        {
          company: "Brains Technology",
          location: "東京",
          roles: [{ title: "ソフトウェアエンジニア", period: "2024年11月〜2025年9月" }],
          highlights: [
            "ChatEIと、企業文書向けのエージェント型検索製品を開発しました。",
            "検索の改善、llama.cppによる埋め込みの高速化、キャッシュにより、最初の応答までの時間を3.5秒から2.5秒に短縮しました。",
          ],
        },
        {
          company: "Sun Asterisk Vietnam",
          location: "ハノイ",
          roles: [{ title: "AIエンジニア インターン", period: "2022年5月〜2023年9月" }],
          highlights: [
            "社内向けの納税者確認ツールを開発し、手作業の確認時間を83%削減しました。",
            "テキストから人物が話す動画を生成するプラットフォームを試作しました。",
          ],
        },
      ],
    },
    writing: {
      engineeringTitle: "MLX Airの技術ノート（英語）",
      engineeringAll: "MLX Airの記事一覧",
    },
    about: {
      paragraphs: [
        "ハノイ工科大学で情報技術を学び、2024年11月から東京で働いています。スケジューラ、キャッシュ、カーネル、検索など、モデルと利用者の間にある層を主に手がけています。",
        "趣味はチェスとサッカーです。",
      ],
      facts: [
        { label: "学歴", value: "ハノイ工科大学 情報技術 学士（2024年）、GPA 3.5" },
        { label: "語学", value: "英語（IELTS 7.0）、日本語（JLPT N3）" },
        { label: "推論", value: "MLX、Metal、llama.cpp、Triton、ONNX、PyTorch" },
        { label: "プログラミング", value: "Python、Rust、Go、C++、JavaScript" },
        { label: "サービス", value: "FastAPI、Gin、Node.js、Docker" },
        { label: "データ", value: "PostgreSQL、MongoDB、MySQL、Milvus" },
      ],
    },
  },
};

export function getLocaleContent(locale: Locale): LocaleContent {
  return localeContent[locale];
}
