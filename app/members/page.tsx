import { members } from "@/lib/members";
import { SiteFooter, SiteHeader } from "@/components/site-header";

export default function MembersPage() {
  return <main><SiteHeader active="members" /><section className="page-hero wrap"><p className="kicker">MEMBERS</p><h1>Багийн гишүүд</h1><p>Кибер аюулгүй байдлын судалгаа, инновацын чиглэлээр хамтран ажиллаж буй баг.</p></section><section className="member-cards wrap">{members.map(member=><article className="member-profile-card" key={member.slug}><img src={member.image} alt={`${member.name} хөрөг зураг`} /><div className="member-card-copy"><h2>{member.name}</h2><p className="member-card-degree">{member.degree}</p><p>{member.position}</p><div className="keyword-list">{member.keywords.slice(0,3).map(keyword=><span key={keyword}>{keyword}</span>)}</div><a href={`/members/${member.slug}`}>Дэлгэрэнгүй →</a></div></article>)}</section><SiteFooter /></main>;
}
