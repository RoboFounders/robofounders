import { ArrowUpRight, Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contacts, media } from "@/content/media";

// Temporarily hide these cards pending client approval; retain profiles and assets.
const hiddenMemberIds = new Set(["yasumitsu", "hiromichi", "eiichiro"]);

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

export default function Team() {
  const { t } = useLanguage();
  const visibleMembers = t.team.members.filter(
    (member) => !hiddenMemberIds.has(member.id),
  );

  return (
    <section id="team" className="section">
      <div className="wrap">
        <p className="eyebrow">{t.team.label}</p>
        <h2>{t.team.title}</h2>
        <div className="founder-profile">
          <img
            src={media.founder}
            alt="Mariel Asami Fukase"
            loading="lazy"
            width="1000"
            height="646"
          />
          <div>
            <p className="eyebrow">{t.team.founderRole}</p>
            <h3>Mariel Asami Fukase</h3>
            <p>{t.team.bio}</p>
            <a
              className="text-link"
              href={contacts.founderLinkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="team-intro">
          <h3>{t.team.heading}</h3>
          <p>{t.team.body}</p>
        </div>
        <div className="team-grid">
          {visibleMembers.map((member) => (
            <article key={member.id}>
              <div className="team-photo-frame">
                {media.team[member.id] ? (
                  <img
                    src={media.team[member.id]}
                    alt={member.name}
                    loading="lazy"
                    width="800"
                    height="800"
                  />
                ) : (
                  <div
                    className="team-placeholder"
                    role="img"
                    aria-label={`${member.name}: ${t.team.photoPending}`}
                  >
                    <span>{initials(member.name)}</span>
                  </div>
                )}
              </div>
              <div className="team-card-copy">
                <div className="team-card-name">
                  <h4>{member.name}</h4>
                  {member.linkedin && (
                    <a className="team-linkedin" href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn: ${member.name}`}>
                      <Linkedin size={18} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p>{member.role}</p>
                <small className="team-bio">{member.bio}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
