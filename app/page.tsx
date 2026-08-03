import NotesBoard from "./notes-board";
import { getNotes } from "../lib/notes";

export default function Home() {
  const notes = getNotes();

  return (
    <main>
      <div className="sky" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
        <span className="spark s1">✦</span><span className="spark s2">✿</span>
        <span className="spark s3">✧</span><span className="spark s4">♡</span>
        <span className="spark s5">✦</span><span className="spark s6">✿</span>
      </div>

      <nav className="nav shell" aria-label="منوی اصلی">
        <a className="brand" href="#top"><span>✿</span> دفترچه‌ی ما</a>
        <div className="nav-links">
          <a href="#notes">یادداشت‌ها</a>
          <a href="#about">راهنما</a>
        </div>
      </nav>

      <header className="hero shell" id="top">
        <div className="eyebrow"><span className="pulse-dot" /> یک گوشه‌ی امن برای فکرهای قشنگ</div>
        <h1>هر چیزی که یاد گرفتی،<br/><em>اینجا ماندگار می‌شود.</em></h1>
        <p>خاطره‌ها، نکته‌های درسی و کشف‌های کوچک روزانه‌ات را بنویس و با دوست‌هایت قسمت کن.</p>
        <a className="hero-button" href="#notes">ورق بزن <span>↓</span></a>
        <div className="doodle-arrow" aria-hidden="true">↝</div>
      </header>

      <section className="ticker" aria-label="موضوعات دفترچه">
        <div>نکته‌های طلایی ✦ خاطره‌های کوچک ✦ خلاصه‌ی درس‌ها ✦ چیزهایی که نباید فراموش کنم ✦ نکته‌های طلایی ✦ خاطره‌های کوچک ✦ خلاصه‌ی درس‌ها ✦</div>
      </section>

      <section className="notes-section shell" id="notes">
        <div className="section-heading">
          <div><span className="mini-label">آخرین نوشته‌ها</span><h2>ورق‌های دفترچه</h2></div>
          <p>برای باز شدن هر یادداشت، روی آن کلیک کن.</p>
        </div>
        <NotesBoard notes={notes} />
      </section>

      <section className="howto shell" id="about">
        <div className="tape" aria-hidden="true" />
        <span className="howto-icon">✎</span>
        <div>
          <span className="mini-label">برای صاحب دفترچه</span>
          <h2>چطور یک یادداشت تازه اضافه کنم؟</h2>
          <p>یک فایل جدید در پوشه‌ی <code>content/notes</code> بساز، متن را با Markdown بنویس و اگر دوست داشتی تصویر را با الگوی <code>![توضیح](آدرس تصویر)</code> داخلش بگذار.</p>
        </div>
        <div className="steps"><span>۱</span> فایل نمونه را کپی کن <i>←</i> <span>۲</span> متن را عوض کن <i>←</i> <span>۳</span> در گیت‌هاب ذخیره کن</div>
      </section>

      <footer className="shell"><span>با ♡ و کلی فکر قشنگ ساخته شده</span><a href="#top">برگشت به بالا ↑</a></footer>
    </main>
  );
}
