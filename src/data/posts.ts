export type Post = {
  title: string;
  /** 寫下來的那天 */
  date: string;
  /** Optional last-revised date (ISO). Falls back to `date` for dateModified. */
  updated?: string;
  /**
   * 事情發生的那天：contest round 的日期、live 的日期、離職的那天。
   * 跟 date 是兩回事——CF2217F 是某一場 round，TIF 是八月的某一天在お台場，
   * 但站上目前只記得我坐下來打字的那天。有值才會顯示。
   */
  occurred?: string;
  /** 外部識別碼與原題／原場次連結 */
  source?: { id: string; url: string };
  summary: string;
  tags: string[];
  tagStyle: string;
  href: string | null;
  hot?: boolean;
};

// tagStyle convention（只放文字色；tag 的〔〕外框由 globals.css 的 .tag 生成）:
//   text-primary  →  technical writeups (CP, C++, SWE, Web3, system design)
//   text-accent   →  personal essays / life / career narratives

export const posts: Post[] = [
  {
    title: "2026，跟 AI 的年度回顧",
    date: "2026-12-28",
    summary: "同一句 prompt，Codex 記得字幕字體太醜，ChatGPT 記得牛肉湯有點甜。翻了一下今年的對話跟 Git 紀錄，也幫兩邊補點進度。",
    tags: ["Life", "AI"],
    tagStyle: "text-accent",
    href: "/blog/ai-2026",
  },
  {
    title: "2026 偶像現場回顧",
    date: "2026-12-26",
    summary: "今年依然看了很多星塵系的現場，不過應該也是入坑日偶以來，聽最多不同團的一年。",
    tags: ["Life", "Idol"],
    tagStyle: "text-accent",
    href: "/blog/idol-2026",
  },
  {
    title: "C++ std::expected 用法入門",
    date: "2026-11-30",
    summary: "用字串轉整數的小例子，比較失敗回傳 -1、optional 與 expected，看看怎麼取成功值和錯誤原因。",
    tags: ["C++"],
    tagStyle: "text-primary",
    href: "/blog/cpp-expected",
  },
  {
    title: "用 AI 剪新加坡旅行 Vlog",
    date: "2026-10-18",
    summary: "準備好照片和影片，讓 Claude、Codex 整理單場精華與整週旅行。記錄選段、補字卡、調整聲音，以及看完初版後怎麼修改。",
    tags: ["AI", "Video", "Life"],
    tagStyle: "text-accent",
    href: "/blog/ai-vlog-notes",
  },
  {
    title: "SoraChi 製作筆記",
    date: "2026-10-18",
    summary: "有了 Jabiko 的經驗，再做 SoraChi 順了很多。記錄零基礎教材、雲朵角色與介面、本機進度，以及登入與私人回報的設計。",
    tags: ["Web", "AI", "Side Project"],
    tagStyle: "text-primary",
    href: "/blog/sorachi-dev-notes",
  },
  {
    title: "SoraChi：日文入門與使用說明",
    date: "2026-10-18",
    summary: "給零基礎、想學一點旅遊日文的人。從五十音、基礎句型開始，也可以直接查常用語；整理各個入口與進度備份的用法。",
    tags: ["Japanese", "Side Project"],
    tagStyle: "text-primary",
    href: "/blog/sorachi-guide",
  },
  {
    title: "C++ atomic 用法入門",
    date: "2026-09-27",
    updated: "2026-09-28",
    summary:
      "從多人加同一個計數器開始，認識 atomic、load、store 與 fetch_add，再比較 relaxed 計數和 release／acquire 交接資料。",
    tags: ["C++", "Concurrency"],
    tagStyle: "text-primary",
    href: "/blog/cpp-atomic-relaxed",
    hot: true,
  },
  {
    title: "用 Astra 6 當單人字幕組",
    date: "2026-09-13",
    summary: "受同好 UP 主鼓勵，幫自己喜歡的 live 上字幕。AI 處理大部分流程，人工標色、審稿與校對，也順手做了歌割校對介面。",
    tags: ["AI", "Idol", "Translation"],
    tagStyle: "text-primary",
    href: "/blog/astra-6-subtitle-workflow",
  },
  {
    title: "八月翻的偶像歌詞",
    date: "2026-08-28",
    updated: "2026-08-31",
    summary:
      "趕在 SWEET STEADY 第一次 Arena 公演前一天翻一首，把中文翻譯、成員色、歌割和現場 call 整理成七篇，公演結束後又接著寫了三篇蝦中。",
    tags: ["Idol", "Japanese", "Translation"],
    tagStyle: "text-accent",
    href: "/blog/idol-lyrics-translation-series",
  },
  {
    title: "文字浮水印怎麼藏進 AI 回答？",
    date: "2026-08-13",
    summary:
      "先從 LLM 如何替下一個 token 分配機率講起，再用 green / red 分組解釋文字浮水印如何留下統計訊號，以及局部修改為什麼不一定會洗掉它。",
    tags: ["AI", "Algorithm"],
    tagStyle: "text-primary",
    href: "/blog/llm-text-watermark",
  },
  {
    title: "抓 YouTube 字幕，整理成文章",
    date: "2026-07-22",
    updated: "2026-07-23",
    summary:
      "實際跑過的 YouTube 轉錄流程：先抓現成字幕，會員影片從瀏覽器攔 timedtext，再來才是音訊跑 Whisper；含常見錯誤排查，跟逐字稿到筆記與文章的整理法。",
    tags: ["AI", "Tooling"],
    tagStyle: "text-primary",
    href: "/blog/video-to-article-workflow",
  },
  {
    title: "讓 Codex 呼叫 Claude Code",
    date: "2026-07-21",
    updated: "2026-10-15",
    summary:
      "用 claude -p 與 Codex skill 委派讀 code、查錯與 review，整理權限限制和額度注意事項。",
    tags: ["AI", "Tooling"],
    tagStyle: "text-primary",
    href: "/blog/codex-call-claude",
  },
  // 2026-08 從 jabiko.app/blog 搬回來的六篇日文文章，先當草稿（href: null）等逐篇看過。
  {
    title: "日文國名整理",
    date: "2026-07-20",
    summary:
      "整理ドイツ、イギリス、オランダ等日文國名的來源，以及米・英・独・仏等縮寫、「国」的讀法和常見後綴。",
    tags: ["Japanese"],
    tagStyle: "text-accent",
    href: null,
  },
  {
    title: "又快到 TIF 的季節，重看去年的 TEAM SHACHI Respect Stage",
    date: "2026-07-19",
    summary:
      "又快到 TIF 的季節，重看去年 TEAM SHACHI 的 Respect Stage：一團一首歌，以及後來才知道也是最後一次 TIF 的 ukka。",
    tags: ["Idol", "TIF", "TEAM SHACHI"],
    tagStyle: "text-accent",
    href: "/blog/tif-2025-shachi-respect-stage",
  },
  {
    title: "AtCoder ABC 467 G Many Sweets Problem",
    date: "2026-07-19",
    summary:
      "帶單點修改的「區間吃糖到 ≥ k 最少顆數」。merge-sort tree 每節點掛 Fenwick 支援改值，再把 index / value 對調、用 kth-element 式 descent 省掉外層二分的 log。",
    tags: ["Competitive Programming", "Segment Tree"],
    tagStyle: "text-primary",
    source: { id: "ABC 467 G", url: "https://atcoder.jp/contests/abc467/tasks/abc467_g" },
    href: "/blog/abc467g-many-sweets",
  },
  {
    title: "去日本點餐，店員問什麼、怎麼回",
    date: "2026-07-13",
    summary:
      "從進店、點餐、套餐與袋子一路到結帳，整理日本餐廳、咖啡店和便利商店常見問句、自然回答與店規注意事項。",
    tags: ["Japanese", "Travel"],
    tagStyle: "text-accent",
    href: null,
  },
  {
    title: "除了おいしい，還能怎麼形容味道？",
    date: "2026-07-13",
    summary:
      "整理あっさり、こってり、サクサク、もちもち等味道與口感日文，也收錄吃完拉麵後對店員說的自然句子。",
    tags: ["Japanese"],
    tagStyle: "text-accent",
    href: null,
  },
  {
    title: "蝦中是什麼？〈えびチリ、はじめました〉日文筆記",
    date: "2026-07-12",
    summary:
      "從私立恵比寿中学簡稱「エビ中」的由來開始，拆解〈えびチリ、はじめました〉裡的町中華、中文、麻將、南美國名、流行甜點與實用口語。",
    tags: ["Japanese", "Idol", "エビ中"],
    tagStyle: "text-accent",
    href: null,
  },
  {
    title: "跟著 SWEET STEP 學日文",
    date: "2026-07-06",
    summary:
      "從 SWEET STEADY〈SWEET STEP〉學 ありのまま、強がる、素直、口上常見詞與偶像歌裡的細膩語感。",
    tags: ["Japanese", "Idol", "SWEET STEADY"],
    tagStyle: "text-accent",
    href: null,
  },
  {
    title: "跟著〈超最強〉學推し活日文",
    date: "2026-07-06",
    summary:
      "從超ときめき♡宣伝部〈超最強〉學推し活、布教、トレカ、レス、尊い、過去一等偶像歌常見日文，理解かわいい call 和推し活的雙向循環。",
    tags: ["Japanese", "Idol", "超ときめき♡宣伝部"],
    tagStyle: "text-accent",
    href: null,
  },
  {
    title: "Jabiko：JLPT 自習網站",
    date: "2026-06-24",
    summary:
      "近期做的 JLPT 自習網站，從基礎變化一路練到 N1，答錯的題目會自動排進複習。這篇記錄目前的練習模式和設計。",
    tags: ["AI", "Frontend"],
    tagStyle: "text-primary",
    href: "/blog/jabiko-jlpt-app",
  },
  {
    title: "讓 AI 出 JLPT 題目，再互相抓錯",
    date: "2026-06-24",
    summary:
      "讓 subagent 和 Codex 平行出題、互相審查，再用 lint、dry-run 和讀音驗證擋掉近義雙解。",
    tags: ["AI", "Software Engineering"],
    tagStyle: "text-primary",
    href: "/blog/ai-exam-authoring-workflow",
  },
  {
    title: "讓 Claude Code 呼叫 Codex",
    date: "2026-06-16",
    updated: "2026-12-30",
    summary:
      "用官方外掛在 Claude Code 裡呼叫 Codex：安裝、review、任務委派、交接與額度注意事項。",
    tags: ["AI", "Tooling"],
    tagStyle: "text-primary",
    href: "/blog/claude-call-codex",
  },
  {
    title: "C++ 多型：靜態(template) vs 動態(virtual)",
    date: "2026-06-16",
    summary:
      "同一介面、不同行為，C++ 有兩條路：動態多型（virtual，執行期分派）與靜態多型（template / CRTP，編譯期分派）。以例子對照，附 concept 與選用時機。",
    tags: ["C++", "Performance"],
    tagStyle: "text-primary",
    href: "/blog/cpp-polymorphism",
  },
  {
    title: "C++ 反射入門",
    date: "2026-06-16",
    summary:
      "反射就是程式檢視自己的型別與結構。C++ 一直做得克難：執行期靠 RTTI、編譯期靠 type_traits，要列欄位得靠第三方庫，而 C++26 的 static reflection 把它變成語言內建。搭配簡單例子，順便對照其他語言。",
    tags: ["C++", "Reflection"],
    tagStyle: "text-primary",
    href: "/blog/cpp-reflection",
  },
  {
    title: "C++20 的 std::span 應用整理",
    date: "2026-06-10",
    summary:
      "std::span 把 vector、array、指標加長度收成同一個介面：基本用法、subspan 切片、static extent，還有 span<const T> 跟 const span<T> 不是同一回事的坑。",
    tags: ["C++", "C++20"],
    tagStyle: "text-primary",
    href: "/blog/cpp-span",
  },
  {
    title: "TEAM SHACHI 最終曲「晴れ晴れ」歌詞翻譯與心得",
    date: "2026-05-27",
    summary:
      "youth case 寫給 TEAM SHACHI 的畢業曲〈晴れ晴れ〉。在 THE FINAL 聽到這首歌後，整理了一些歌詞翻譯和自己的感想。",
    tags: ["Idol", "Live", "Life"],
    tagStyle: "text-accent",
    href: "/blog/shachi-harebare",
  },
  {
    title: "C++20 的 std::format 語法整理",
    date: "2026-05-26",
    summary:
      "std::format 格式語法速記：對齊寬度、浮點數的 precision 與 type，還有 precision 在浮點數跟字串上語義不同的坑。",
    tags: ["C++", "C++20"],
    tagStyle: "text-primary",
    href: "/blog/cpp-format",
  },
  {
    title: "TEAM SHACHI —「マジ感謝」歌詞翻譯",
    date: "2026-05-25",
    summary:
      "TEAM SHACHI「マジ感謝」歌詞翻譯與心得。解散、畢業、最後一場 live，都很適合拿它來收尾。",
    tags: ["Idol", "Life"],
    tagStyle: "text-accent",
    href: "/blog/maji-kansha",
  },
  {
    title: "ukka Final Chapter",
    date: "2026-05-25",
    summary:
      "看完 ukka 最後一場 live 後的感想。才剛開始追就遇上解散，記下這一年的現場、喜歡上的成員，還有最後一天的不甘心。",
    tags: ["Idol", "Live", "Life"],
    tagStyle: "text-accent",
    href: "/blog/ukka-final-chapter",
  },
  {
    title: "推し清單",
    date: "2026-05-25",
    summary:
      "從 Stardust 起點，到現在主要在追、已解散的推、以前喜歡偶爾看、觀望中的團。成員名以代表色標示。",
    tags: ["Idol", "Life"],
    tagStyle: "text-accent",
    href: "/blog/oshi-list",
  },
  {
    title: "高嶺のなでしこ — 生きてりゃいい 歌詞翻譯",
    date: "2026-05-14",
    summary:
      "高嶺のなでしこ「生きてりゃいい」歌詞翻譯。エースコック はるさめキャンペーン主題曲，shito・中西作詞作曲，HoneyWorks 編曲。",
    tags: ["Idol", "takaneko"],
    tagStyle: "text-accent",
    href: "/blog/takaneko-ikite-ryaii",
  },
  {
    title: "AtCoder ABC 456 F Plan Holidays",
    date: "2026-05-03",
    summary:
      "把買假日問題轉成最大不相鄰省略和，並用線段樹「左右端狀態相依」模式維護動態查詢。順便整理 max subarray sum 同模式的對照。",
    tags: ["Competitive Programming", "Segment Tree"],
    tagStyle: "text-primary",
    source: { id: "ABC 456 F", url: "https://atcoder.jp/contests/abc456/tasks/abc456_f" },
    href: "/blog/abc456f-plan-holidays",
  },
  {
    title: "牛市放大效應與 KOL",
    date: "2026-05-02",
    updated: "2026-07-22",
    summary:
      "從 D 大、JAM 到 Google RSU，回頭看牛市怎麼放大個人魅力，以及當時配置太集中的問題。",
    tags: ["Life", "投資"],
    tagStyle: "text-accent",
    href: "/blog/kol-bull-market-amplifier",
  },
  {
    title: "Cursor Teams 年繳踩雷紀錄",
    date: "2026-04-29",
    summary:
      "公司用 Cursor Teams 年繳遇到的 seat billing 爭議：email rotation 被當成新增 seat，已付費 seat 沒人能用卻繼續被收錢。簡短紀錄一下。",
    tags: ["雜談", "SaaS"],
    tagStyle: "text-accent",
    href: "/blog/cursor-billing-dispute",
  },
  {
    title: "文件在 AI 時代的價值",
    date: "2026-04-19",
    summary:
      "把設計、限制和決定寫下來，讓團隊、AI 和之後接手的人少猜一點。整理文件在開發與 review 裡的用法。",
    tags: ["Software Engineering", "AI"],
    tagStyle: "text-primary",
    href: "/blog/documentation-ai-era",
  },
  {
    title: "各大 Online Judge 介紹",
    date: "2026-04-17",
    summary:
      "從台灣的 ZeroJudge、TIOJ 到 Codeforces、AtCoder、LeetCode，主流 OJ 的特色、適合誰、怎麼用。給想入坑 CP 或不知道往哪邊練的人。",
    tags: ["Competitive Programming"],
    tagStyle: "text-primary",
    href: "/blog/online-judge-guide",
  },
  {
    title: "LeetCode 2463 Minimum Total Distance Traveled",
    date: "2026-04-15",
    summary:
      "直觀的二維匹配 DP，但轉移的實作不太直觀。每日一題的好題。",
    tags: ["Algorithm", "DP"],
    tagStyle: "text-primary",
    source: { id: "LC 2463", url: "https://leetcode.com/problems/minimum-total-distance-traveled/" },
    href: "/blog/lc-2463",
  },
  {
    title: "程式競賽生涯回顧隨筆",
    date: "2026-04-14",
    summary:
      "從計概作業太難開始刷題，一路打到 ICPC 金牌。記下大學比賽、出國參賽，以及後來工作上用到的東西。",
    tags: ["Competitive Programming", "Personal"],
    tagStyle: "text-accent",
    href: "/blog/cp-career-memoir",
    hot: true,
  },
  {
    title: "LeetCode Weekly Contest 497 Q4 Good Subsequence Queries",
    date: "2026-04-12",
    summary:
      "Segment Tree 維護 GCD，分 case 討論。值域限制讓拿掉誰 GCD 都不為 1 只在很小的 n 才可能。",
    tags: ["Competitive Programming", "Number Theory"],
    tagStyle: "text-primary",
    source: { id: "LC WC 497 Q4", url: "https://leetcode.com/contest/weekly-contest-497/" },
    href: "/blog/lc-wc497-q4",
  },
  {
    title: "區塊鏈日報 RESET 活動心得",
    date: "2026-04-12",
    summary:
      "去看了一場心理成長活動，記下現場安排、內容包裝與銷售設計，也回頭想想平常怎麼看這類內容。",
    tags: ["Life", "觀察"],
    tagStyle: "text-accent",
    href: "/blog/reset-influence-analysis",
  },
  {
    title: "CF2217F Interval Game",
    date: "2026-04-08",
    summary:
      "Nim + XOR 加法恆等式 + Digit DP。把區間博弈轉成 Nim，再用代數轉換拆解 counting。",
    tags: ["Competitive Programming", "Game Theory"],
    tagStyle: "text-primary",
    source: { id: "CF 2217F", url: "https://codeforces.com/contest/2217/problem/F" },
    href: "/blog/cf2217f",
  },
  {
    title: "2025 偶像現場全紀錄",
    date: "2026-04-08",
    summary:
      "2025 年重新開始跑偶像現場的紀錄。從桃草、蝦中、SHACHI 到高嶺のなでしこ，寫下看過哪些場，又是怎麼一路接回來的。",
    tags: ["Life", "Idol"],
    tagStyle: "text-accent",
    href: "/blog/idol-2025",
  },
  {
    title: "從 Midnight 看隱私鏈技術",
    date: "2026-04-06",
    summary:
      "用 Midnight Network 當例子，整理 ZK-SNARKs、雙狀態架構和選擇性揭露，也比較幾種隱私方案的差別。",
    tags: ["Web3", "Privacy"],
    tagStyle: "text-primary",
    href: "/blog/privacy-chain-midnight",
  },
  {
    title: "離開 Google 半年後的轉職紀錄",
    date: "2026-04-06",
    summary:
      "在 Google Cloud 待了三年後裸辭。工作量不算大，但內容跟期待的落差越來越大，最後決定去早期 AI 新創。",
    tags: ["Career", "Personal"],
    tagStyle: "text-accent",
    href: "/blog/leaving-google",
    hot: true,
  },
  {
    title: "搞懂 Dependency Injection",
    date: "2026-04-06",
    summary:
      "從外部傳入需要的物件，讓測試與替換實作更容易。用例子拆解 constructor injection 和 interface 的使用時機。",
    tags: ["Design Pattern", "Software Engineering"],
    tagStyle: "text-primary",
    href: "/blog/dependency-injection",
  },
  {
    title: "C++ 編譯期可以做的五件事",
    date: "2026-03-31",
    summary:
      "從 constexpr 到 LUT 生成，整理五個實用技巧，以及哪些工作值得提前到編譯期做。",
    tags: ["C++", "Performance"],
    tagStyle: "text-primary",
    href: "/blog/cpp-compile-time-optimization",
  },
  {
    title: "SSO 跟 Copy Elision：編譯器與標準庫做的事",
    date: "2026-03-31",
    summary:
      "std::string 不一定用 heap？return 時加 std::move 反而更慢？拆解編譯器與標準庫在背後做的事。",
    tags: ["C++", "Performance", "Memory"],
    tagStyle: "text-primary",
    href: "/blog/cpp-secret-optimizations-1",
  },
  {
    title: "Padding、Vtable、Smart Pointer 的成本",
    date: "2026-03-31",
    summary:
      "sizeof 不是你想的那樣、virtual 讓物件膨脹 4 倍、shared_ptr 的隱藏原子操作代價。",
    tags: ["C++", "Performance", "Memory"],
    tagStyle: "text-primary",
    href: "/blog/cpp-secret-optimizations-2",
  },
  {
    title: "手寫 inplace_vector（C++ 面試題）",
    date: "2026-03-31",
    summary:
      "世界頂級量化交易公司的面試，面試官劍橋畢業，從零實作 inplace_vector：aligned storage、placement new、Rule of Five。",
    tags: ["C++", "C++26", "Interview"],
    tagStyle: "text-primary",
    href: "/blog/cpp-inplace-vector",
  },
  {
    title: "HFT 面試的六道 C++ 效能題",
    date: "2026-03-31",
    summary:
      "一場 Crypto / HFT 公司的 C++ 面試，涵蓋 string 傳遞、lambda 捕獲、Order Book 設計等六道效能分析題。",
    tags: ["C++", "Interview", "HFT"],
    tagStyle: "text-primary",
    href: "/blog/cpp-interview-performance-analysis",
  },
];

export const hotPosts = posts
  .filter((p) => p.hot)
  .sort((a, b) => b.date.localeCompare(a.date));
export const recentPosts = posts.filter((p) => !p.hot && p.href);
