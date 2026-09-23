type PageName = "home" | "research" | "members" | "gallery";

export function SiteHeader({ active }: { active: PageName }) {
  return (
    <header className="header">
      <div className="wrap">
        <div className="brand-row">
          <a className="brand" href="/" aria-label="Нүүр хуудас"><img src="/must-sict-cybersecurity-logo.png" alt="ШУТИС МХТС Кибер аюулгүй байдлын судалгааны баг" /></a>
        </div>
        <nav aria-label="Үндсэн цэс">
          <a className={active === "home" ? "active" : ""} href="/">Нүүр</a>
          <a className={active === "research" ? "active" : ""} href="/research">Судалгаа</a>
          <a className={active === "members" ? "active" : ""} href="/members">Багийн гишүүд</a>
          <a className={active === "gallery" ? "active" : ""} href="/gallery">Зургийн цомог</a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="wrap footer-grid">
    <section className="footer-about"><img src="/footer-logo.png" alt="Кибер аюулгүй байдлын судалгааны баг" /><p>Кибер аюулгүй байдлын судалгааны баг нь орчин үеийн кибер аюул заналыг судалж, хамгаалалтын шинэлэг арга, технологид суурилсан шийдэл боловсруулах чиглэлээр ажилладаг.</p></section>
    <section className="footer-links"><h2>Холбоос</h2><span className="footer-rule" /><a href="/">Нүүр</a><a href="/members">Багийн гишүүд</a><a href="/research">Судалгаа</a><a href="/gallery">Зургийн цомог</a><a href="/#location">Байршил</a></section>
    <section className="footer-contact"><h2>Холбоо барих</h2><span className="footer-rule" /><a className="footer-email" href="mailto:munkhbayar.b@must.edu.mn"><b>✉</b><span>munkhbayar.b@must.edu.mn</span></a><p><b>⌖</b><span>ШУТИС-ийн Мэдээлэл, холбооны технологийн сургууль, Баянзүрх дүүрэг, Улаанбаатар, Монгол Улс</span></p><h3>БИДЭНТЭЙ ХОЛБОГДОХ</h3><div className="social-links"><a href="https://www.facebook.com/mustsict" target="_blank" rel="noreferrer" aria-label="Facebook">f</a><a href="https://www.youtube.com/@%D0%A8%D0%B8%D0%BD%D0%B6%D0%BB%D1%8D%D1%85%D0%A3%D1%85%D0%B0%D0%B0%D0%BD%D0%A2%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B9%D0%BD%D0%98%D1%85%D0%A1%D1%83%D1%80%D0%B3%D1%83" target="_blank" rel="noreferrer" aria-label="YouTube">▶</a><a href="https://www.sict.edu.mn/mn" target="_blank" rel="noreferrer" aria-label="МХТС веб сайт">W</a></div></section>
  </div><div className="footer-bottom"><div className="wrap"><p>© 2026 Кибер аюулгүй байдлын судалгааны баг</p><p>ШУТИС · МХТС</p></div></div></footer>;
}
