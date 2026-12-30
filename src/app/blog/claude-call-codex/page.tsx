import ArticleHeader from "@/components/ArticleHeader";
import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import Code from "@/components/CodeBlock";
import { articleMetadata } from "@/lib/seo";
import PostJsonLd from "@/components/PostJsonLd";
import RelatedPosts from "@/components/RelatedPosts";

export const metadata: Metadata = articleMetadata("/blog/claude-call-codex", {
  title: "讓 Claude Code 呼叫 Codex | 花雪 HanaYukii",
  description:
    "用官方外掛在 Claude Code 裡呼叫 Codex：安裝、review、任務委派、交接與額度注意事項。",
  openGraph: {
    title: "讓 Claude Code 呼叫 Codex",
    description:
      "codex-plugin-cc 安裝、登入、設定與用法，附費用說明。",
    type: "article",
  },
});

function Heading({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="mb-4 mt-12 scroll-mt-20 text-2xl font-bold text-warm">
      {children}
    </h2>
  );
}

export default function ClaudeCallCodex() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <PostJsonLd href="/blog/claude-call-codex" />
      <FadeIn>
        <ArticleHeader href="/blog/claude-call-codex" />
        <p className="mb-8 text-text-muted">
          在 Claude Code 裡用 OpenAI 官方的{" "}
          <a href="https://github.com/openai/codex-plugin-cc" className="prose-link">codex-plugin-cc</a>
          ，就能叫 Codex review、查 bug 或接手修改。Claude 負責主要工作，需要另一個模型檢查時再交出去。
        </p>
      </FadeIn>
      <div className="prose-custom space-y-2 leading-relaxed text-text-muted">
        <FadeIn>
          <Heading id="prereq">準備環境</Heading>
          <p>
            先裝好 Claude Code、Node.js 18.18 以上，以及能使用 Codex CLI 的帳號或 OpenAI API key。
            Free／Go 有 Codex 功能不代表所有入口都能用，CLI 資格請看{" "}
            <a href="https://learn.chatgpt.com/docs/pricing" className="prose-link">目前方案說明</a>。
          </p>
          <Heading id="install">安裝外掛</Heading>
          <p>以下在 Claude Code 裡逐行輸入：</p>
          <Code lang="text">{" /plugin marketplace add openai/codex-plugin-cc\n/plugin install codex@openai-codex\n/reload-plugins\n/codex:setup".trim()}</Code>
          <p>setup 會檢查 Codex CLI。若找不到，可以在終端機手動安裝：</p>
          <Code lang="bash">{"npm install -g @openai/codex"}</Code>
          <Heading id="login">登入 Codex</Heading>
          <p>外掛沿用本機 Codex 登入。還沒登入的話，在終端機執行：</p>
          <Code lang="bash">{"codex login"}</Code>
          <p>使用 API key 時，改用 <code>codex login --with-api-key</code> 從標準輸入讀入金鑰，不要把金鑰貼進對話或提交進 repo。</p>
        </FadeIn>
        <FadeIn>
          <Heading id="usage">呼叫範例</Heading>
          <p>檢查目前修改，放到背景跑：</p>
          <Code lang="text">{"/codex:review --background\n/codex:status\n/codex:result"}</Code>
          <p>檢查分支相對於 main 的變更，或指定想挑戰的設計：</p>
          <Code lang="text">{"/codex:review --base main\n/codex:adversarial-review --base main 檢查快取失效與重試設計"}</Code>
          <p>
            這兩種 review 都是唯讀。一般 review 不接受自訂重點；要指定風險或質疑設計，才用 adversarial review。
          </p>
          <p>需要動手查錯、試修或接續上次任務，用 rescue：</p>
          <Code lang="text">{"/codex:rescue 找出測試失敗原因，做最小修改並驗證\n/codex:rescue --resume 接著處理上一輪發現的問題"}</Code>
          <p>
            也可以直接對 Claude 說「請 Codex review 這份 diff」。委派修改時，別讓兩邊同時改同一批檔案；
            背景工作可用 <code>/codex:cancel</code> 取消。
          </p>
        </FadeIn>
        <FadeIn>
          <Heading id="tmux">長期合作：讓 Codex 待在 tmux</Heading>
          <p>
            單次 review 用外掛就夠。要讓同一個 Codex 記得前幾輪的背景，可以把它開在 tmux，由 Claude 送訊息、等報告檔：
          </p>
          <Code lang="bash">{[
            "# 開一個固定的 Codex；要接舊對話就改成 codex resume <SESSION_ID>",
            'tmux new -d -s codex-review -c ~/my-repo "codex"',
            "",
            "# 送工作：-l 代表照原文輸入，Enter 分開送",
            'tmux send-keys -t codex-review -l "讀 review-task.md，照裡面的要求做"',
            "tmux send-keys -t codex-review Enter",
            "",
            "# 看畫面，確認它真的開始做",
            "tmux capture-pane -p -t codex-review",
            "",
            "# 等報告；每件工作都用新檔名，才不會讀到上一輪的",
            "until [ -s review-02.md ]; do sleep 15; done",
          ].join("\n")}</Code>
          <p>
            訊息送出不等於收到。文字可能卡在輸入列，這時看過畫面再補一次 Enter，不要整段重貼。
            畫面上有選單就先停手：我遇過額度偏低時跳出換模型的選單，腳本多按的 Enter 直接選了小模型，那幾份 review 只好重做。
          </p>
          <Heading id="review-prompt">Review 的 prompt</Heading>
          <p>
            最有用的是請 Codex 動手推翻結論，不是再看一遍。有次它把我們打算用的修法拿到副本上試，
            證明正常情況也會被報成錯誤，送出前就改掉了。<code>review-task.md</code> 大概這樣寫：
          </p>
          <Code lang="text">{[
            "審查 <COMMIT>，上次的結論在 review-01.md，不用重做。",
            "",
            "1. 上次的問題修好了嗎？用原本的反例再跑一次。",
            "2. 拿掉修正後，新測試會不會失敗？",
            "3. 和 main 相比，有沒有變差的情況？",
            "",
            "範圍：既有檔案只讀，實驗放在 /tmp/codex-review。",
            "禁止：安裝或下載套件、push、對外留言、刪除檔案。",
            "輸出：寫到 review-02.md，15 行內，第一行寫結論。",
            "      實測、推論、沒確認的分開寫。",
          ].join("\n")}</Code>
          <p>
            禁止事項要寫出來，我就遇過沒寫不能安裝，它自己下載了一大包套件。但這只是口頭約定，真正的限制還是看 Codex 的 sandbox 和核准設定。
          </p>
          <p>
            收到報告後，自己讀過關鍵程式碼、重跑反例再決定。它有時會為了很少發生的問題建議擋下變更，
            所以要另外判斷嚴重程度，但也別太快當成小事。
          </p>
        </FadeIn>
        <FadeIn>
          <Heading id="handoff">換到 Codex 繼續做</Heading>
          <p>
            上面都是請 Codex 做完再回報。若要整個換過去，可以帶對話，也可以只帶檔案。
          </p>
          <p>
            還在 Claude Code 裡，就用 <code>/codex:transfer</code> 匯入目前對話，再執行它給的{" "}
            <code>codex resume</code> 指令。外掛要 1.0.5 以上，Codex 太舊也要先更新。
          </p>
          <p>
            已經離開 Claude Code，就開 Codex 輸入 <code>/import</code>，選 Claude Code 和要接的對話。
            這是 Codex CLI 0.140.0 加入的內建功能，不用裝外掛，可匯入最近 30 天內最多 50 段對話；設定與限制見{" "}
            <a href="https://learn.chatgpt.com/docs/import" className="prose-link">匯入說明</a>。
          </p>
          <p>
            對話太長、中途繞了很多路，或是要換人接手時，只交接檔案比較乾淨。先請 Claude 停在一個段落：
          </p>
          <Code lang="text">{"先做完 TASK.md 的第 1、2 步並跑測試，然後更新 PROGRESS.md 就停手。\n寫下：完成了什麼、做過哪些決定、測試指令與結果、下一步。"}</Code>
          <p>再到同一個資料夾開 Codex：</p>
          <Code lang="text">{"讀 TASK.md 和 PROGRESS.md，先用 git status、git diff 和測試確認目前狀態，\n再接著做第 3、4 步，最後跑完整測試並更新 PROGRESS.md。"}</Code>
          <p>
            PROGRESS.md 只放這次任務的進度。編譯指令、程式風格這類長期規則放 <code>AGENTS.md</code>，兩邊都能讀：
            Claude Code 從 2.1.277 起，在沒有 <code>CLAUDE.md</code> 時會直接讀它；已經有的話，在{" "}
            <code>CLAUDE.md</code> 加一行 <code>@AGENTS.md</code>。細節見{" "}
            <a href="https://code.claude.com/docs/en/memory#agents-md" className="prose-link">Claude Code 文件</a>。
          </p>
        </FadeIn>
        <FadeIn>
          <Heading id="config">模型先用預設</Heading>
          <p>
            不必先改設定檔。需要固定模型時，再從{" "}
            <a href="https://learn.chatgpt.com/docs/models" className="prose-link">帳號與使用介面支援的模型</a>
            選擇。舊範例的 <code>gpt-5.4-mini</code> 已退出 ChatGPT 登入的 Codex，不要再直接照抄；
            API key 的模型供應另計。
          </p>
          <Heading id="cost">額度與費用</Heading>
          <p>
            Claude 和 Codex 分別計算用量。Codex 用 ChatGPT 登入時走方案額度，用 API key 時走 OpenAI API 計費，
            兩者分開。不要只憑「輕度／重度」決定哪種划算，先看自己的額度與任務量。
          </p>
          <p>
            方案與可用入口以 <a href="https://learn.chatgpt.com/docs/pricing" className="prose-link">官方定價頁</a> 為準；
            外掛最新指令看 <a href="https://github.com/openai/codex-plugin-cc" className="prose-link">README</a>。
          </p>
          <Heading id="reverse">反過來呼叫 Claude</Heading>
          <p>
            Codex 委派給 Claude 模型要用 <code>claude -p</code>，不是只暴露工具的 <code>claude mcp serve</code>。
            範例與權限設定放在〈<Link href="/blog/codex-call-claude" className="prose-link">讓 Codex 呼叫 Claude Code</Link>〉。
          </p>
          <p className="mt-6 text-sm text-text-muted">2026-12-30 依官方文件補上交接做法；tmux 與 review 的部分來自實際使用（codex-cli 0.179.0），交接流程未實測。</p>
        </FadeIn>
      </div>
      <RelatedPosts href="/blog/claude-call-codex" />
    </article>
  );
}
