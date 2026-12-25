import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import "./PhysicalsiBanner.css";

// Copy based on physicalsi.net's homepage and community navigation.
const copy = {
  en: {
    label: "THE PHYSICAL AI COMMUNITY",
    title: "Great ideas move forward together.",
    body: "Meet the people building what’s next. Physicalsi connects Physical AI startups, robotics engineers, and hardware labs around the world.",
    topics: ["Robotics news", "Community & insights", "Events & connections"],
    cta: "Explore Physicalsi",
  },
  ja: {
    label: "PHYSICAL AI コミュニティ",
    title: "つながりから、次の可能性へ。",
    body: "Physicalsiは、世界のPhysical AIスタートアップ、ロボティクスエンジニア、ハードウェア研究機関をつなぐグローバルなプラットフォームです。",
    topics: ["ロボティクスニュース", "コミュニティ・知見", "イベント・交流"],
    cta: "Physicalsiを見る",
  },
};

export default function PhysicalsiBanner() {
  const { lang } = useLanguage();
  const content = copy[lang] || copy.en;
  return (
    <section className="physicalsi-section" id="physicalsi" aria-labelledby="physicalsi-title">
      <div className="wrap">
        <div className="physicalsi-banner">
          <div className="physicalsi-copy">
            <p className="physicalsi-eyebrow"><span />{content.label}</p>
            <h2 id="physicalsi-title">{content.title}</h2>
            <p className="physicalsi-description">{content.body}</p>
            <ul className="physicalsi-topics">
              {content.topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </div>
          <div className="physicalsi-destination">
            <img src="/media-kit/physicalsi-neue-montreal-dark.svg" alt="PhysicalSI" width="1840" height="480" />
            <a className="physicalsi-cta" href="https://physicalsi.net" target="_blank" rel="noopener noreferrer">
              {content.cta}<ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
