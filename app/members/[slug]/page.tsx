import { members } from "@/lib/members";
import { SiteFooter, SiteHeader } from "@/components/site-header";

export default async function MemberDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = members.find(item => item.slug === slug);
  if (!member) return <main><SiteHeader active="members" /><section className="page-hero wrap"><h1>Гишүүн олдсонгүй</h1><a href="/members">Багийн гишүүд рүү буцах</a></section><SiteFooter /></main>;
  return <main><SiteHeader active="members" /><article className="member-detail wrap"><aside><img src={member.image} alt={`${member.name} хөрөг зураг`} /><h1>{member.name}</h1><p className="detail-degree">{member.degree}</p><p>{member.position}</p><div className="contact-card"><h2>Холбоо барих</h2><span>И-мэйл</span><a href={`mailto:${member.email}`}>{member.email}</a><span>Харьяалал</span><p>ШУТИС, МХТС<br />Кибер аюулгүй байдлын тэнхим</p></div></aside><div className="detail-content"><section><p className="kicker">RESEARCH INTERESTS</p><h2>Судалгааны чиглэл</h2><div className="detail-keywords">{member.keywords.map(keyword=><span key={keyword}>{keyword}</span>)}</div></section><section><p className="kicker">EDUCATION</p><h2>Боловсрол</h2><div className="education-list">{member.education.map((item,index)=>{const [degree,...school]=item.split(" — ");return <article key={index}><h3>{degree}</h3><p>{school.join(" — ")}</p></article>})}</div></section><a className="back-link" href="/members">← Багийн гишүүд рүү буцах</a></div></article><SiteFooter /></main>;
}
