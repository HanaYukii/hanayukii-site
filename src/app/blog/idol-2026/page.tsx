import Image from "next/image";
import ArticleHeader from "@/components/ArticleHeader";
import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import ArticleIllustration from "@/components/ArticleIllustration";
import { articleMetadata } from "@/lib/seo";
import PostJsonLd from "@/components/PostJsonLd";
import RelatedPosts from "@/components/RelatedPosts";

const href = "/blog/idol-2026";
const description = "今年依然看了很多星塵系的現場，不過應該也是入坑日偶以來，聽最多不同團的一年。";

export const metadata: Metadata = articleMetadata(href, {
  title: "2026 偶像現場回顧 | 花雪 HanaYukii",
  description,
  openGraph: { title: "2026 偶像現場回顧", description, type: "article" },
});

function Photos({ items }: { items: [string, number, number, string][] }) {
  return (
    <div className="my-5 flex items-start gap-2 sm:gap-3">
      {items.map(([name, width, height, alt]) => {
        const src = `/media/idol-2026/photos/${name}`;
        const ratio = width / height;
        return (
          <a key={name} href={src} target="_blank" rel="noopener noreferrer"
             className="min-w-0 overflow-hidden rounded-lg"
             style={{ flex: `${ratio} 1 0%`, maxWidth: Math.min(width, 320 * ratio) }}>
            <Image src={src} width={width} height={height} alt={alt} unoptimized
                   className="block h-auto w-full" />
          </a>
        );
      })}
    </div>
  );
}

function Heading({ date, children, id }: { date?: string; children: React.ReactNode; id: string }) {
  return (
    <div className="mb-4 mt-12 scroll-mt-20 border-t border-border/30 pt-8" id={id}>
      {date && (
        <span className="mb-2 inline-block tag text-lg sm:text-xl font-semibold tabular-nums text-accent">
          {date}
        </span>
      )}
      <h2 className="text-2xl font-bold text-warm">
        {children}
      </h2>
    </div>
  );
}

