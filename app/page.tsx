import { SiteFooter, SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main id="home">
      <SiteHeader active="home" />

      <section className="intro wrap" id="about" aria-labelledby="about-title">
        <p className="kicker">ТАНИЛЦУУЛГА</p><h1 id="about-title">Судалгаанд суурилсан аюулгүй ирээдүйн төлөө</h1>
        <p className="lead">ШУТИС-ийн Мэдээлэл, холбооны технологийн сургуулийн Кибер аюулгүй байдлын судалгааны баг нь орчин үеийн кибер аюул заналыг судалж, хамгаалалтын шинэлэг арга, технологид суурилсан шийдэл боловсруулах чиглэлээр ажилладаг.</p>
        <h2 className="about-heading">Бидний тухай</h2>
        <p className="lead">БНСУ-ын Засгийн газрын буцалтгүй тусламж, КОЙКА олон улсын хамтын ажиллагааны байгууллагын дэмжлэгээр хэрэгжсэн “МХТС-ийн чадавхыг бэхжүүлэх” төслийн хүрээнд Кибер аюулгүй байдлын судалгааны баг байгуулагдсан. Тус баг нь судалгаа, инновацыг хөгжүүлж, багш, судлаач, оюутнуудын судалгааны чадавхыг нэмэгдүүлэх замаар Монгол Улсын кибер аюулгүй байдлын хөгжилд хувь нэмэр оруулахыг зорьдог.</p>
      </section>

      <section className="facility wrap" aria-labelledby="laboratory-title">
        <div className="facility-copy"><h2 id="laboratory-title">Судалгаа, сургалтын орчин</h2><p>Орчин үеийн тоног төхөөрөмж бүхий лаборатори нь багш, судлаач, оюутнуудын судалгаа, туршилт болон практик сургалтыг дэмжинэ.</p></div>
        <div className="lab-photos"><img src="/koica-lab-1.png" alt="КОЙКА төслийн кибер аюулгүй байдлын лаборатори" /><img src="/koica-lab-2.png" alt="Кибер аюулгүй байдлын лабораторийн сургалтын орчин" /></div>
        <div className="location-block" id="location"><div className="location-heading"><h2>Байршил</h2></div><div className="map-wrap"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2200.325412427661!2d106.9637006757364!3d47.92065257122047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d9691f3ab1910cd%3A0x26a53c35c8113432!2sSchool%20of%20Information%20and%20Telecommunication%20Technology!5e1!3m2!1sen!2smn!4v1790097387495!5m2!1sen!2smn" title="МХТС-ийн байршил" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></div>
      </section>

      <SiteFooter />
    </main>
  );
}
