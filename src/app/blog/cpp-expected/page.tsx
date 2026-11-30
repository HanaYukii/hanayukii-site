import type { Metadata } from "next";
import ArticleHeader from "@/components/ArticleHeader";
import FadeIn from "@/components/FadeIn";
import Code from "@/components/CodeBlock";
import PostJsonLd from "@/components/PostJsonLd";
import RelatedPosts from "@/components/RelatedPosts";
import { articleMetadata } from "@/lib/seo";

const href = "/blog/cpp-expected";
const title = "C++ std::expected 用法入門";
const description = "用字串轉整數的小例子，比較失敗回傳 -1、optional 與 expected，看看怎麼取成功值和錯誤原因。";

export const metadata: Metadata = articleMetadata(href, {
  title: `${title} | 花雪 HanaYukii`,
  description,
  openGraph: { title, description, type: "article" },
});

function Heading({ children, id }: { children: React.ReactNode; id: string }) {
  return <h2 id={id} className="mb-4 mt-12 scroll-mt-20 text-2xl font-bold text-warm">{children}</h2>;
}

export default function CppExpected() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <PostJsonLd href={href} />
      <FadeIn><ArticleHeader href={href} /></FadeIn>
      <div className="prose-custom space-y-4 leading-relaxed text-text-muted [&_strong]:text-text">
        <FadeIn>
          <p>把 <code>"42"</code> 轉成整數很直覺，那 <code>"abc"</code> 呢？函式除了回傳數字，也得有辦法告訴呼叫端「轉換失敗了」。</p>
          <p>C++23 的 <code>std::expected&lt;T, E&gt;</code> 就是用來回傳這兩種結果：成功時放 T，失敗時放 E。先看看沒有它的寫法。</p>
          <Heading id="sentinel">失敗回傳 -1</Heading>
          <Code lang="cpp">{`#include <charconv>
#include <string_view>
#include <system_error>

int parse_int(std::string_view text) {
    if (text.empty()) return -1;

    int value{};
    auto end = text.data() + text.size();
    auto [ptr, ec] = std::from_chars(text.data(), end, value);
    if (ec != std::errc{} || ptr != end) return -1;
    return value;
}

// parse_int("42")  → 42
// parse_int("abc") → -1
// parse_int("-1")  → -1：到底是成功還是失敗？`}</Code>
          <p><code>from_chars</code> 負責轉換；ec 是錯誤碼，ptr 指向第一個沒被解析的字元。這裡要求整串都是整數，所以 <code>"42abc"</code> 也算失敗。</p>
          <p>如果合法結果包含 -1，就不能拿 -1 代表失敗。換成另一個特殊數字，也得先確定它不會是合法結果。</p>
        </FadeIn>
        <FadeIn>
          <Heading id="optional">optional：分得出有值、沒值</Heading>
          <p>沿用上面的標頭，再加 <code>&lt;optional&gt;</code>，把函式換成：</p>
          <Code lang="cpp">{`#include <optional>

std::optional<int> parse_int(std::string_view text) {
    if (text.empty()) return std::nullopt;

    int value{};
    auto end = text.data() + text.size();
    auto [ptr, ec] = std::from_chars(text.data(), end, value);
    if (ec != std::errc{} || ptr != end) return std::nullopt;
    return value;
}

// 放在 main() 裡（另需 #include <iostream>）
if (auto result = parse_int("-1")) {
    std::cout << *result;  // 成功，印出 -1
} else {
    std::cout << "轉換失敗";
}`}</Code>
          <p><code>if (result)</code> 判斷的是有沒有值，不是數字是否為 0。現在 -1 和 0 都能正常回傳了，但沒值時，仍不知道是哪裡出錯。</p>
        </FadeIn>
        <FadeIn>
          <Heading id="expected">expected：順便帶回錯誤原因</Heading>
          <p>需要區分「格式不對」和「數字太大」時，就把錯誤也放進回傳型別。下面是可以直接編譯的完整版本：</p>
          <Code lang="cpp">{`#include <charconv>
#include <expected>
#include <iostream>
#include <string_view>
#include <system_error>

std::expected<int, std::string_view> parse_int(std::string_view text) {
    if (text.empty()) return std::unexpected("空字串");

    int value{};
    auto end = text.data() + text.size();
    auto [ptr, ec] = std::from_chars(text.data(), end, value);

    if (ec == std::errc::invalid_argument || ptr != end)
        return std::unexpected("格式不對");
    if (ec == std::errc::result_out_of_range)
        return std::unexpected("超出 int 範圍");

    return value;  // 成功：直接回傳 int
}

int main() {
    for (auto text : {"42", "-1", "0", "abc", "42abc",
                      "999999999999999999999999", ""}) {
        auto result = parse_int(text);
        std::cout << '[' << text << "] → ";
        if (result) {
            std::cout << *result << '\\n';
        } else {
            std::cout << result.error() << '\\n';
        }
    }
}`}</Code>
          <Code lang="text">{`[42] → 42
[-1] → -1
[0] → 0
[abc] → 格式不對
[42abc] → 格式不對
[999999999999999999999999] → 超出 int 範圍
[] → 空字串`}</Code>
          <p><code>return value</code> 放入成功值，<code>std::unexpected(...)</code> 放入錯誤。這裡的錯誤是字串常值，所以能用 <code>string_view</code>；如果要動態組合訊息，可以改用 <code>std::string</code>。</p>
          <p>呼叫端先用 <code>if (result)</code> 或 <code>result.has_value()</code> 判斷，再用 <code>*result</code> 取值、<code>result.error()</code> 取錯誤。兩者都要在對應的狀態下才能呼叫。</p>
          <p><code>result.value()</code> 也能取值，但失敗時會丟出 <code>std::bad_expected_access</code>。想用分支處理錯誤，照上面的 if／else 就好。</p>
          <p>只需要知道成功與否，optional 就夠用；還要知道為什麼失敗，再用 expected。</p>
        </FadeIn>
        <FadeIn>
          <Heading id="compile">編譯與範例範圍</Heading>
          <p>使用支援 C++23 <code>&lt;expected&gt;</code> 的編譯器與標準函式庫。將完整版本存成 <code>expected.cpp</code>：</p>
          <Code lang="bash">{`clang++ -std=c++23 -Wall -Wextra -pedantic expected.cpp -o expected
./expected`}</Code>
          <p>本篇使用 macOS arm64、Apple Clang 17.0.0（clang-1700.6.3.2）與隨附 libc++ 編譯執行。</p>
          <p>範例接受十進位整數與負號，不接受前後空白或開頭的加號；這是 <code>from_chars</code> 加上整串解析檢查的結果，不是 expected 的限制。</p>
          <p>參考：<a className="prose-link" href="https://eel.is/c++draft/expected">C++ 標準草案：expected</a>、<a className="prose-link" href="https://eel.is/c++draft/charconv.from.chars">from_chars</a>。</p>
        </FadeIn>
      </div>
      <RelatedPosts href={href} />
    </article>
  );
}