function Attendance({ title, labels, rows }: {
  title: string;
  labels: [string, string, string];
  rows: [string, string, React.ReactNode][];
}) {
  const grid = "grid-cols-[auto_1fr] sm:grid-cols-[7rem_13rem_1fr] gap-x-3 gap-y-1 px-3 py-3";
  return (
    <section className="mt-6">
      <h4 className="mb-3 font-bold text-warm">{title}</h4>
      <div className="overflow-hidden rounded-xl border border-border/50 text-sm leading-relaxed">
        <div className={grid + " hidden bg-accent/10 font-medium sm:grid"}>
          {labels.map(label => <span key={label}>{label}</span>)}
        </div>
        <ul className="divide-y divide-border/40">
          {rows.map(([date, name, detail]) => (
            <li className={"grid " + grid} key={date + name}>
              <span className="text-accent">{date}</span>
              <span className="font-medium text-warm [text-wrap:balance]">{name}</span>
              <span className="col-span-2 sm:col-span-1">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Idol2026() {
  return (
    <article className="prose-custom mx-auto max-w-3xl px-6 py-16">
      <PostJsonLd href={href} />
      <FadeIn>
        <ArticleHeader href={href} />
        <div className="space-y-4">
          <figure>
            <a href="/media/idol-2026/live-list.png?v=3" target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
              <Image
                src="/media/idol-2026/live-list.png?v=3"
                width={2160}
                height={3000}
                unoptimized
                className="h-auto w-full rounded-xl"
                alt="2026 參戰清單，共 34 天、36 場活動。蝦中 12 次、SWEET STEADY 11 次、高嶺のなでしこ 8 次、ukka 3 次、超心宣 2 次。點開原圖"
              />
            </a>
            <figcaption className="mt-2 text-center text-sm opacity-80">含特典會和場外參與，同團一天算一次。點圖可放大。</figcaption>
          </figure>
          <p>去年底還在想，不確定今年還能不能跑這麼多場。剛剛看了一下 Eventernote，去年登錄了 19 場，今年有 34 場。自己把特典會跟場外參與也算進來，總共跑了 34 天、36 場活動。</p>
          <Image src="/media/idol-2026/eventernote.png?v=34" alt="Eventernote 每月參戰紀錄，2026 年 34 場、2025 年 19 場" width={750} height={302} unoptimized className="mx-auto h-auto w-full max-w-lg rounded-lg" />
          <p>今年依然看了很多星塵系的現場，不過應該也是入坑日偶以來，聽最多不同團的一年。終於初見超心宣跟果汁，也開始聽了好多 KAWAII LAB. 的歌，還入坑了 SWEET STEADY（SS）。</p>
          <p>一樣趁著年底來回顧一下今年的偶像現場！</p>
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0112" date="01/12">私立恵比寿中学 新春大学芸会 @ Kアリーナ横浜</Heading>
        <div className="space-y-4">
          <p>雖然去年底有辦一系列 Road to Kアリーナ 的活動，不過印象中營運好像也沒很認真在催票。這場又開在三連休的最後一天，對遠征組來說也不是很友善。當天看起來票房也普普通通。</p>
          <p>加上兩個禮拜前星塵才一口氣宣布三團要解散，那陣子對營運的信心真的掉了不少。去年 SSA 一開場就覺得有來真是太好了。可能也是那場太精彩了，這次看完總覺得沒有去年那麼用心。</p>
          <p>歌單倒是蠻特別的，好多歌平常根本聽不到。不過這天唱的幾首冷門曲，剛好都不算是特別喜歡的歌。難得來這麼大的場地，還是想多聽幾首大家可以一起嗨的定番。</p>
          <p>但能聽到〈Lon de Don〉好開心！タイムカプセル的故事也很感動，希望大家真的有去埋。</p>
          <Photos items={[
            ["01-12-35.webp", 360, 480, "K Arena 前一起舉起手燈"],
            ["01-12-38.webp", 960, 1280, "えま娃娃和橘色手燈"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0418" date="04/18–19">高嶺のなでしこ Live Tour – Bouquet of 9 Flowers – in Taipei @ MOONDOG</Heading>
        <div className="space-y-4">
          <p>看完高貓台北場，隔天在 TikTok 特典會第一次跟成員交流，跟すう和惠里沙拍了超可愛的短片。也是從這次開始經營 TikTok 的。</p>
          <Photos items={[
            ["04-18-58.webp", 960, 1280, "台北場的すう團扇"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0506" date="05/06">高嶺のなでしこ 巡迴最終場 @ 東京国際フォーラム ホールA</Heading>
        <div className="space-y-4">
          <p>整體來說是場蠻好的 Live，不過這次巡迴各場歌單幾乎沒什麼換，本來想說至少最終場會有點不一樣，結果也沒什麼特別的。</p>
          <p>看到一半發生大危機，手機不見了！攝可沒拍到，整個下半場都在擔心手機到底掉到哪去了。還好散場後有找到。</p>
          <p>高貓的場真的走到哪都聽得到中文。這次也認識了不少華人圈的高貓粉絲，散場後的オフ会玩得很開心。</p>
          <p>看到りな也有來看高貓，還蠻開心的。</p>
          <p>這天也公布了四週年公演要在 Zepp 辦。去年三週年還在幕張，今年又回到 Zepp，心情還是有點複雜。想想當初差不多同一時間在 TikTok 爆紅的高貓跟 FZ，後來兩團的發展差了這麼多，總覺得高貓這幾年錯過了不少機會。一直看不到營運有什麼往上衝的打算，自己追起來也越來越沒動力，這也是後來決定淡坑的主要原因之一。</p>
          <p>當然，高貓還是很可愛！現在還是天天看可愛的すう跟惠里沙。</p>
          <Photos items={[
            ["05-06-106.webp", 960, 1280, "東京國際論壇場內的應援扇"],
            ["05-06-114.webp", 960, 1280, "すう的團扇跟會場旗幟"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0509" date="05/09">ukka「Spread Your WINGS」@ Lives NAGOYA</Heading>
        <div className="space-y-4">
          <p>ukka 初見，會場就在樂高樂園旁邊。這天歌單裡熟的歌其實沒幾首，不過難得有機會跟りな拍 2S，蠻開心的。拍照的時候還跟她說，前幾天我們去看了同一場高貓！</p>
          <Photos items={[
            ["05-09-129.webp", 1280, 960, "會場旁邊的樂高樂園"],
            ["05-09-132.webp", 960, 1280, "Lives NAGOYA 門口的紅色手燈"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0510" date="05/10">TrySail Cheers!!! @ グランキューブ大阪</Heading>
        <div className="space-y-4">
          <p>第一次這樣衝東名阪，先在東京看高貓，接著去名古屋看 ukka，隔天到大阪看 TrySail，兩天後又跑回東京看えびukka。沒想到年底又衝了一次東名阪。</p>
          <p>這次配合「Cheers!!!」的主題，手燈做成啤酒杯的造型，蠻好看的。現在 TrySail 的活動少了很多，久久來看一次，跟大家一起舉著啤酒杯手燈乾杯還是很開心。</p>
          <p>一路看著三個人走到現在，看到她們各自的活動也都發展得很好，很替她們開心。</p>
          <Photos items={[
            ["05-10-140.webp", 960, 1280, "TrySail 大阪場的應援花籃"],
            ["05-10-144.webp", 960, 1280, "Cheers!!! 的周邊展示"],
            ["05-10-142.webp", 960, 1280, "從座位看開演前的舞台"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0512" date="05/12">私立恵比寿中学 × ukka @ Zepp Haneda</Heading>
        <div className="space-y-4">
          <p>可能去年えびシャチ實在太神了，加上蝦中跟 ukka 又是官方認定的姊妹團，本來還蠻期待這次えびukka會有什麼特別的合作。結果就是兩團各唱自己的 part、互相 cover，再一起合唱，算是蠻一般的對邦形式。</p>
          <p>以前就看過好幾次えま在 blog 寫跟りな出去吃飯。難得看到えま跟りな一起站在台上，光是看她們在那邊互動就覺得好可愛。</p>
          <p>還有風見和香跟りな，兩個人去年一起參加過 SASUKE 偶像預選賽，這次台上跟 SASUKE 有關的互動也很有趣。</p>
          <Photos items={[
            ["05-12-154.webp", 960, 1280, "蝦中和 ukka 的手燈"],
            ["05-12-155.webp", 1280, 960, "えびukka 對邦布條"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0523" date="05/23">GIRLS GIRLS FESTIVAL 2026 @ さがみ湖MORI MORI</Heading>
        <div className="space-y-4">
          <p>ukka 解散場前一天，還跑去相模湖的拼盤看高貓。雖然下著雨，すう還是很有元氣，記得她後來也有發文說有看到台下的水色手燈🩵 不過我那天忘記帶手燈了。</p>
          <p>沒想到這裡的森林公園這麼大，又解鎖了一個新景點。後來看到這裡冬天的點燈也好美。</p>
          <Photos items={[
            ["05-23-176.webp", 1280, 960, "相模湖森林公園的展望台"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0524" date="05/24"><a className="prose-link" href="https://www.youtube.com/watch?v=1Bsn_63O9sY">ukka Final Chapter</a> @ Kanadevia Hall</Heading>
        <div className="space-y-4">
          <p>這場すう也有來看，現場還來了好多關係者。去年看虎魚解散場，好多歌前奏一下就滿滿回憶。這天看 ukka，好幾首歌前奏一下，旁邊的老粉都在歡呼，自己反而還不太熟那些歌。</p>
          <p>講到 ukka，第一個想到的還是〈Re:RAY〉跟〈Aonity〉。硬要選一首最喜歡的話，應該是〈Aonity〉吧。去年底才跟朋友說明年想多看幾場，結果五月就看到最後一場了。真的蠻不甘心的。</p>
          <p>很多人透過〈Re:RAY〉回顧十年。而我聽〈Re:RAY〉的時候，卻還在認識這十年。</p>
          <p><a className="prose-link" href="https://hanayukii.dev/blog/ukka-final-chapter">那天回來寫的完整心得｜ukka Final Chapter</a></p>
          <Photos items={[
            ["05-24-207.webp", 960, 1280, "ukka 散場後的手燈和團扇"],
            ["05-24-210.webp", 1280, 960, "Final Chapter 散場後的舞台"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0606" date="06/06–07、07/11–12">私立恵比寿中学 Spring Tour「SuGuilty Train」@ Kanadevia Hall、立川ステージガーデン</Heading>
        <div className="space-y-4">
          <p>兩個禮拜前才在 Kanadevia Hall 看完 ukka，這個週末又來這裡<a className="prose-link" href="https://www.youtube.com/watch?v=W4nLBTphtZg">連看兩天蝦中</a>。兩天都有〈感情電車〉接〈ナガレボシ〉。</p>
          <p>這兩場還很幸運地碰上新曲〈えびチリ、はじめました〉的發表。印象很深的是，作曲陣容一出來，全場的歡呼聲超大。後來歌出了，果然沒讓大家失望。</p>
          <p>大阪場雖然沒去，不過看到<a className="prose-link" href="https://www.youtube.com/watch?v=biNFF8ZzaaI&amp;t=389s">ゆな要換成粉紅色</a>的消息，真的好替她開心。公布的瞬間全場一陣驚呼，那段影片看了好多次。除了想聽現場的〈えびチリ〉，這也是決定加跑立川最終場的原因。</p>
          <p>六月在東京等到安可才看到莉子，到了立川，終於能從頭到尾看八個人一起唱跳，光是這件事就蠻感動的。</p>
          <p>最終場那天，〈えびチリ、はじめました〉本篇才唱過，安可上來居然又唱了一次。</p>
          <p>最感動的還是えま跟ゆな向陪了她們快四年的<a className="prose-link" href="https://www.youtube.com/watch?v=1whlhFZ27Ag&amp;t=279s">ハニーオレンジ和ミルクティー色道別的那段</a>。ゆな講著講著就哭了，後面居然還接〈なないろ〉，真的太催淚了。</p>
          <p>最後用〈スターダストライト〉收尾。年初 Kアリーナ 看完有點失望，春巡跟新歌總算感覺有往比較好的方向走了。</p>
          <p>這趟春巡蠻多場完售，連立川追加最終場也壓線賣完。這一年星塵發生了好多事，還是很想看蝦中繼續往更大的地方挑戰。</p>
          <Photos items={[
            ["06-06-226.webp", 1280, 960, "東京場，大家的團扇排在一起"],
            ["06-06-227.webp", 960, 1280, "散場後一起吃飯的娃娃們"],
            ["07-12-268.webp", 960, 1280, "立川最終場的娃娃和 2026 裝飾"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0710" date="07/10">KAWAII LAB. SESSION SUMMER @ 国立代々木競技場 第一体育館</Heading>
        <div className="space-y-4">
          <p>說起來，跟おゆい的緣分也是從〈えびチリ〉開始的。六月〈えびチリ、はじめました〉剛出 TikTok 音源的時候，就看到心菜、えま跟 SS 合拍的<a className="prose-link" href="https://www.youtube.com/shorts/jwyAxMRogbI">〈えびチリ〉</a>跟<a className="prose-link" href="https://www.youtube.com/shorts/riYS4Tc8TnQ">〈SWEET STEP〉</a>。現在回頭看才覺得好巧，當時一起拍的剛好就是音井結衣跟塩川莉世。結衣另外拍了一支<a className="prose-link" href="https://www.tiktok.com/@otoi_yui_19/video/7655183336570162439">單人版的〈えびチリ〉</a>，還說因為很喜歡吃蝦，所以エビチリ跟エビマヨ都喜歡。</p>
          <p>那陣子被各種版本的〈SWEET STEP〉洗腦，加上結衣真的好可愛，就這樣陸陸續續看了好多 SS 的影片。很喜歡 <a className="prose-link" href="https://www.youtube.com/watch?v=SzLi_CS4hkA">THE FIRST TAKE 版</a>，也很喜歡<a className="prose-link" href="https://www.youtube.com/watch?v=7xITgTpJ4hM">成員自己打 call 的那支影片</a>，大家都超可愛。</p>
          <p>這趟本來是為了週末的蝦中春巡來東京的。那時候已經看了一陣子 SS 的影片，剛好前一天有 KAWAII LAB. 的拼盤，就想說也去看看 SS 的現場。</p>
          <p>第一次去看 KAWAII LAB.，除了幾首很出圈的歌以外，其他大部分都沒聽過。不過就是這天聽現場喜歡上了〈CHU CHU CHU研究中！〉，最後 KAWAII LAB. 全員一起唱〈SWEET STEP〉壓軸也很棒。</p>
          <p>結果七月都還沒過完，就跑去看莉世生誕了。</p>
          <Photos items={[
            ["07-10-yoyogi.webp", 960, 1280, "代代木第一體育館散場後的夜景"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0728" date="07/28">塩川莉世生誕祭 @ SGCホール有明</Heading>
        <div className="space-y-4">
          <p>其實是看了<a className="prose-link" href="https://www.youtube.com/watch?v=vLNtbTN79_Q">這場生誕祭</a>才喜歡上莉世的。莉世現場唱歌好強，那天的衣服也超好看。</p>
          <p>後來去補了莉世以前在転校少女*的故事，她從創團就在，也是團裡的人氣成員，一路扛了七年到解散。才覺得這場的副標題「a continuation of a dream」真的有洋蔥。</p>
          <p>後來重聽了莉世這場 cover 的〈完璧主義で☆〉，越聽越喜歡。莉世跟あゆちゃん一起唱的〈beautifulさ〉也很喜歡，可惜現在沒辦法重溫那天的版本了。</p>
          <p>最後用 <a className="prose-link" href="https://x.com/SWEET_STEADY/status/2085312778701877444">acoustic 版的〈ファンファーレ〉</a>收尾，這個版本真的極神，滿滿都是莉世的感情。很喜歡歌詞裡用喜悅的色彩重畫未來的地圖，讓記憶裡那些沉重的往事漸漸模糊的那段。再接到副歌那句「奏響革命之聲」，根本就是莉世一路走來的完美寫照。</p>
          <Photos items={[
            ["07-28-295.webp", 960, 1280, "莉世生誕祭的紫色手燈"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0731" date="07/31–08/02">TOKYO IDOL FESTIVAL 2026 @ お台場・青海特設会場</Heading>
        <div className="space-y-4">
          <p>第一次參加 TIF。會挑第一天去，主要是因為 HOT STAGE 從蝦中開始，一路接著 CUTIE STREET、SWEET STEADY，剛好又是超心宣壓軸。這個組合實在太完美了。</p>
          <h3 className="pt-4 text-xl font-bold text-warm">DAY 1｜白天</h3>
          <p>那陣子常常在 TikTok 刷到 MORE STAR 跟其他團合拍的影片，歌也聽過幾首。第一次看現場覺得蠻不錯的，可以再關注看看。</p>
          <p>沒想到來看あーりん的企劃舞台也聽得到桃草的 Overture！蝦中妹組用〈えびチリ〉開場，えま跟ゆな穿中華風衣裝真的好可愛🧡🩷 中間其他團的歌大部分沒聽過，最後各團一起唱〈走れ！〉收尾又好開心。</p>
          <p>路過主舞台看了一下 CANDY TUNE，當時只熟〈倍倍FIGHT!〉。反而是櫻井優衣的 solo，剛好那陣子有在聽她的歌，連麥當勞的廣播都有聽，這天居然每首都認識。很喜歡她 solo 那種輕鬆舒服的曲風。</p>
          <p>高貓的小舞台很好玩，すう看到扇子還有給飯撒🩵 小車繞場的時候好幾個成員都離得超近，可惜すう沒繞到我這邊。</p>
          <Photos items={[
            ["07-31-299.webp", 960, 1280, "TIF 第一天的えま娃娃跟團扇"],
            ["07-31-301.webp", 960, 1280, "白天在台場一起拍的應援扇"],
          ]} />
          <h3 className="pt-4 text-xl font-bold text-warm">DAY 1｜晚上</h3>
          <p>晚上才是這天的重頭戲，白天不小心玩得太累，還有點擔心體力撐不撐得住。結果後來在魚池裡一待就是快三個小時。</p>
          <Photos items={[
            ["07-31-319.webp", 960, 1280, "夕陽下的 HOT STAGE"],
            ["07-31-321.webp", 960, 1280, "入夜前的舞台燈光"],
          ]} />
          <p>運氣很好，蝦中開始前剛好卡進最前面的 block。可惜這天莉子因為身體不舒服缺席了。歌單幾乎都是王道夏日 fes 曲，〈仮契約のシンデレラ〉開場，〈揚げろ！エビフライ〉接〈えびチリ、はじめました〉，連吃兩道蝦，最後還有〈放課後ゲタ箱ロッケンロールMX〉。</p>
          <p>怎麼感覺才唱了二十五分鐘就沒了？後面每換一團，位置又慢慢往前了一點。</p>
          <p>CUTIE STREET 唱的時候剛好從白天唱到天黑，蠻有氣氛的。那時候還只熟〈かわいいだけじゃだめですか？〉。</p>
          <p>倒是一直記得えみる本人真的好小隻，還有周圍的觀眾都跟瘋了一樣。後來很喜歡的みゆ，這天反而沒什麼印象。</p>
          <Photos items={[
            ["07-31-322.webp", 1280, 960, "傍晚亮起的 CUTIE STREET 團名"],
          ]} />
          <p>這天最期待的其實是 SS。〈SWEET STEP〉開場，接著〈DASH!!!〉、〈ファンファーレ〉，八首歌的歌單都好強。</p>
          <p>本來想多看一點おゆい，偏偏她太小隻了，常常被前面的人擋住，反而看莉世比較多。三天前才剛看完莉世生誕，這天剛好是她生日，雙馬尾的莉世超讚💜</p>
          <Photos items={[
            ["07-31-326.webp", 1280, 960, "天黑後的大螢幕亮起 SWEET STEADY"],
          ]} />
          <p>後來看她們的 blog 才知道，TIF 結束後，莉世、まゆみ跟結衣三個人一起去慶生了。這個驚喜應該是結衣跟まゆみ一起幫莉世準備的。</p>
          <p>六、七月開始很常聽超心宣，除了幾首很可愛的新歌，陸續聽下來才發現還有好多歌都好喜歡。這天終於算是初見了，壓軸登場還有特別做的動畫，仁香的雙馬尾也好好看。</p>
          <p>之前官方在 TikTok 上放了好幾段〈大盛りハッピー〉，光聽片段就很喜歡，一直等不到完整版，結果居然是在 TIF 聽到的！</p>
          <p>〈超最強〉也喊得超開心。唱〈初恋サイクリング〉的時候，看到台下大家搭著肩，跟著做副歌那個招牌的騎腳踏車動作，還蠻感動的。</p>
          <p>第一次來 TIF，剛好趕上超心宣最後一次的 TIF 😭</p>
          <Photos items={[
            ["07-31-328.webp", 1280, 960, "第一天散場時的 TIF 招牌"],
          ]} />
          <h3 className="pt-4 text-xl font-bold text-warm">DAY 2｜場外組</h3>
          <p>這次 TIF 只先買了第一天的票，Day 2 本來想說當天再買，結果已經沒有當日券了。應該還是符號三團跟 iLiFE! 過於強大（？</p>
          <p>不過 8/1 這天一直下雨，沒買到票也算因禍得福。傍晚還是跑來台場當場外組，在場外聽到了 ≒JOY、≠ME、＝LOVE 的符號三連。那陣子蠻喜歡 iLiFE! 的〈きゃわぽっぴんどぅー〉這首怪歌，本來也有點想去看她們在 SMILE GARDEN 壓軸，可惜剛好跟符號三連撞場。</p>
          <Photos items={[
            ["08-01-337.webp", 1280, 960, "第二天傍晚從場外看台場的天空"],
            ["08-01-343.webp", 1280, 960, "第二天晚上亮起來的 TIF 招牌"],
          ]} />
          <h3 className="pt-4 text-xl font-bold text-warm">DAY 3｜場外組</h3>
          <p>這天剛好有早起，又跑去台場當場外組看了高貓。</p>
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0802" date="08/02">SWEET STEADY〈SWEET STEP〉リリイベ @ セブンパーク アリオ柏</Heading>
        <div className="space-y-4">
          <p>下午就從台場跑去柏參加 SS 的特典會。第一次在リリイベ拍チェキ，居然是跟才認識沒多久的おゆい。</p>
          <p>排隊的時候看大家都好會聊天、好會擺姿勢。其實拍チェキ的時間很短，也聊不了幾句。才跟おゆい說是從臺灣來的粉絲，她就把情緒價值給好給滿，對應好強。</p>
          <p>おゆい本人真的超可愛。</p>
          <Photos items={[
            ["08-02-365.webp", 960, 1280, "8 月 2 日 SWEET STEP 發售活動看板"],
            ["08-02-368.webp", 1280, 960, "Seven Park Ario 柏戶外活動會場"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0806" date="08/06">高嶺のなでしこ 4周年記念ライブ @ KT Zepp Yokohama</Heading>
        <div className="space-y-4">
          <p>現場聽還是蠻喜歡高貓的歌，不過四週年開在這麼小的場地，確實有點遺憾。這天營運還出了個包，安可都還沒唱完，就先把安可歌單貼出來了。這次還有台灣粉絲オフ会，蠻開心的。</p>
          <Photos items={[
            ["08-06-386.webp", 1280, 960, "四週年的成員旗幟"],
            ["08-06-388.webp", 1280, 960, "四週年場內的應援周邊"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0808" date="08/08–09">FAMIEN 2026 @ 山中湖交流プラザきらら シアターひびき</Heading>
        <div className="space-y-4">
          <p>第三年來山中湖遠足了。每年來都覺得，<a className="prose-link" href="https://www.youtube.com/watch?v=93NffbiGOGk">FAMIEN</a> 果然還是最能代表蝦中的招牌場，也是一年裡最好玩的一場。</p>
          <p>第一天天氣超好，位置剛好在中間走道第一排，離小舞台也超近。還跟同伴一起被轉播鏡頭拍了個大特寫。這次的新歌〈スーパーブルー〉好喜歡！現場還公布了跟太鼓的合作，可惜明年的大學藝會剛好撞到過年。</p>
          <p>聽到ゆな要第一次主演電影《つりこまち》，真的好替她開心！後來也去看了，雖然電影本身有點一言難盡，不過能在大銀幕上看到ゆな當主角，還是蠻開心的。希望以後還能接到像《戀愛裁判》那種等級的好邀約。</p>
          <p>散場沿著山中湖走了半小時回飯店，滿天的星星。一路上還拍到了超美的夢幻湖景。</p>
          <Photos items={[
            ["08-08-437.webp", 960, 1280, "跟同伴在 FAMIEN 延伸舞台前拍的四支手燈和悠菜團扇"],
            ["08-08-446.webp", 1280, 960, "散場沿著山中湖走回飯店時拍到的湖景"],
          ]} />
          <p>第二天的歌單也太好了。光安可就有〈サドンデス〉、〈Family Complex〉、〈誘惑したいや〉跟<a className="prose-link" href="https://www.youtube.com/watch?v=RHSz7Z91eyA">〈放課後ゲタ箱ロッケンロールMX〉</a>。安可最後還看到莉子活力滿滿地登台，真的蠻開心的。</p>
          <p>明年今天也想跟你見面。明年也一起去 FAMIEN 吧！</p>
          <Photos items={[
            ["08-08-416.webp", 960, 1280, "FAMIEN 會場入口的娃娃"],
            ["08-09-456.webp", 960, 1280, "第二天在草地上排好的成員周邊"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0810" date="08/10">LuckyFes’26 @ 国営ひたち海浜公園</Heading>
        <div className="space-y-4">
          <p>前一天還在山中湖，隔天已經跑到茨城繼續看蝦中。結果今年 LuckyFes 最大的收穫好像是 Juice=Juice。</p>
          <p>人生第一個認識的偶像團體就是 Buono!，結果後來就被 Buono! 導流到桃草去了，之後幾乎沒在聽早安家族。去年果汁跟蝦中辦對邦，才知道有這團。沒想到那場對邦之後果汁就一路飛黃騰達了，我倒是拖到今年 LuckyFes 才第一次認真聽。</p>
          <p>那天聽完果汁的現場就很喜歡〈クラクラ☆クライマックス〉。果汁官方還特地<a className="prose-link" href="https://www.youtube.com/watch?v=dCmbbOhTtnM">照著 LuckyFes 當天的歌單做了影片</a>，讓第一次聽的人回去也能很快找到自己喜歡的是哪首，營運過度有能。</p>
          <p>這天也終於初見 iLiFE!，〈きゃわぽっぴんどぅー〉現場超嗨！其他歌雖然都不太認識，整場看下來還是覺得她們滿滿的 power。</p>
          <p>看蝦中也有前方席，離舞台超近。這天成員也沒到齊，整場還是很熟悉的蝦中夏日 fes。</p>
          <p>蝦中看完還跑去看了西川貴教。這天是用本名出演，沒掛 T.M.Revolution 的名義，沒聽到那陣子超紅的〈HOT LIMIT〉有點可惜。</p>
          <Photos items={[
            ["08-10-491.webp", 1280, 960, "LuckyFes 的彩色招牌"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0822" date="08/22">超ときめき♡宣伝部 きみのハートにロックオンTOUR 2026 東京② @ SGCホール有明</Heading>
        <div className="space-y-4">
          <p>第一次看超心宣的專場，整場大部分的歌都認識，喜歡的歌也蠻多的。只是開始認真聽她們的時間還不長，還少了點一路聽下來累積的感情。</p>
          <p>這天坐在 SGC 四樓，拍到不少可愛的仁香。她看到人家手機背面放著一張她不認識的偶像照片，氣噗噗地問「這是誰？」這幕也剛好被我拍到了😂</p>
          <p>意外發現えま也來看了。居然有跟推一起來看超心宣的一天。</p>
          <Photos items={[
            ["08-22-513.webp", 1280, 960, "超心宣的應援扇和手燈"],
            ["08-22-523.webp", 960, 1280, "攝可時間拍到的仁香"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0823" date="08/23">SWEET STEADY すいれぼアリーナ @ ぴあアリーナMM</Heading>
        <div className="space-y-4">
          <p>剛入坑就趕上 SS 第一次單獨 Arena 公演，這場 PIA 也完售了。〈すいすてたいむ〉一開場，聽到全場一起喊成員的名字就好感動。第一次體驗全場官棒中控，效果真的好震撼，官棒本身的造型也超可愛。</p>
          <p>「STEADY→REVOLUTION　革命の音 鳴らして」</p>
          <p>之前寫<a className="prose-link" href="https://home.gamer.com.tw/artwork.php?sn=6381010">翻譯文系列</a>的那幾首經典曲都排在中後段，滿滿都是喜歡的歌，可惜少了超可愛的〈YAKIMOCHI〉🥲 還好後來冬巡每場都有聽到，真的好喜歡這首！轉場短劇也拍得超好笑，花車繞了好多次，整場全速前進，完全沒有冷場。雖然座位有點遠，不過周圍的 call 也很燃，整場超投入的。</p>
          <Photos items={[
            ["08-23-552.webp", 1280, 960, "結衣娃娃跟愛心花籃"],
            ["08-23-554.webp", 960, 1280, "結衣和莉世的娃娃一起看舞台"],
          ]} />
          <p>最後<a className="prose-link" href="https://www.youtube.com/watch?v=cxrVYbl1sPQ">驚喜公布武道館</a>真的太神了！發表影片一放，大家哭成一團。追了兩個月就能在現場一起見證這麼多劇情，真的可以這麼幸福嗎😭</p>
          <Photos items={[
            ["08-23-budokan.webp", 1280, 960, "現場大螢幕公布冬巡及 2027 年 3 月 4 日日本武道館公演"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0825" date="08/25">高嶺のなでしこ <a className="prose-link" href="https://www.youtube.com/watch?v=eppf4aeq-qc">星谷美来卒業公演</a> @ 恵比寿ザ・ガーデンホール</Heading>
        <div className="space-y-4">
          <p>開場〈病名恋ワズライ〉大家特地為美來準備的ガチ恋口上就已經很催淚了。〈センパイ。〉後半的歌詞也跟畢業好搭，連 call 都變成了「超絶かわいい みくるん！」</p>
          <p>中間播了好多一路走來的影像，還頒了卒業證書，成員一個一個輪流說感言，真的就像在參加美來的畢業典禮，又是一大堆洋蔥。</p>
          <p>很喜歡這天開放攝影的〈可愛くてごめん〉，大家輪流圍到美來身邊，最後抱成一團。惠里沙整場感覺也哭了好多次。</p>
          <p>還有滿場的紅色跟安可的手幅，從公演規格到團魂都完全拉滿了🥲 雖然不算美來推，還是哭了好多次。希望美來接下來的人生旅程一切順利，也期待剩下八個人能看到更好的風景。</p>
          <Photos items={[
            ["08-25-567.webp", 1280, 960, "美來卒業公演的紅色花籃"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-0925" date="09/25">SKE48 ASIA TOUR 2026 TAIPEI @ 三創 CLAPPER STUDIO</Heading>
        <div className="space-y-4">
          <p>趁這次台北公演也補聽了一些 SKE 的新歌，最近兩首〈サンダルだぜ〉跟〈ため息未来〉都蠻不錯的。伊藤実希好可愛。</p>
          <Photos items={[
            ["09-25-584.webp", 1280, 960, "SKE48 台北公演舞台"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1116" date="11/16">私立恵比寿中学 × SWEET STEADY @ Zepp Haneda</Heading>
        <div className="space-y-4">
          <p>蝦中跟 SS 的對邦，對我來說真的是夢幻共演！可惜蝦中這天只有六個人，印象中えま也沒辦法唱歌。今年下半年大家輪流身體不舒服，想看八個人到齊還真難。</p>
          <p>上個月一看到公布的陣容，就覺得這下只好再加一趟行程了。兩邊整團都好喜歡，看誰都覺得好可愛。難得還能同時穿兩團的衣服，SS 制服配 FAMIEN 球衣，還蠻有趣的。</p>
          <p>〈仮契約のシンデレラ〉開頭那段，ゆな一人分飾兩角，超可愛。SS 唱了<a className="prose-link" href="https://x.com/SWEET_STEADY/status/2122311105079103925">〈ラブリースマイリーベイビー〉</a>，蝦中唱了<a className="prose-link" href="https://www.instagram.com/reel/Dfzc26hT_tJ/">〈Call me,Tell me〉</a>。後來還看到兩團一起跳<a className="prose-link" href="https://www.youtube.com/watch?v=jlSodaUgEg8">〈SWEET STEP〉</a>跟<a className="prose-link" href="https://www.instagram.com/reel/DfzTZbKzmbZ/">〈Choose みー！〉</a>。</p>
          <p>莉世也有提到自己很早就有在看蝦中，去翻了一下 X，居然還找得到她 2015 年去 SSA 看蝦中的貼文！之前就跟蝦中一起拍過〈えびチリ〉，看了<a className="prose-link" href="https://sweetsteady.asobisystem.com/blog/detail/104691/">她的 blog</a> 才知道，原來跟安本也早就在節目上變熟了，關係真好。</p>
          <Photos items={[
            ["11-16-595.webp", 360, 480, "Zepp Haneda 前兩團的手燈"],
            ["11-16-598.webp", 360, 480, "散場後跟 Zepp 招牌合照的娃娃"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1117" date="11/17">私立恵比寿中学 × カネヨリマサル @ Zepp Haneda</Heading>
        <div className="space-y-4">
          <p>放課後ロッケンロール第二天也來了，這天跟蝦中對邦的是カネヨリマサル。前一天跟 SS 對邦，感覺兩邊的粉絲人數蠻接近的，這天就明顯比較像蝦中的主場。平常幾乎都在看偶像，難得有機會看樂團的現場。</p>
          <p>主唱ちとせみな就是幫蝦中寫〈スーパーブルー〉的詞曲作者。很喜歡她的聲線，很特別又很好聽，短髮造型也好好看。這天還聽到了<a className="prose-link" href="https://www.youtube.com/watch?v=BHxMouiSh3w">〈スーパーブルー〉self cover 版</a>的初披露，後來也公布了發行消息。從高中輕音部一起玩到現在，也是不錯的故事。</p>
          <Photos items={[
            ["11-17-625.webp", 1280, 960, "11 月 17 日散場時的 Zepp Haneda 招牌"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <div id="ebichu-attendance" className="mt-10 scroll-mt-20">
          <p>整理了一下才發現，今年看了 12 次蝦中，八個人從頭到尾一起演出的就只有年初的 Kアリーナ 跟春巡立川兩天。沒想到八人到齊也變成今年的稀有場景了。</p>
          <details className="mt-4">
            <summary className="cursor-pointer py-2 text-lg font-bold text-warm">2026 蝦中出席紀錄與官方公告</summary>
            <Attendance title="全年部分場次（含沒去的場次）" labels={["日期","場次","出場狀況"]} rows={[
            ["1/12", "新春大学芸会 Kアリーナ", <>✅ 八人全程出演</>],
            ["4/18～5/23", "春巡前六場、えびukka", <><span className="whitespace-nowrap">🩵 莉子</span>缺席</>],
            ["6/6、7", "春巡東京", <><span className="whitespace-nowrap">🩵 莉子</span>只參加安可</>],
            ["6/20", "ちゃやまちアイドルパーク", <><span className="whitespace-nowrap">🩵 莉子</span>、<span className="whitespace-nowrap">🤍 和香</span>缺席</>],
            ["7/4、5", "春巡大阪", <><span className="whitespace-nowrap">🩵 莉子</span>從本篇中途加入</>],
            ["7/11、12", "春巡立川", <>✅ 八人全程出演</>],
            ["7/26", "六本木偶像祭", <><span className="whitespace-nowrap">❤️ 心菜</span>坐著演出</>],
            ["7/31、8/1、8/10", "TIF、KOIAI 對邦、LuckyFes", <><span className="whitespace-nowrap">🩵 莉子</span>缺席</>],
            ["8/8、9", "FAMIEN", <><span className="whitespace-nowrap">🩵 莉子</span>只參加安可</>],
            ["8/14、29", "SUMMER FES、@JAM", <><span className="whitespace-nowrap">🧡 えま</span>前一場缺席，後一場只跳舞</>],
            ["10/11", "SOUND OF EBICHU 橫濱", <>✅ 八人全程出演</>],
            ["11/8", "SOUND OF EBICHU 神戶", <><span className="whitespace-nowrap">🩵 莉子</span>缺席</>],
            ["11/16、17", "放課後 × SS、カネヨリマサル", <><span className="whitespace-nowrap">🩵 莉子</span>、<span className="whitespace-nowrap">❤️ 心菜</span>兩天都缺席</>],
            ["12/26", "トンチキ☆クリスマス！", <>五人出演，<span className="whitespace-nowrap">🩵 莉子</span>、<span className="whitespace-nowrap">💚 柚乃</span>、<span className="whitespace-nowrap">🧡 えま</span>缺席</>],
          ]} />
          <Attendance title="成員狀況（點日期看官方公告）" labels={["月份","成員","公告日期與狀況"]} rows={[
            ["4 月", "🩵 中山莉子", <><a className="prose-link whitespace-nowrap" href="https://x.com/ebichu_staff/status/2043129528361668991">4/12</a> 起陸續缺席，<a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/15939/">5/8</a> 宣布休養，<a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/15989/">6/5</a> 宣布逐步復出</>],
            ["7 月", "❤️ 桜木心菜", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16075/">7/25</a> 腳傷，暫時避免劇烈運動</>],
            ["7 月", "🩵 中山莉子", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16078/">7/30</a> 身體不適，<a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16096/">8/7</a> 宣布縮短 FAMIEN 演出時間</>],
            ["8 月", "🧡 桜井えま", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16111/">8/14</a> 身體不適，<a className="prose-link whitespace-nowrap" href="https://x.com/ebichu_staff/status/2093488803109613666">8/29</a> 喉嚨發不出聲</>],
            ["11 月", "🩵 中山莉子", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16269/">11/8</a> 再度缺席，<a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16283/">11/14</a> 宣布暫停活動</>],
            ["11 月", "❤️ 桜木心菜", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16286/">11/15</a> 急性支氣管炎及支氣管氣喘，需休養</>],
            ["11 月", "🧡 桜井えま", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16290/">11/17</a>、<a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16300/">11/21</a> 喉嚨不適，部分曲目只跳舞。<a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16309/">11/28</a> 公告 GIFT 只跳舞</>],
            ["12 月", "💚 小久保柚乃", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16347/">12/22</a> 確診流感</>],
            ["12 月", "🧡 桜井えま", <><a className="prose-link whitespace-nowrap" href="https://www.shiritsuebichu.jp/news/16350/">12/23</a> 確診流感</>],
          ]} />
          </details>
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1203" date="12/03">SWEET STEADY 冬巡 Snow Sparkle 大阪場 @ フェニーチェ堺 大ホール</Heading>
        <div className="space-y-4">
          <p>今年第二次衝東名阪了！不過這次是從大阪開始。</p>
          <p>冬天的場真的蠻好玩的！〈Snow Sparkle〉也是一首超美的冬季曲。舞台就以歌詞裡的水晶球為主題，這次的冬衣裝也超可愛！</p>
          <p>大阪場可以拍〈ちょーだいHAPPY！〉，回來也剪了幾支可愛的 Shorts。攝可是好文化。</p>
          <p>後來為了搞清楚那聲「いっせーの！」到底是誰喊的，還跑回去翻歌割。</p>
          <Photos items={[
            ["12-03-636.webp", 960, 1280, "大阪場的結衣娃娃"],
            ["12-03-639.webp", 960, 1280, "フェニーチェ堺前的水色手燈"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1206" date="12/06">SWEET STEADY 冬巡 Snow Sparkle 愛知場 @ Niterra日本特殊陶業市民会館 フォレストホール</Heading>
        <div className="space-y-4">
          <p>結衣回到家鄉愛知，還綁了雙馬尾。這場的位置比大阪近，〈ちょーだいHAPPY！〉幾乎整首都拍成了<a className="prose-link" href="https://www.youtube.com/watch?v=CKB9aaZk3d0">おゆい推しカメラ</a>，拍得蠻清楚的。</p>
          <p>回來也剪了好多可愛的片段，特別喜歡她蹦蹦跳跳下階梯、一路跑到舞台邊那段，雙馬尾跟著一甩一甩的，真的好像小動物🐹</p>
          <p>幕間影片裡大家聊起冬天的回憶，也看到了好多成員小時候的照片。</p>
          <Photos items={[
            ["12-06-652.webp", 960, 1280, "愛知場的結衣旗幟和娃娃"],
            ["12-06-655.webp", 960, 1280, "結衣娃娃跟場內的雪花舞台"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1208" date="12/08"><a className="prose-link" href="https://www.youtube.com/watch?v=Z_tIkwwfUB4">白石まゆみ生誕祭</a> @ SGCホール有明</Heading>
        <div className="space-y-4">
          <div className="grid items-start gap-4 sm:grid-cols-[1fr_14rem]">
            <div className="space-y-4">
              <p>一進場就想說，怎麼一直在放乃木坂的歌，完全是 OG 時期的經典大串燒！居然每一首都認識，好感動。</p>
              <p>當天還在 X 看到有人整理開演前跟散場後的歌單，17 首裡面有 12 首乃木坂、5 首 SS。〈バレッタ〉、〈太陽ノック〉、〈ガールズルール〉、〈裸足でSummer〉……</p>
              <p>後來聽白石說，她當初就是看了乃木坂才想當偶像的。結果輪到她翻唱乃木坂的〈Threefold choice〉，這首我就不認識了哈哈。</p>
            </div>
            <figure className="mx-auto max-w-72">
              <a href="/media/idol-2026/photos/12-08-bgm.webp" target="_blank" rel="noopener noreferrer">
                <Image src="/media/idol-2026/photos/12-08-bgm.webp" alt="白石生誕祭開演前與散場後的 17 首背景音樂歌單" width={360} height={494} unoptimized className="h-auto w-full rounded-lg" />
              </a>
              <figcaption className="mt-2 text-sm text-text-muted">12/8 開演前、散場後 BGM，X 上的粉絲整理</figcaption>
            </figure>
          </div>
          <p><a className="prose-link" href="https://www.youtube.com/watch?v=1zpgjiUarDE">生誕限定版的〈女子睡衣派對〉</a>好可愛，整首歌改得滿滿都是「まゆみ」跟「白石」。為了剪影片也好好研究了一下歌詞。還有白石差點被莉世吃掉那段，後來也特地剪了一支。結果才發現，原來莉世真的常常在後台吃白石（啥</p>
          <Photos items={[
            ["12-08-674.webp", 360, 480, "白石生誕祭的紅色舞台"],
            ["12-08-676.webp", 360, 480, "紅色舞台前的團扇和娃娃"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1211" date="12/11">秋本帆華のウルトラGT FES @ 渋谷ストリームホール</Heading>
        <div className="space-y-4">
          <p>虎魚跟 ukka 解散後，第一次再見到帆華、菜緒跟りな。</p>
          <p>帆華一個人唱〈恋人はスナイパー〉，りな一個人唱〈リンドバーグ〉。去年在名古屋城看虎魚最後一場，沒聽到〈Chérie!〉一直覺得有點可惜。隔了一年，居然在這裡聽到帆華跟菜緒一起唱。</p>
          <p>這天還有兩個第一次。第一次看 RE-GE，還有終於在現場體驗到〈Snow halation〉的白轉橘了。這拼盤蠻有趣的。</p>
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1211-2" date="12/11">ももクリDelivery @ SGCホール有明</Heading>
        <div className="space-y-4">
          <p>本來排了 KAWAII LAB. 的聖誕拼盤，後來發現前一天剛好有ももクリ，居然還買得到票，就順便排進去了。下午還在澀谷看帆華她們，晚上就跑到有明看桃草了。聽了這麼多年，居然到今年才第一次來ももクリ。</p>
          <p>〈きみゆき〉、〈今宵、ライブの下で〉、〈泣いちゃいそう冬〉、〈白い風〉、〈サンタさん〉、〈真冬のサンサンサマータイム〉，一口氣聽到了好多喜歡的冬曲。尤其是〈白い風〉跟〈今宵、ライブの下で〉，以前就非常喜歡這兩首，現在聽依然非常感動，她們唱得也很美。</p>
          <p>整場幾乎沒有冷場，特效也很頂，麻辣湯猜謎也很好笑。</p>
          <p>沒想到阿玲唱到一半突然失聲。遇到這種前所未有的狀況，看到她們臨場應變、互相支援，還有台下粉絲溫暖的應援，這就是所謂的團魂吧。阿玲也一直很努力地在手板上寫字跟大家溝通，看得出來她覺得很抱歉，但大家心裡想的一定都是「不用道歉啊！」</p>
          <p>雖然已經好多年沒在追桃草了，現在也不會特別想補後來新出的歌，但果然還是很喜歡那些早期的經典曲。十幾年前不知道聽了多少次的歌，尤其很多都是聖誕節才聽得到的冬曲，現在終於能在現場聽到，有種跨越時空的感動。</p>
          <p>第一次的ももクリ，比想像中還喜歡太多了。也很期待桃草從 19 週年邁向 20 週年的企劃，會再寫下什麼精彩的篇章。</p>
          <Photos items={[
            ["12-11-687.webp", 480, 360, "ももクリ會場入口的聖誕招牌"],
            ["12-11-690.webp", 480, 360, "ももクリ開演前的舞台和螢幕"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="live-1212" date="12/12–13">KAWAII LAB. Christmas SESSION @ 有明アリーナ</Heading>
        <div className="space-y-4">
          <p>七月第一次去代代木，十二月的聖誕場就直接兩天都去了。其實還是有好多歌沒聽過，也還有好多成員不認識。不過兩天下來也聽到了很多喜歡的歌，第一天還聽到 SS 唱 CANDY TUNE 的〈エトセトLOVE YOU〉。有機會再多認識一下 KAWAII LAB. 這個大家族的成員。</p>
          <Photos items={[
            ["12-13-727.webp", 960, 1280, "有明 Arena 的水色手燈"],
            ["12-13-732.webp", 480, 360, "散場後的結衣娃娃和啤酒"],
          ]} />
        </div>
      </FadeIn>

      <FadeIn>
        <Heading id="year-end">寫在年底</Heading>
        <div className="space-y-4">
          <p>今年看最多次的還是蝦中。七月去代代木的時候 KAWAII LAB. 的歌還沒聽過幾首，年底算了一下，SS 居然只差蝦中一次！</p>
          <div className="overflow-hidden rounded-xl border border-border/50">
            <table className="w-full table-fixed text-center text-sm tabular-nums">
              <caption className="sr-only">兩年回顧中今年最常看的三團，按參加活動的天數統計</caption>
              <thead className="bg-accent/10 text-warm">
                <tr>{["年份", "🦐 蝦中", "💐 SS", "🐈 高貓"].map(label => <th key={label} scope="col" className="py-2 font-medium">{label}</th>)}</tr>
              </thead>
              <tbody>
                {[[2025, 11, 0, 4], [2026, 12, 11, 8]].map(([year, ...counts]) => (
                  <tr key={year} className="border-t border-border/50">
                    <th scope="row" className="py-2 font-medium">{year}</th>
                    {counts.map((count, i) => <td key={i}>{count}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="border-t border-border/50 px-3 py-2 text-xs leading-relaxed opacity-80">照兩年回顧算，同團一天算一次，含拼盤、生誕祭和特典會。</div>
          </div>
          <p>寫這篇的時候，又一路回顧了今年好多精彩的回憶。</p>
          <p>今年做影片也做得蠻開心的，主要都在 B 站投稿，翻歌詞、做歌割、幫各種後台影片上字幕，也開始經營 TikTok，剪了不少自己拍的現場片段。還拿 AI 玩了一些偶像素材，沒想到追偶像也有機會做出一些自己的作品。</p>
          <p>明年應該還是要稍微減量一下。目前的計畫是一月結衣生誕、三月 SS 武道館、五月蝦中春巡，夏天想去 TIF、FAMIEN 跟 LuckyFes。</p>
        </div>
      </FadeIn>

      <FadeIn delay={0.08}>
        <ArticleIllustration variant="tickets" className="mt-16" />
      </FadeIn>
      <RelatedPosts href={href} />
    </article>
  );
}
