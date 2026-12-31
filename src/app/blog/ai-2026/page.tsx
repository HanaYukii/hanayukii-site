import Image from "next/image";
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
  openGraph: {
    images: [{ url: "/images/ai-2026/snow.jpg", width: 1440, height: 810, alt: "Snow Sparkle 歌割影片畫面" }],
  },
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
        <p>回頭看，2026 還真是泡在 AI 裡的一年。公司之前也用過 Cursor，現在工作上主要用 Claude，自己這邊 Codex 跟 Claude 兩個每月 200 美元的方案也都常駐了。</p>
        <p>平常寫程式開著 Claude，下班回家開 Codex 剪影片，出門在外想問點什麼就拿手機開 ChatGPT。連去日本看演唱會，出發前查交通、散場後想用日文發個感想，到回飯店研究剛剛拍的影片可以剪哪幾段，一路都在跟 AI 聊。</p>
        <p>前幾天看到有人推薦在 Codex 試試看這個 prompt，剛好也快年底了，就跟著試了一下。</p>
        <blockquote className="my-6 border-l-2 border-primary pl-5 text-text">整理我這一年的對話，給我一個年度回顧。</blockquote>
        <p>結果 Codex 連之前嫌字幕字體太醜、叫它不要自己在文章裡加「（笑）」都記得。換去 ChatGPT 問，居然還記得煮牛肉湯第二次加了點醬油，覺得有點偏甜。</p>
        <p>看完兩篇其實都有點感動，感覺就像有個人看著你工作了一整年。</p>
        <p>不過光看這兩篇，大概會以為今年花最多時間在做字幕跟打世紀帝國。花最多時間一起工作的 Claude，除了技術問題以外，倒是很少跟它聊天。</p>
      </FadeIn>
      <FadeIn>
        <Heading id="work">工作</Heading>
        <p>今年換了工作，跑去一家做晶片設計自動化（EDA）的新創。之前寫過一篇<a href="/blog/leaving-google">離開 Google 半年後的轉職紀錄</a>，最近回頭看，當時希望能多做點演算法跟底層相關的東西，這點倒是很符合期待。</p>
        <p>工作上大量用 Claude 寫程式，自己還是會花不少時間看 C++。像是某個物件的生命週期到底從哪裡開始，或是把一段程式的 memory order 放寬會發生什麼事。九月也把一些常用的例子整理成<a href="/blog/cpp-atomic-relaxed">文章</a>放在這邊。</p>
        <p>前幾年看到 AI 又解出了哪一題 Codeforces，還會想點進去看看這題大概什麼難度、換自己要寫多久。最近在看的已經是 AI 又證明了什麼數學問題，還要先搞懂原本的問題在問什麼。</p>
        <p>競程打了這麼多年，自己有一定的程度，更能看出 AI 現在做到的事有多誇張。</p>
        <p>花了這麼多年練寫程式，看到這個進步速度，說完全不焦慮好像也騙人。不過每次有新模型出來，自己也是很想趕快拿手上的東西試試看的那個。</p>
        <p>有時候也會想，2126 年的人回頭看我們這幾年，會不會有點像現在的我們在看工業革命，或是翻上個世紀初的老照片？搞不好那時候人類早就佔領火星了，日常生活也變成現在完全想像不到的樣子。</p>
        <p>他們看到 2026 年，應該會說：「以前居然還有 prompt 這種東西。」</p>
        <p>有趣的是，ChatGPT 在年度回顧裡特別挑了十二月工作卡住時的幾句話來寫。看完覺得好像還是要平衡報導一下，最近 project 有了不少進展，年底其實過得蠻開心的，現在對工作也很有熱忱。</p>
        <p>想想也是，卡住的時候會開個分頁跟它聊半天，做出來之後就繼續做下一個東西了，好像很少特地回去跟它說一聲。</p>
      </FadeIn>
      <FadeIn>
        <Heading id="cp">競程、世紀帝國</Heading>
        <p>ChatGPT 說今年元旦就在看競程題，先問數學模型，再看 code，弄懂之後回了一句「下一題」。二月還很認真訂了 Codeforces 的目標，後來就沒什麼下文了。</p>
        <p>去翻了一下練習 repo，二月到六月其實打了好幾場 Codeforces 跟 AtCoder，七月還整理了一輪 template。後來就沒什麼動力打了。</p>
        <p>八月還有幫老師驗校內賽的題目。正解全過以後，又自己寫了幾份假解，看看哪些寫錯的程式也能過，把測資沒擋到的情況找出來。這件事兩邊的年度回顧都漏掉了。</p>
        <p>九月還有一筆 <a href="https://github.com/HanaYukii/Competitive-Programming/commit/8e91bb778d7acecad64a5c0b4eff6649f5f4145a">ARC 229 跟 Codeforces Round 1119 Div. 3 的解題紀錄</a>，Codex 一開始還漏掉了。</p>
        <p>年中被朋友揪回鍋世紀帝國 II，又練了一陣子 RTS。大學玩星海爭霸 II 的時候有打到大師，不過世紀帝國幾乎是從 0 開始。小時候基本上都是亂玩，兵種克制、科技、流程幾乎沒有概念。</p>
        <p>這次難得有一群實力蠻接近的朋友，到現在還會一起打團戰、爬單挑天梯，蠻好玩的。</p>
        <p>這邊 ChatGPT 的情報也有點落後，還停在單挑 1300 多。現在單挑 1500、團戰 1400 了。</p>
        <p>一開始只是想看高手用中國打阿拉伯都怎麼開，找了幾場紀錄檔，想知道幾分點封建、怎麼配村、後面轉什麼兵。後來跟 Codex 做了一個練功房，連配村的統計都有坑。每項資源各自取中位數，加起來居然會比當時的村民還多。</p>
        <p>最近還跟 Codex 玩起了世紀帝國每日一題。給一個對戰情境，先不要公布答案，等我選完再討論。有時候題目看到一半就想先問，這些情報當下真的看得到嗎？</p>
        <figure className="my-7">
          <a href="https://hanayukii.github.io/aoe2-practice-room/"><Image src="/images/ai-2026/practice.png" width={1250} height={760} alt="世紀帝國 II 練功房，記錄最近幾場點城堡時代時挖金的村民數" className="h-auto w-full rounded-lg border border-border" /></a>
          <figcaption className="mt-2 text-sm">這場點城的時候只有兩個人在挖金。點圖可以看練功房的公開版。</figcaption>
        </figure>
        <p>以前想到這種小工具，光想到還要自己刻前端就有點懶。現在可以先叫 AI 做一版，自己用個幾天再慢慢改。之前想排高嶺のなでしこ最喜歡的十首歌，也順手做了個排序器。當然有些東西做完就沒再打開過，GitHub 上倒是多了不少 repo。</p>
        <p>今年也做了兩個學日文的網站。先做了練 JLPT 的 <a href="/blog/jabiko-jlpt-app">Jabiko</a>，後來又做了給零基礎的 <a href="/blog/sorachi-dev-notes">SoraChi</a>，有了前一次的經驗，做起來順了很多。</p>
        <div className="my-7 grid items-start gap-5 sm:grid-cols-2">
          <figure>
            <a href="/blog/jabiko-jlpt-app"><Image src="/images/jabiko-home.png" width={3072} height={1906} alt="Jabiko JLPT 自習室首頁" className="h-auto w-full rounded-lg border border-border" /></a>
            <figcaption className="mt-2 text-sm">Jabiko，練 JLPT 用</figcaption>
          </figure>
          <figure>
            <a href="/blog/sorachi-dev-notes"><Image src="/images/sorachi/home-compact-20261018.jpg" width={1280} height={684} alt="SoraChi 首頁與雲朵角色" className="h-auto w-full rounded-lg border border-border" /></a>
            <figcaption className="mt-2 text-sm">SoraChi，從五十音開始</figcaption>
          </figure>
        </div>
      </FadeIn>
      <FadeIn>
        <Heading id="video">剪影片、做字幕</Heading>
        <div className="my-6 grid items-center gap-5 sm:grid-cols-[1fr_12rem]">
        <p>十月去新加坡看 F1，想試試看交給 AI 剪 Vlog 可以做到什麼程度。出發前沒特別想腳本，除了賽車，吃飯、走路、沿途風景都隨手拍了一些。回來剪出來的效果意外不錯，<a href="/blog/ai-vlog-notes">成品跟做法放在這篇</a>。至於 F1，下次可能看正賽就好了。</p>
        <a href="/blog/ai-vlog-notes" className="mx-auto max-w-48"><Image src="/images/ai-vlog/singapore-cover.jpg" width={1080} height={1920} className="h-auto w-full rounded-lg" alt="新加坡 F1 夜景，一週旅行 Vlog 封面" /></a>
        </div>
        <p>不過今年剪最多的還是偶像影片，主要發在 B 站。之前也寫過一篇<a href="/blog/astra-6-subtitle-workflow">用 Astra 6 當單人字幕組</a>，記錄平常怎麼做字幕。</p>
        <p>從翻歌詞、上中日字幕，到後來做歌割，想讓大家一邊聽一邊看到現在換誰唱、每個人累計唱了幾秒。做 SWEET STEADY 的〈Snow Sparkle〉時，還加了會上下跑的排名跟飄來飄去的小冰晶。</p>
        <p>最近做得最開心的一支，原片從頭到尾只有一張封面。</p>
        <p>私立恵比寿中学的新歌〈なかよしになろ なにしよかな〉，光是歌名倒過來念就一樣。歌詞裡玩了很多日文接龍的梗，還把告白跟接吻寫在一起，「すきですでキス」也是回文。</p>
        <p>為了讓看中文的人也能跟著玩，試著把接龍的頭尾假名放大，回文就讓動畫往兩邊跑。前幾版還很熱心寫了「正著念」「倒著念」，看完成品覺得動畫都演給你看了，這幾個字實在有點多餘，又叫它拿掉。</p>
        <div className="my-7 grid gap-5 sm:grid-cols-2">
          <figure>
            <a href="/images/ai-2026/snow.jpg"><Image src="/images/ai-2026/snow.jpg" width={1440} height={810} alt="Snow Sparkle 七人合唱畫面與左側的成員演唱時間排名" className="h-auto w-full rounded-lg" /></a>
            <figcaption className="mt-2 text-sm">〈Snow Sparkle〉七人合唱</figcaption>
          </figure>
          <figure>
            <a href="/images/ai-2026/ebichu.jpg"><Image src="/images/ai-2026/ebichu.jpg" width={1440} height={810} alt="蝦中新歌把まさかさ和さかさま排成一組回文" className="h-auto w-full rounded-lg" /></a>
            <figcaption className="mt-2 text-sm">まさかさ，反過來就是さかさま</figcaption>
          </figure>
        </div>
        <p>後來官方公開歌割圖才發現，連第一句都是えま接ゆな，最後再換ゆな接えま。於是又做了一版<a href="https://www.bilibili.com/video/BV1vQ2CzJEtY/">有歌割的 MV</a>。</p>
        <p>以前看日本偶像的影片，常常也在等有沒有人要做中字，結果今年自己做得蠻開心的。有些歌平常循環了幾十次，為了上字幕一句一句對，才第一次注意到歌詞在玩什麼梗。偶爾看到有人留言說終於看懂了，也很開心。</p>
      </FadeIn>
      <FadeIn>
        <Heading id="memories">偶像現場</Heading>
        <p>今年的演唱會另外寫了一篇很長的<a href="/blog/idol-2026">偶像現場回顧</a>。寫的時候一邊讓 AI 幫忙翻以前的對話，一邊自己補。寫到五月高貓那場，還特地補了一段手機不見的事。整個下半場都在擔心手機，連攝可都沒拍到，還好散場後有找到。</p>
        <p>不過那天高貓的會場真的到處都聽得到中文，認識了不少同好，散場後的オフ会也很開心。剛好 ukka 的りな也有來看，三天後去名古屋跟她拍 2S，還跟她說前幾天我們去看了同一場高貓！</p>
        <p>整理到七月，為了搞清楚到底什麼時候開始聽 SWEET STEADY，又跟 AI 一起往前找。六月蝦中剛出〈えびチリ〉的時候，就看過心菜跟えま找她們<a href="https://www.youtube.com/shorts/jwyAxMRogbI">合拍的影片</a>。現在回去看才發現，當時一起拍的剛好就是後來最喜歡的結衣跟莉世。</p>
        <p>那陣子每天被〈SWEET STEP〉洗腦，八月已經坐在ぴあアリーナ MM 看她們第一次的 Arena 單獨公演了。最後<a href="https://www.youtube.com/watch?v=cxrVYbl1sPQ">宣布武道館</a>，台上哭成一團。翻到當天寫的感想，最後一句是「追兩個月就可以參與這麼多劇情，真的可以這麼幸福嗎😭」</p>
        <p>到了十二月，連手機裡都多了一整首<a href="https://www.youtube.com/watch?v=CKB9aaZk3d0">おゆい推しカメラ</a>。冬巡愛知場剛好坐得比較近，這天又是結衣回家鄉，還綁了雙馬尾。開放拍攝的〈ちょーだいHAPPY！〉幾乎整首鏡頭都跟著她跑。</p>
        <p>回去跟 Codex 挑片段，光是要在哪裡收尾就來回改了好幾次。想剪到結衣喊「いっせーの！」，看完第一版覺得差一點，再拉長一點，結果根本還要再唱一兩句才到。後來還跑去翻以前做的歌割，確認這句到底是不是她喊的。</p>
        <p>十二月去看帆華的活動，聽到她跟菜緒一起唱〈Chérie!〉，去年解散場沒聽到的小遺憾，居然在這裡補到了。當天晚上又跑去有明，第一次看ももクリ。十幾年前聽了不知道多少次的〈白い風〉跟〈今宵、ライブの下で〉，終於在現場聽到了，真的有種跨越時空的感動。</p>
        <p>後來請 AI 幫忙修稿，它覺得「跨越時空的感動」太像作文，建議刪掉。可是當天就真的是這種感覺啊。</p>
        <p>平常沒什麼寫日記的習慣，沒想到今年留下來最像日記的東西，居然是跟 AI 的聊天紀錄。</p>
        <p>以後偶爾也該回去補一下後續。</p>
        <p>先回去跟 ChatGPT 說世紀帝國已經 1500 了。</p>
      </FadeIn>
    </div>
    <RelatedPosts href={href} />
  </article>;
}
