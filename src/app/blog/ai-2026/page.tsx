import type { Metadata } from "next";
import ArticleHeader from "@/components/ArticleHeader";
import FadeIn from "@/components/FadeIn";
import PostJsonLd from "@/components/PostJsonLd";
import RelatedPosts from "@/components/RelatedPosts";
import { articleMetadata } from "@/lib/seo";

const href = "/blog/ai-2026";
export const metadata: Metadata = articleMetadata(href, {
  title: "2026，跟 AI 的年度回顧 | 花雪 HanaYukii",
  description: "把同一句 prompt 丟給 ChatGPT 跟 Codex，結果兩邊記得的事情差蠻多的。順便翻了一下今年的對話跟 Git 紀錄。",
});

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="mb-4 mt-12 scroll-mt-20 text-2xl font-bold text-warm">{children}</h2>;
}

export default function Ai2026() {
  return <article className="mx-auto max-w-3xl px-6 py-16">
    <PostJsonLd href={href} />
    <FadeIn><ArticleHeader href={href} /></FadeIn>
    <div className="space-y-4 leading-relaxed text-text-muted [&_p+p]:mt-4 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
      <FadeIn>
        <p>前幾天看到有人推薦在 Codex 試試看這個 prompt，剛好也快年底了，就跟著試了一下。</p>
        <blockquote className="my-6 border-l-2 border-primary pl-5 text-text">整理我這一年的對話，給我一個年度回顧。</blockquote>
        <p>結果 Codex 連之前嫌字幕字體太醜、叫它不要自己在文章裡加「（笑）」都記得。換去 ChatGPT 問，居然還記得煮牛肉湯第二次加了點醬油，覺得有點偏甜。</p>
        <p>看完兩篇其實都有點感動。平常問完就忘了的事情，隔了幾個月再看，連當時在忙什麼都一起想起來了。</p>
        <p>不過光看這兩篇，大概會以為今年花最多時間在做字幕跟打世紀帝國。公司主要的技術工作其實都在 Claude 那邊做，跟它倒是很少聊天。</p>
      </FadeIn>
      <FadeIn>
        <Heading id="work">今年都在跟 AI 做什麼</Heading>
        <p>今年換到做晶片設計自動化（EDA）的新創工作。之前寫過一篇<a href="/blog/leaving-google">離開 Google 半年後的轉職紀錄</a>，最近回頭看，當時希望能多做點演算法跟底層相關的東西，這點倒是很符合期待。</p>
        <p>工作上大量用 Claude 寫程式，自己還是會花不少時間看 C++。像是某個物件的生命週期到底從哪裡開始，或是把一段程式的 memory order 放寬會發生什麼事。九月也把一些常用的例子整理成<a href="/blog/cpp-atomic-relaxed">文章</a>放在這邊。</p>
        <p>有趣的是，ChatGPT 在年度回顧裡特別挑了十二月工作卡住時的幾句話來寫。看完覺得好像還是要平衡報導一下，最近 project 有了不少進展，年底其實過得蠻開心的，現在對工作也很有熱忱。</p>
        <p>想想也是，卡住的時候會開個分頁跟它聊半天，做出來之後就繼續做下一個東西了，好像很少特地回去跟它說一聲。</p>
      </FadeIn>
      <FadeIn>
        <Heading id="cp">後來還有打競程嗎？</Heading>
        <p>ChatGPT 說今年元旦就在看競程題，先問數學模型，再看 code，弄懂之後回了一句「下一題」。二月還很認真訂了 Codeforces 的目標，後來就沒什麼下文了。</p>
        <p>去翻了一下練習 repo，二月到六月其實打了好幾場 Codeforces 跟 AtCoder，最後一筆比賽紀錄是 6/20 的 ABC 463，寫了 A 到 E。後來就沒什麼動力打了，七月倒是還整理了一輪 template。</p>
        <p>倒是八月有幫老師驗校內賽的題目。正解全過以後，又自己寫了幾份假解，看看哪些寫錯的程式也能過，把測資沒擋到的情況找出來。這件事兩邊的年度回顧都漏掉了。</p>
        <p>年底比較常在打的是世紀帝國 II，目前單挑 1500、團戰 1400。這邊 ChatGPT 的情報也有點落後，還停在單挑 1300 多。</p>
        <p>一開始只是想看高手用中國打阿拉伯都怎麼開，找了幾場紀錄檔，想知道幾分點封建、怎麼配村、後面轉什麼兵。後來跟 Codex 做了一個練功房，連配村的統計都有坑。每項資源各自取中位數，加起來居然會比當時的村民還多。</p>
        <p>最近又在玩每日一題。給一個對戰情境，先不要公布答案，等我選完再討論。有時候題目看到一半就想先問，這些情報當下真的看得到嗎？</p>
      </FadeIn>
      <FadeIn>
        <Heading id="video">今年硬碟怎麼這麼快就滿了</Heading>
        <p>十月去新加坡看 F1，想試試看交給 AI 剪 Vlog 可以做到什麼程度。出發前沒特別想腳本，除了賽車，吃飯、走路、沿途風景都隨手拍了一些。回來剪出來的效果意外不錯，<a href="/blog/ai-vlog-notes">成品跟做法放在這篇</a>。至於 F1，下次可能看正賽就好了。</p>
        <p>不過今年剪最多的還是偶像影片，主要發在 B 站。從翻歌詞、上中日字幕，到後來做歌割，想讓大家一邊聽一邊看到現在換誰唱、每個人累計唱了幾秒。做 SWEET STEADY 的〈Snow Sparkle〉時，還加了會上下跑的排名跟飄來飄去的小冰晶。</p>
        <p>最近做得最開心的一支，原片從頭到尾只有一張封面。</p>
        <p>私立恵比寿中学的新歌〈なかよしになろ なにしよかな〉，光是歌名倒過來念就一樣。歌詞裡玩了很多日文接龍的梗，還把告白跟接吻寫在一起，「すきですでキス」也是回文。</p>
        <p>為了讓看中文的人也能跟著玩，試著把接龍的頭尾假名放大，回文就讓動畫往兩邊跑。前幾版還很熱心寫了「正著念」「倒著念」，看完成品覺得動畫都演給你看了，這幾個字實在有點多餘，又叫它拿掉。</p>
        <p>後來官方公開歌割圖才發現，連第一句都是えま接ゆな，最後再換ゆな接えま。又有東西可以改了。</p>
      </FadeIn>
      <FadeIn>
        <Heading id="memories">有去真是太好了</Heading>
        <p>今年的演唱會另外寫了一篇很長的<a href="/blog/idol-2026">偶像現場回顧</a>。寫的時候也一直讓 AI 幫忙翻以前的對話，有幾場自己都想不起來當時有什麼感想，結果連看到一半手機不見、整個下半場都在擔心手機的事也翻出來了。</p>
        <p>ChatGPT 還翻到之前回顧 TEAM SHACHI 名古屋城那場，當時說好冷，有去真是太好了。</p>
        <p>十二月去看帆華的活動，聽到她跟菜緒一起唱〈Chérie!〉，去年解散場沒聽到的小遺憾，居然在這裡補到了。當天晚上又跑去有明，第一次看ももクリ。十幾年前聽了不知道多少次的〈白い風〉跟〈今宵、ライブの下で〉，終於在現場聽到了，真的有種跨越時空的感動。</p>
        <p>後來請 AI 幫忙修稿，它覺得「跨越時空的感動」太像作文，建議刪掉。可是當天就真的是這種感覺啊。</p>
        <p>寫這篇的時候，又一路回顧了今年好多精彩的回憶。也很慶幸這次有把當時隨手打的幾句話留下來。明年除了卡關的時候，偶爾做出什麼很開心的東西，應該也可以順手回去講一下。</p>
        <p>先回去跟 ChatGPT 說世紀帝國已經 1500 了。</p>
      </FadeIn>
    </div>
    <RelatedPosts href={href} />
  </article>;
}
