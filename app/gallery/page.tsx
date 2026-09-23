import { SiteFooter, SiteHeader } from "@/components/site-header";

export default function GalleryPage() {
  return <main><SiteHeader active="gallery" /><section className="page-hero wrap"><p className="kicker">GALLERY</p><h1>Зургийн цомог</h1><p>Судалгаа, сургалт болон КОЙКА лабораторийн орчин.</p></section><section className="gallery-grid wrap"><figure><img src="/koica-lab-1.png" alt="КОЙКА төслийн кибер аюулгүй байдлын лаборатори" /><figcaption>КОЙКА төслийн кибер аюулгүй байдлын лаборатори</figcaption></figure><figure><img src="/koica-lab-2.png" alt="Лабораторийн сургалт, судалгааны орчин" /><figcaption>Сургалт, судалгааны орчин</figcaption></figure></section><SiteFooter /></main>;
}
