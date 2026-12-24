import { media } from "./media";
import { ces2027Opportunities } from "./ces2027Opportunities";
import { ces2027MicExhibition } from "./ces2027MicExhibition";
import { techHubYokohama } from "./techHubYokohama";
import { ces2027PrecisionEngineering } from "./ces2027PrecisionEngineering";
import { ces2027MovementDexterity } from "./ces2027MovementDexterity";

export const newsArticles = {
  [ces2027MovementDexterity.id]: ces2027MovementDexterity,
  [ces2027PrecisionEngineering.id]: ces2027PrecisionEngineering,
  [techHubYokohama.id]: techHubYokohama,
  [ces2027MicExhibition.id]: ces2027MicExhibition,
  [ces2027Opportunities.id]: ces2027Opportunities,
  "usm-ergomotion-partnership": {
    id: "usm-ergomotion-partnership",
    date: "2026.11",
    category: { en: "Company News", ja: "企業ニュース" },
    images: {
      hero: media.ergomotionDemo,
      researcher: "/images/news/usm-ergomotion/mohd-hafiidz-jaafar.png",
      researchTeam: "/images/news/usm-ergomotion/usm-research-team.jpeg",
      leadResearcher: "/images/news/usm-ergomotion/ahmad-sufril-azlan-mohamed.png",
    },
    heroDisplay: "contain",
    video: {
      src: "/videos/news/usm-ergomotion-demo.mp4",
      afterIntro: true,
      hasAudio: false,
    },
    en: {
      title: "RoboFounders Partners with Universiti Sains Malaysia (USM) to Advance Robotics R&D Using ERGOMOTION AI Motion Analysis Technology",
      subtitles: [],
      lead: "RoboFounders Inc. (Tokyo, Japan and San Francisco, USA; CEO: Mariel Asami Fukase) has entered into a research collaboration with Universiti Sains Malaysia (USM) to leverage ERGOMOTION, an AI-powered human motion analysis technology developed by USM's research team.",
      videoLabel: "ERGOMOTION human motion analysis demonstration",
      introFeature: {
        heading: "Strengthening Our Partnership with Universiti Sains Malaysia (USM)",
        imageKey: "researchTeam",
        alt: "RoboFounders and USM research collaborators together at an exhibition",
        text: "RoboFounders and the USM research team are collaborating to analyze human muscle movements and replicate them through robotic hand technology, translating cutting-edge research into practical solutions for real-world manufacturing applications.",
        people: [
          { name: "Dr. Mohd Hafiidz Bin Jaafar", role: "Co-Researcher, School of Industrial Technology, USM" },
          { name: "Mariel Fukase", role: "Founder & CEO, RoboFounders" },
          { name: "Ahmad Sufril Azlan Mohamed", role: "Lead Researcher, Associate Professor, School of Computer Sciences, USM" },
        ],
      },
      videoCaption: "Motion analysis demonstration by ERGOMOTION",
      heroAlt: "ERGOMOTION dashboard showing a camera view, a 3D pose, and an ergonomic risk assessment",
      sections: [
        {
          heading: "Bridging Human Movement Analysis and Robotics Through AI",
          paragraphs: [
            "Through this collaboration, RoboFounders aims to utilize AI-based analysis of human body, hand, and finger movements to support its future research and development in robotics.",
            "ERGOMOTION uses standard cameras to capture and analyze human movements, estimating body joint angles, movement speeds, and hand and finger movements. Its development version also supports detailed hand and finger tracking, including 21 landmarks per hand, estimated 3D coordinates, finger bend angles, and finger-curl measurements.",
            "By combining USM's expertise in AI-based motion analysis with RoboFounders' robotics development capabilities, the collaboration will explore how human movement data can be applied to robotic technologies, including future robotic hand development and control systems.",
            "ERGOMOTION was originally developed for ergonomic risk assessment and also offers potential applications in manufacturing environments. By analyzing workers' movements and identifying ergonomic risk factors, the technology may contribute to improving workplace safety and supporting the automation of physically demanding tasks.",
            "Through this partnership, RoboFounders and USM aim to bring university research closer to real-world industrial applications, explore new possibilities in human-robot collaboration, and contribute to addressing practical challenges in the manufacturing industry.",
            "**Together, we aim to connect human movement, AI, and robotics to help shape the future of manufacturing.**",
          ],
        },
        {
          heading: "About the lead researcher",
          profile: {
            imageKey: "leadResearcher",
            width: 485,
            height: 484,
            name: "Assoc. Prof. Dr. Ahmad Sufril Azlan Mohamed",
            affiliation: "School of Computer Sciences, Universiti Sains Malaysia (USM)",
            paragraphs: [
              "Associate Professor Dr. Ahmad Sufril Azlan Mohamed is an academic at the School of Computer Sciences, Universiti Sains Malaysia (USM), specialising in artificial intelligence, computer vision, motion capture, and human motion analysis. His research interests include image and video processing, object tracking, medical imaging, and virtual reality. His current work focuses on AI-driven motion recognition, multi-camera markerless motion capture, human pose and spine curvature estimation, ergonomic risk assessment, and industrial hazard detection.",
              "He also explores Physical AI in robotics, particularly how data captured from skilled workers’ hand movements can inform the design and control of robotic hands for manufacturing tasks. Through industry–academia collaboration, he aims to bring these technologies into real-world manufacturing environments and support industrial innovation in Penang, across Malaysia, and throughout ASEAN.",
            ],
          },
        },
        {
          heading: "About the co-researcher",
          profile: {
            imageKey: "researcher",
            name: "Dr. Mohd Hafiidz Bin Jaafar",
            affiliation: "School of Industrial Technology, Universiti Sains Malaysia (USM)",
            paragraphs: [
              "Dr. Mohd Hafiidz Bin Jaafar is an academic at Universiti Sains Malaysia (USM), specializing in occupational safety and health, ergonomics, biomechanics, and human motion analysis.",
              "His expertise in biomechanics modelling and motion capture supports research into human movement and its potential applications in next-generation robotic systems.",
            ],
          },
        },
        {
          heading: "Message from USM's Lead Researcher",
          attribution: [
            "**Assoc. Prof. Dr. Ahmad Sufril Azlan Mohamed**\n**Lead Researcher**\nSchool of Computer Sciences, Universiti Sains Malaysia (USM)",
            "**Co-Researcher: Assoc. Prof. Ts. Dr. Mohd Hafiidz Jaafar**\nSchool of Industrial Technology, Universiti Sains Malaysia (USM)",
          ],
          quoteParagraphs: [
            "“We are confident that combining the technical expertise in robotic hand development accumulated over more than 20 years by RoboFounders’ Head of Robotics Technology Development with the company’s global team structure, advanced engineering capabilities, and deep understanding of the manufacturing industry will enable us to create solutions that deliver genuine value to industry.",
            "In particular, by integrating technologies for analyzing human body, hand, and finger movements with RoboFounders’ expertise in robotics, we hope to contribute to the future of industrial robotics and help address the practical challenges facing the manufacturing sector.",
            "Penang, Malaysia, where our university is located, is a major manufacturing hub, home to numerous Japanese manufacturers and companies from across ASEAN. It is deeply meaningful and a great pleasure for us to share the research achievements developed here in Penang with the world.",
            "Through our collaboration with RoboFounders, we are proud to take university research beyond the laboratory and develop it into practical technologies that can be implemented in real factory environments, opening up new possibilities for the future of robotics and manufacturing.”",
          ],
        },
        {
          heading: "Message from Mariel Asami Fukase, CEO of RoboFounders",
          quoteParagraphs: [
            "“The skills and expertise possessed by experienced craftspeople and skilled workers are invaluable assets to the manufacturing industries of Japan and across Asia.",
            "By combining USM’s advanced motion analysis technology with the more than 20 years of robotic hand development experience of our Head of Robotics Technology Development, we aim to translate human movements and skills into practical robotics applications and pass this valuable knowledge on to the next generation.",
            "Our vision is not simply a future in which robots replace human workers. Rather, we aspire to create a new manufacturing environment where human capabilities and skills are enhanced, and people and robots work together, supporting one another.”",
          ],
        },
      ],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "RoboFounders、マレーシア科学大学（USM）と提携し、ERGOMOTIONのAI動作解析技術を活用したロボティクスの研究開発を推進",
      subtitles: [],
      lead: "RoboFounders Inc.（日本・東京、米国・サンフランシスコ、CEO：深瀬マリエル麻美）は、マレーシア科学大学（Universiti Sains Malaysia：USM）の研究チームが開発したAI人間動作解析技術「ERGOMOTION」を活用するため、同大学との研究協力を開始しました。",
      videoLabel: "ERGOMOTIONによる人体動作解析のデモ",
      introFeature: {
        heading: "マレーシア科学大学（USM）との連携を強化",
        imageKey: "researchTeam",
        alt: "展示会でのRoboFoundersとUSM研究チームの集合写真",
        text: "RoboFoundersとUSM研究チームは、人間の筋肉の動きを解析し、その動きをロボットハンドで再現する技術の研究開発に取り組んでいます。先端研究を実際の製造現場で活用できる技術へと発展させることを目指します。",
        people: [
          { name: "Dr. Mohd Hafiidz Bin Jaafar", role: "共同研究者、USM産業技術学部" },
          { name: "Mariel Fukase", role: "RoboFounders 創業者・CEO" },
          { name: "Ahmad Sufril Azlan Mohamed", role: "研究代表者・准教授、USMコンピュータサイエンス学部" },
        ],
      },
      videoCaption: "動作解析デモ提供：ERGOMOTION",
      heroAlt: "カメラ映像、3D姿勢、人間工学的リスク評価を表示するERGOMOTIONの画面",
      sections: [
        {
          heading: "AIによる人間の動作解析とロボティクスの融合",
          paragraphs: [
            "本協業を通じて、RoboFoundersは、人間の身体・手・指の動きをAIで解析する技術を活用し、今後のロボティクス分野における研究開発に役立てていくことを目指します。",
            "ERGOMOTIONは、一般的なカメラを使用して人間の動作を撮影・解析し、身体の関節角度、動作速度、手や指の動きなどを推定する技術です。開発版では、より詳細な手指のトラッキングにも対応しており、片手につき21個の特徴点を検出し、推定3D座標、指の曲げ角度、指のカール量などのデータを取得できます。",
            "USMが有するAI動作解析の専門知識と、RoboFoundersのロボティクス開発能力を組み合わせることで、人間の動作データを、将来的なロボットハンドの開発や制御システムを含むロボティクス技術にどのように応用できるかを探求していきます。",
            "また、ERGOMOTIONはもともと人間工学的なリスク評価を目的として開発された技術であり、製造現場における応用も期待されています。作業者の動作を分析し、人間工学的なリスク要因を特定することで、職場の安全性向上や、身体的負担の大きい作業の自動化を支援できる可能性があります。",
            "本提携を通じて、RoboFoundersとUSMは、大学で培われた研究成果を実際の産業現場での応用へとつなげ、人間とロボットの協働における新たな可能性を探るとともに、製造業が直面する実務上の課題解決に貢献することを目指します。",
            "**人間の動き、AI、そしてロボティクスをつなぎ、製造業の未来を切り拓いていきます。**",
          ],
        },
        {
          heading: "CEO 深瀬マリエル麻美のコメント",
          quoteParagraphs: [
            "「熟練作業者が持つ技能や技術は、日本をはじめアジアの製造業にとって非常に貴重な財産です。USMが持つ優れた動作解析技術と、当社ロボット技術開発部長が20年以上にわたり培ってきたロボットハンド開発の経験を組み合わせることで、人間の動作や技能をロボティクス技術に活用し、次世代へとつないでいきたいと考えています。",
            "私たちが目指すのは、ロボットが人間の仕事を単に置き換える未来ではありません。人間の能力や技能を拡張し、人とロボットが互いに支え合いながら働く、新しい製造現場の実現です。」",
          ],
        },
        {
          heading: "研究代表者の紹介",
          profile: {
            imageKey: "leadResearcher",
            width: 485,
            height: 484,
            name: "Assoc. Prof. Dr. Ahmad Sufril Azlan Mohamed",
            affiliation: "マレーシア科学大学（USM）コンピュータサイエンス学部",
            paragraphs: [
              "マレーシア科学大学（Universiti Sains Malaysia：USM）コンピュータサイエンス学部の准教授。人工知能（AI）、コンピュータビジョン、モーションキャプチャ、人間の動作解析を専門とする。",
              "画像・映像処理、物体追跡、医用画像解析、バーチャルリアリティ（VR）など幅広い研究分野に取り組む。現在は、AIを活用した動作認識、複数カメラによるマーカーレス・モーションキャプチャ、人体姿勢および脊柱湾曲の推定、人間工学に基づく作業リスク評価、産業現場における危険検知などの研究を推進している。",
              "また、ロボティクスにおけるPhysical AIにも注力しており、熟練作業者の手指の動作から取得したデータを、製造現場向けロボットハンドの設計・制御に活用する研究にも取り組んでいる。",
              "産学連携を通じて、これらの先端技術の実際の製造現場への導入と、ペナン州をはじめとするマレーシア全土およびASEAN地域の産業イノベーションの促進を目指している。",
            ],
          },
        },
        {
          heading: "共同研究者の紹介",
          profile: {
            imageKey: "researcher",
            name: "Dr. Mohd Hafiidz Bin Jaafar",
            affiliation: "マレーシア科学大学（USM）産業技術学部",
            paragraphs: [
              "Dr. Mohd Hafiidz Bin Jaafarは、マレーシア科学大学（USM）の研究者であり、労働安全衛生、人間工学、バイオメカニクス、人間の動作解析を専門としています。",
              "バイオメカニクスのモデリングとモーションキャプチャに関する専門知識を生かし、人間の動作と、その次世代ロボットシステムへの応用の可能性に関する研究を支えています。",
            ],
          },
        },
        {
          heading: "USM　研究代表者のコメント",
          attribution: [
            "**Assoc. Prof. Dr. Ahmad Sufril Azlan Mohamed**\n**研究代表者（Lead Researcher）**\nSchool of Computer Sciences, Universiti Sains Malaysia (USM)",
            "**共同研究者：Assoc. Prof. Ts. Dr. Mohd Hafiidz Jaafar**\nSchool of Industrial Technology, Universiti Sains Malaysia (USM)",
          ],
          quoteParagraphs: [
            "「RoboFoundersのロボット技術開発部長が20年以上にわたり培ってきたロボットハンド開発の技術的専門知識に、グローバルなチーム体制、高度なエンジニアリング、そして製造業に対する深い理解が組み合わさることで、産業界に真に価値のあるソリューションを生み出せると確信しています。",
            "特に、人間の身体や手指の動作を解析する技術と、RoboFoundersが持つロボティクス分野の知見を融合させることで、産業用ロボティクスの未来に貢献し、製造業が直面する現実的な課題の解決につなげたいと考えています。",
            "私たちの大学が位置するマレーシアのペナン州は、重要な製造業の集積地であり、多くの日系メーカーやASEAN各国の企業が拠点を構えています。このペナンの地で積み重ねてきた研究成果を、世界に向けて発信できることは、私たちにとって非常に意義深く、大きな喜びです。",
            "RoboFoundersとの協業を通じて、大学の研究を研究室の外へと展開し、実際の工場現場で活用される技術へと発展させ、ロボティクスと製造業の未来に新たな可能性を切り拓いていけることを誇りに思います。」",
          ],
        },
      ],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "physical-ai-robotics-partners-2026": {
    id: "physical-ai-robotics-partners-2026",
    date: "2026.11",
    category: { en: "Company News", ja: "企業ニュース" },
    images: { hero: "/images/news/physical-ai-partners-2026.png" },
    heroDisplay: "contain",
    en: {
      title: "RoboFounders Seeks Technology and Business Partners in Physical AI and Next-Generation Robotics",
      subtitles: ["Building the future of robotics and manufacturing through Japan’s planetary roller screw technology"],
      lead: "RoboFounders is seeking technology and business partners in Japan and overseas for joint R&D, proof-of-concept projects, and commercial applications in Physical AI and next-generation robotics.",
      introParagraphs: ["Its core focus is planetary roller screw technology, complemented by robot hands, electric actuators, and AI solutions for manufacturing."],
      sections: [
        {
          heading: "Our vision",
          paragraphs: [
            "The adoption of humanoid and industrial robots requires high-performance motion mechanisms, precision power transmission, robotic manipulation, and practical integration into manufacturing environments.",
            "RoboFounders is developing hardware and manufacturing technologies for Physical AI using Japan’s precision engineering strengths. Its aim is to automate hazardous work, address labor shortages, and improve manufacturing productivity.",
          ],
        },
        {
          heading: "Technology areas for collaboration",
          paragraphs: ["RoboFounders welcomes technology integration, joint development, and proof-of-concept opportunities in these areas:"],
          bullets: [
            "Planetary roller screws and precision motion mechanisms for humanoids, industrial robots, and semiconductor equipment",
            "Electric actuators and linear drive systems",
            "Gearboxes and power transmission technologies",
            "Robot hands and end effectors for gripping, assembly, and hazardous work",
            "Tactile sensors and robotic control",
            "Manufacturing AI and robot integration, including machine vision and quality inspection",
          ],
        },
        {
          heading: "Potential collaboration opportunities",
          bullets: [
            "Integration of motion components into humanoid and industrial robots",
            "Joint development of actuators and robotic mechanisms",
            "Proof-of-concept projects at manufacturing and automotive facilities",
            "Solutions combining AI, robotics, and hardware",
            "Business development across Japan, ASEAN, and the United States",
            "Technology licensing, distribution, and strategic business partnerships",
          ],
        },
        {
          heading: "Expanding our global presence",
          paragraphs: [
            "RoboFounders has been selected to exhibit at the JETRO Japan Pavilion at CES 2027.",
            "Through CES 2027 and other international events, the company aims to introduce Japan-developed planetary roller screw technology and Physical AI innovations to global markets while expanding international collaboration and demonstrations.",
          ],
        },
        {
          heading: "Partner inquiries",
          paragraphs: ["RoboFounders welcomes inquiries from companies, research institutions, manufacturers, and technology partners interested in planetary roller screws, robotic motion systems, robot hands, and AI for manufacturing."],
        },
      ],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "RoboFounders、Physical AI・次世代ロボティクス分野における技術・事業パートナーを募集",
      subtitles: ["日本発の遊星ローラーねじ技術を核に、次世代ロボティクスと製造業の未来を共創"],
      lead: "株式会社RoboFoundersは、日本のものづくり技術とPhysical AIを融合し、次世代ロボティクスと製造業の発展を目指す技術・事業パートナーを国内外で募集しています。",
      introParagraphs: ["主力技術である遊星ローラーねじをはじめ、ロボットハンド、電動アクチュエーター、製造業向けAIなどで技術連携、共同開発、実証実験（PoC）を推進します。"],
      sections: [
        {
          heading: "RoboFoundersが目指すこと",
          paragraphs: [
            "ヒューマノイドや産業用ロボットの普及には、高性能な駆動機構、精密な動力伝達技術、柔軟なロボット制御、製造現場への実装が不可欠です。",
            "日本の精密加工・製造技術を基盤にPhysical AIを支える技術を開発し、危険作業の自動化、人手不足への対応、生産性向上を目指します。",
          ],
        },
        {
          heading: "協業・共同開発を募集する技術領域",
          bullets: [
            "遊星ローラーねじ・精密駆動機構",
            "電動アクチュエーター・リニア駆動機構",
            "減速機・動力伝達技術",
            "ロボットハンド・エンドエフェクター",
            "触覚センサー・ロボット制御",
            "製造業向けAI・ロボット統合（画像認識・品質検査など）",
          ],
        },
        {
          heading: "想定する協業の形",
          bullets: [
            "ロボット・ヒューマノイドメーカーへの部品・駆動技術の採用",
            "アクチュエーターやロボット機構の共同開発",
            "製造現場・自動車関連工場でのPoCと実証実験",
            "AI・ロボティクス技術を組み合わせたソリューション開発",
            "日本・ASEAN・米国を中心としたグローバル事業展開",
            "技術ライセンス、販売・代理店、戦略的パートナーシップ",
          ],
        },
        {
          heading: "グローバル展開に向けて",
          paragraphs: [
            "RoboFoundersはCES 2027のJETRO Japan Pavilionへの出展企業として採択されています。",
            "国際的な展示・交流機会を活用し、日本発の遊星ローラーねじ技術とPhysical AI関連技術を世界市場へ発信するとともに、海外企業との協業や実証機会を広げます。",
          ],
        },
        {
          heading: "協業・お問い合わせ",
          paragraphs: ["遊星ローラーねじ、ロボット駆動機構、ロボットハンド、製造業向けAIなどの技術連携・共同開発に関心をお持ちの企業、研究機関、技術パートナーからのお問い合わせを歓迎します。"],
        },
      ],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "ces-2027-japan-pavilion": {
    id: "ces-2027-japan-pavilion",
    date: "2026.10",
    category: { en: "Company News", ja: "企業ニュース" },
    images: { hero: "/images/news/ces-2027-japan-pavilion.png" },
    heroDisplay: "contain",
    en: {
      title: "RoboFounders to Exhibit at CES 2027 Japan Pavilion",
      subtitles: [
        "Bringing Japan’s planetary roller screw technology to the world to power the next generation of humanoid robots",
        "Advancing Physical AI and the future of intelligent manufacturing",
      ],
      lead: "RoboFounders, a Japan-born Physical AI and robotics company, will exhibit at the Japan Pavilion at CES 2027 in Las Vegas in January 2027.",
      introParagraphs: [
        "The company is developing robotics technologies, including planetary roller screws, alongside Manufacturing AI solutions for real industrial challenges. It is also advancing proof-of-concept work in Malaysian automotive factories, including AI-powered quality inspection.",
      ],
      sections: [
        {
          heading: "Advancing Japanese precision manufacturing for next-generation robotics",
          paragraphs: [
            "As humanoid and industrial robots advance, demand is growing for motion mechanisms that provide high force, precision, and durability. Planetary roller screws are one of the key technologies supporting this next generation of robotics.",
            "RoboFounders aims to enable scalable production of planetary roller screws with Japanese manufacturing partners. By bringing Japan’s precision engineering expertise to robotics, the company seeks to strengthen component supply and the foundation for Physical AI.",
          ],
        },
        {
          heading: "Manufacturing AI proof of concept in Malaysian automotive factories",
          paragraphs: [
            "RoboFounders is validating AI-powered solutions for real factory challenges in Malaysian automotive manufacturing environments, including quality inspection.",
            "Manufacturers face labor shortages, hazardous operations such as welding, and growing demands for quality control. The company aims to combine AI and robotics to automate industrial tasks, improve quality and productivity, and enhance worker safety.",
            "Working in actual manufacturing settings will help turn the technology into practical solutions that can be deployed and scaled.",
          ],
        },
        {
          heading: "Building the technology and manufacturing ecosystem for Physical AI",
          paragraphs: [
            "RoboFounders aims to connect precision motion components, robotic hardware, Manufacturing AI, and real industrial applications into the infrastructure needed to bring Physical AI into manufacturing.",
            "Connecting Japanese manufacturing expertise, Southeast Asian industrial environments, and global robotics markets, particularly in the United States, can accelerate cross-border collaboration and deployment.",
          ],
        },
        {
          heading: "Accelerating global partnerships at CES 2027",
          paragraphs: [
            "At CES 2027, RoboFounders plans to meet manufacturers, automotive companies, robotics developers, and technology partners to expand collaborations, advance manufacturing proof-of-concept projects, and explore business opportunities.",
            "The company welcomes partners interested in planetary roller screws, Manufacturing AI, robotic integration, and proof-of-concept initiatives in automotive and industrial manufacturing.",
            "CES 2027 takes place January 6–9, 2027, in Las Vegas. The Japan Pavilion will be at Eureka Park.",
          ],
        },
        {
          heading: "About RoboFounders",
          paragraphs: [
            "RoboFounders is a Japan-born Physical AI and robotics company focused on planetary roller screws and Manufacturing AI solutions. Through a network connecting Japan, Malaysia, and the United States, it works with manufacturing and technology partners to bring robotics into industrial environments.",
          ],
        },
      ],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "RoboFounders、CES 2027「Japan Pavilion」に出展",
      subtitles: [
        "次世代ヒューマノイドを支える日本発の遊星ローラーねじ技術を世界へ",
        "遊星ローラーねじとPhysical AIで、次世代ロボティクスと製造業の変革を推進",
      ],
      lead: "日本発のPhysical AI・ロボティクス企業RoboFoundersは、2027年1月に米国ラスベガスで開催されるCES 2027のJapan Pavilionに出展します。",
      introParagraphs: [
        "次世代ロボットの基盤となる遊星ローラーねじなどのロボティクス技術と、製造現場の課題解決を目指す製造業向けAI技術の開発・実装に取り組んでいます。",
      ],
      sections: [
        {
          heading: "次世代ロボットを支える日本の精密製造技術",
          paragraphs: [
            "ヒューマノイドロボットや産業用ロボットの進化に伴い、高い推力、精度、耐久性を備えた駆動機構の重要性が高まっています。遊星ローラーねじは、次世代ロボティクスを支える重要なモーション技術の一つです。",
            "RoboFoundersは、日本の製造技術を活かした遊星ローラーねじの量産体制の構築を進めています。転造・熱処理・ナット加工などの工程を担う製造パートナーや、量産化に関心のある企業との連携を歓迎します。",
            "日本の精密加工・製造技術を次世代ロボティクスへつなぎ、安定した部品供給とPhysical AIの発展を支える基盤づくりに貢献します。",
          ],
        },
        {
          heading: "マレーシアの自動車製造現場で製造業AIの実証を推進",
          paragraphs: [
            "マレーシアの自動車製造現場では、品質検査をはじめとする課題に対し、AIを活用したソリューションの有効性検証（PoC）を進めています。",
            "製造業では人手不足に加え、溶接などの危険作業や品質検査の高度化が課題です。RoboFoundersはAIとロボティクスを組み合わせ、作業の自動化、品質・生産性の改善、作業者の安全性向上を目指します。",
            "実際の現場での検証を通じて、活用できるソリューションの構築と将来的な導入拡大を推進します。",
          ],
        },
        {
          heading: "Physical AIを支える技術と製造エコシステムの構築へ",
          paragraphs: [
            "遊星ローラーねじなどの精密駆動部品、ロボットハードウェア、製造業AI、実際の製造現場をつなぎ、Physical AIが産業で活用されるための技術基盤とエコシステムを構築します。",
            "日本のものづくり技術、マレーシアの製造現場、米国を中心とするグローバルなロボティクス市場をつなぎ、国境を越えた技術連携と実装を加速します。",
          ],
        },
        {
          heading: "CES 2027を通じてグローバルな連携と実証を加速",
          paragraphs: [
            "CES 2027では、世界の製造業、自動車関連企業、ロボティクス企業、技術パートナーとの連携を広げ、製造現場でのPoCや事業提携を推進します。",
            "遊星ローラーねじ、製造業向けAI、ロボット統合、自動車・製造現場での実証に関心をお持ちの企業・技術パートナーとの連携を歓迎します。",
            "CES 2027は2027年1月6日から9日まで米国ラスベガスで開催され、Japan PavilionはEureka Parkに出展します。",
          ],
        },
        {
          heading: "RoboFoundersについて",
          paragraphs: [
            "RoboFoundersは日本発のPhysical AI・ロボティクス企業です。遊星ローラーねじをはじめとする技術と製造業向けAIソリューションを通じ、危険作業の自動化、人手不足への対応、生産性向上に取り組んでいます。日本、マレーシア、米国をつなぐネットワークで、産業現場への導入を目指します。",
          ],
        },
      ],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "kabilan-kb-advisor": {
    id: "kabilan-kb-advisor",
    date: "2026.10",
    category: { en: "Team News", ja: "チームニュース" },
    images: { hero: "/images/news/kabilan-kb/portrait.jpg" },
    heroDisplay: "contain",
    socialLinks: [
      { platform: "LinkedIn", url: "https://www.linkedin.com/in/kabilan-kb/" },
      { platform: "X", url: "https://x.com/kabilankb2003?s=11" },
      { platform: "Medium", url: "https://medium.com/@kabilankb2003" },
      { platform: "YouTube", url: "https://www.youtube.com/channel/UCsVQ8geR_TpBlaiPNH25XQg" },
    ],
    en: {
      title: "Kabilan KB Joins RoboFounders as Advisor",
      subtitles: [],
      lead: "We are pleased to announce that Kabilan KB has joined RoboFounders as an Advisor.",
      sections: [
        {
          heading: "Advancing Physical AI and robotics",
          paragraphs: [
            "As an NVIDIA Omniverse Ambassador and Dell Ambassador, Kabilan is active in the fields of robotics simulation, deep learning, and Physical AI.",
            "In his role as an Advisor to RoboFounders, Kabilan will support and help lead our Physical AI projects, contributing his expertise to the development and deployment of next-generation robotics technologies.",
            "We are excited to welcome Kabilan to the RoboFounders team and look forward to working together to advance the future of Physical AI and robotics.",
          ],
        },
      ],
      socialHeading: "Learn more about Kabilan KB",
      backLink: "Back to News & Events",
    },
    ja: {
      title: "Kabilan KBがRoboFoundersのAdvisorに就任",
      subtitles: [],
      lead: "このたび、Kabilan KB氏がRoboFoundersのAdvisor（アドバイザー）に就任しましたことをお知らせいたします。",
      sections: [
        {
          heading: "Physical AIとロボティクスの未来に向けて",
          paragraphs: [
            "Kabilan氏は、NVIDIA Omniverse Ambassador、Dell Ambassadorとして、ロボティクスシミュレーション、ディープラーニング、Physical AIの分野で幅広く活動しています。",
            "RoboFoundersではAdvisorとして、これまで培ってきた専門知識を活かし、Physical AIプロジェクトの推進・リードに携わっていただきます。",
            "Kabilan氏をRoboFoundersのチームに迎えられることを大変嬉しく思います。今後、Physical AIとロボティクスの未来を切り拓くために、ともに取り組んでいくことを楽しみにしています。",
          ],
        },
      ],
      socialHeading: "Kabilan KB氏の活動はこちら",
      backLink: "ニュース一覧へ戻る",
    },
  },
  "nikkei-genai-sum-2026": {
    id: "nikkei-genai-sum-2026",
    date: "2026.08.28",
    category: { en: "In the Media", ja: "メディア掲載" },
    images: { hero: "/images/news/nikkei-genai-sum/print-coverage.jpg" },
    heroDisplay: "contain",
    en: {
      title: "RoboFounders Featured in Nikkei's GenAI/SUM 2026 Coverage",
      subtitles: [],
      lead: "August 28, 2026: RoboFounders was featured in the Nikkei Shimbun print edition as one of the AI startups expected to make an impact in the future, in connection with GenAI/SUM 2026.",
      sections: [],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "日経新聞本紙「GenAI/SUM2026」に掲載",
      subtitles: [],
      lead: "2026年8月28日：日経新聞本紙にこれから活躍が期待されるAIスタートアップ　GenAI/SUM2026に掲載されました。",
      sections: [],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "x-hub-tokyo-boston": {
    id: "x-hub-tokyo-boston",
    date: "2026.09.28",
    category: {
      en: "Press Release",
      ja: "プレスリリース",
    },
    images: {
      hero: "/images/news/x-hub-boston/image-1.jpg",
      event: "/images/news/x-hub-boston/image-2.jpg",
      program: "/images/news/x-hub-boston/image-3.jpg",
    },
    supportingImages: ["event", "program"],
    video: null,
    en: {
      title:
        "RoboFounders Selected for Tokyo & JETRO “X-HUB TOKYO GLOBAL STARTUP ACCELERATOR OUTBOUND PROGRAM” Boston Course",
      subtitles: [
        "― Selected within less than 1 month from founding. Bringing Made-in-Japan Physical AI and robotics technology to the world ―",
        "― Accelerating humanoid robotics and manufacturing business expansion in Boston, USA ―",
      ],
      lead: "RoboFounders Inc. (Headquarters: Tokyo; Founder & CEO: Mariel Fukase) is pleased to announce its selection for the Boston Course of the “X-HUB TOKYO GLOBAL STARTUP ACCELERATOR OUTBOUND PROGRAM”, an outbound acceleration program promoted by the Tokyo Metropolitan Government and the Japan External Trade Organization (JETRO).",
      supportingImageAlts: [
        "Participants at the X-HUB TOKYO-BOSTON AI Bootcamp",
        "X-HUB TOKYO-BOSTON AI Bootcamp group photograph",
      ],
      sections: [
        {
          heading: "Expanding to the Global Market from Day One",
          paragraphs: [
            "RoboFounders established its US entity RoboFounders, Inc. on June 12, 2026, followed by its Japanese entity RoboFounders Inc. on August 19, 2026.",
            "Within less than one month from its founding, the company was selected for the X-HUB TOKYO Boston Course.",
            "From its earliest days, RoboFounders looks beyond Japan to global markets across the US and ASEAN, driving the real-world deployment and commercialization of Physical AI and robotics technology.",
          ],
        },
        {
          heading: "THE PHYSICAL AI PLATFORM FOR MANUFACTURING",
          paragraphs: [
            "Under the mission of “THE PHYSICAL AI PLATFORM FOR MANUFACTURING”, RoboFounders connects robotics, AI, core motion components, software, and shop-floor manufacturing expertise to create Physical AI solutions for industry.",
            "Our goal is not simply to be another robot manufacturer.",
            "We are building a unified platform that bridges precision hardware, AI models, and real-world production environments to deploy Physical AI in the physical world.",
            "In particular, we aim to automate dangerous, harsh, and repetitive tasks—such as welding, inspection, and heavy handling—so human workers can operate in safer manufacturing environments.",
          ],
        },
        {
          heading: "Roller Screws Powering Humanoid Robots",
          paragraphs: [
            "RoboFounders is advancing the development of planetary roller screws—critical motion components for joints and linear actuators in humanoid and next-generation robotics.",
            "Compared to conventional ball screws of the same size, screw diameter, and lead, our target engineering specifications achieve:",
          ],
          bullets: [
            "~4× Longer Lifetime",
            "~4× Static Load Capacity",
            "~4× Dynamic Load Capacity",
          ],
          followUp: "This delivers for humanoid and industrial robotics:",
          subBullets: [
            "More Payload — Higher load handling capability",
            "Longer Lifetime — Lower maintenance and replacement frequency",
            "More Compact Design — Lighter, space-efficient actuator packaging",
            "Higher Reliability — Resilience under continuous high-load cycles",
            "More Design Freedom — Custom kinematic matching per robot maker requirements",
          ],
          closing:
            "We support robot manufacturers through custom engineering, rapid prototyping, and volume production.",
        },
        {
          heading: "Next-Generation Dexterous Robotic Hands",
          paragraphs: [
            "Alongside veteran engineers with 48 years of shop-floor tooling experience and teams across Japan and ASEAN, RoboFounders develops factory-ready dexterous robotic hands.",
            "Our objective goes beyond mimicking hand kinematics in a research lab: we build lightweight, energy-efficient robotic hands with human-like flexibility and tactile sensitivity capable of handling diverse industrial workpieces.",
            "Rooted in 48 years of hands-on expertise across welding, plating, assembly, and quality inspection, our hands are built for harsh shop floors.",
            "We are actively partnering with humanoid makers, manufacturing enterprises, and research labs for application-specific co-development and PoCs.",
          ],
        },
        {
          heading: "Accelerating US Market Expansion in Boston",
          paragraphs: [
            "Through the X-HUB TOKYO Boston Course, RoboFounders will accelerate business development across North America.",
            "From September 28 to October 2, 2026, RoboFounders will participate in Boston AI Week, engaging directly with the Massachusetts AI, Robotics, and Deep Tech ecosystem. Boston AI Week connects AI companies, startups, manufacturers, universities, and research institutions across the state.",
            "In Boston, we target partnerships with:",
          ],
          bullets: [
            "Humanoid robot manufacturers",
            "Robotics OEMs and system integrators",
            "Physical AI / AI companies",
            "Industrial manufacturing enterprises",
            "Universities and research institutions",
            "Strategic industrial partners",
          ],
          closing:
            "Key focus areas include co-development and supply of roller screws and robotic hands, shop-floor Physical AI PoCs, and strategic US partnerships.",
        },
      ],
      quote: {
        speaker: "Mariel Fukase (深瀬マリエル麻美)",
        role: "Founder & CEO, RoboFounders",
        text: "“RoboFounders was built from day one with a global perspective. Our mission is not merely to build hardware, but to create the integrated platform connecting AI, robots, core components, software, and the factory floor to realize Physical AI in practice.\n\nWe are deeply honored to be selected for the X-HUB TOKYO Boston Course so soon after our founding. Boston boasts one of the world’s foremost hubs for AI, robotics, and deep tech. Through partnerships with local robot manufacturers, industrial leaders, research institutes, and technology partners, we will bring Japan’s manufacturing excellence to global production floors.”",
      },
      visionHeading: "Japan × ASEAN × USA",
      visionText: [
        "RoboFounders is forging a cross-border ecosystem connecting Japan × ASEAN × USA.",
        "Connecting Japanese component engineering, ASEAN manufacturing hubs, and the US AI & robotics ecosystem, we tackle critical global challenges in labor shortages, industrial safety, and productivity.",
        "From critical components to intelligent robots — from robots to the factory floor.",
        "Our ultimate vision is a future where Physical AI eliminates the need for humans to perform hazardous labor.",
        "To realize this future, we advance technology and business as one—spanning core mechanical components, robotic hands, AI intelligence, and factory PoC deployment.",
      ],
      collaborationHeading: "Business Partnerships & Strategic Collaboration",
      collaborationIntro:
        "RoboFounders welcomes collaboration with enterprises, research institutions, and technology partners across the following areas:",
      collaborationItems: [
        "Co-development & volume production of roller screws",
        "Dexterous robotic hand co-development & PoC trials",
        "Technical partnerships with humanoid robot makers",
        "Physical AI shop-floor PoCs and plant deployments",
        "Joint R&D in AI and robotics systems",
        "Commercial and distribution partnerships in the US & ASEAN",
        "Business partnerships and strategic collaboration",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Let’s build the future of Physical AI together.",
      ctaButton: "Get in touch",
      backLink: "← Back to News & Events",
    },
    ja: {
      title:
        "RoboFounders、東京都・JETRO「X-HUB TOKYO GLOBAL STARTUP ACCELERATOR OUTBOUND PROGRAM」Bostonコースに採択",
      subtitles: [
        "― 創業からわずか1か月未満で採択。Made in JapanのPhysical AI・ロボティクス技術を世界へ ―",
        "― 米国Bostonでヒューマノイドロボット・製造業向け事業の展開を加速 ―",
      ],
      lead: "株式会社RoboFounders（本社：東京都、Founder & CEO：Mariel Fukase）は、東京都および日本貿易振興機構（JETRO）が推進する海外展開支援プログラム「X-HUB TOKYO GLOBAL STARTUP ACCELERATOR OUTBOUND PROGRAM」のBostonコースに採択されたことをお知らせいたします。",
      supportingImageAlts: [
        "X-HUB TOKYO-BOSTON AI Bootcampの参加者",
        "X-HUB TOKYO-BOSTON AI Bootcampでの集合写真",
      ],
      sections: [
        {
          heading: "創業直後から、世界市場へ",
          paragraphs: [
            "RoboFoundersは、2026年6月12日に米国法人RoboFounders, Inc.を設立し、同年8月19日に日本法人である株式会社RoboFoundersを設立しました。",
            "そして今回、米国法人の創業からわずか1か月未満という創業初期のタイミングで、X-HUB TOKYO Bostonコースに採択されました。",
            "創業直後から日本国内だけにとどまらず、米国・ASEANを含むグローバル市場を見据え、Physical AI・ロボティクス技術の社会実装と事業展開を進めています。",
          ],
        },
        {
          heading: "THE PHYSICAL AI PLATFORM FOR MANUFACTURING",
          paragraphs: [
            "RoboFoundersは、「THE PHYSICAL AI PLATFORM FOR MANUFACTURING」を掲げ、ロボティクス、AI、コアコンポーネント、ソフトウェア、そして製造現場の知見をつなぎ、製造業のためのPhysical AIソリューションを構築しています。",
            "目指しているのは、単なるロボットメーカーではありません。",
            "コアコンポーネントからロボット、AI、そして実際の製造現場までをつなぎ、Physical AIを現実世界に実装するためのプラットフォームを構築することです。",
            "特に、溶接、検査、搬送など、人にとって危険・過酷・反復的な作業をロボットが担い、人がより安全に働ける製造環境の実現を目指しています。",
          ],
        },
        {
          heading: "ヒューマノイドロボットを支える「遊星ローラーねじ」",
          paragraphs: [
            "RoboFoundersでは、ヒューマノイドロボットや次世代ロボットの関節・アクチュエータなどに使用される重要なモーションコンポーネントである遊星ローラーねじの開発を進めています。",
            "同一サイズ、同一ねじ径、同一リードのボールスクリューとの比較において、現在開発を進めている技術では、設計上の目標として以下を目指しています。",
          ],
          bullets: [
            "約4倍の長寿命",
            "約4倍の静的荷重容量",
            "約4倍の動的荷重容量",
          ],
          followUp: "これにより、ヒューマノイドロボットや産業用ロボットにおいて、",
          subBullets: [
            "More Payload ― より高い荷重性能",
            "Longer Lifetime ― 長寿命化によるメンテナンス・交換頻度の低減",
            "More Compact Design ― 小型・軽量なアクチュエータ設計",
            "Higher Reliability ― 高荷重・繰り返し動作への対応",
            "More Design Freedom ― メーカーごとの要求に応じた設計自由度",
          ],
          closing:
            "の実現を目指しています。また、カスタム設計、プロトタイピングから量産まで、ロボットメーカーの要求に応じた共同開発にも取り組んでいます。",
        },
        {
          heading: "人の手に近い、次世代ロボットハンド",
          paragraphs: [
            "RoboFoundersは、日本のロボットハンド開発を長年担ってきた技術者と、日本・ASEANの製造現場に精通した専門チームとともに、実際の工場で使われることを前提とした次世代ロボットハンドの開発にも取り組んでいます。",
            "目指しているのは、単に人間の手の動きを再現するロボットハンドではありません。",
            "人の手に近い形状・柔軟性・繊細さを持ち、軽量・省電力で、さまざまなワークを扱えるロボットハンドです。",
            "溶接、メッキ、組立、検査など、実際の製造現場で培われた48年にわたる技術・経験をもとに、研究室の中だけではなく、実際の工場で活用できるロボットハンドの実現を目指しています。",
            "今後は、ヒューマノイドロボットメーカー、製造企業、研究機関等との共同開発やPoCを通じて、用途に応じたカスタム設計から量産化まで、現場のニーズに合わせた開発を進めていきます。",
          ],
        },
        {
          heading: "Bostonで、米国市場への展開を加速",
          paragraphs: [
            "今回のX-HUB TOKYO Bostonコースへの採択を機に、RoboFoundersは米国での事業開発をさらに加速します。",
            "2026年9月28日〜10月2日にはBoston AI Weekに参加し、BostonのAI・Robotics・Deep Techエコシステムとの接点を構築します。Boston AI Weekは、AI企業、スタートアップ、製造業、大学・研究機関など、マサチューセッツ州のAIエコシステムをつなぐイベントとして開催されています。",
            "Bostonでは、以下の企業・組織との連携を目指します。",
          ],
          bullets: [
            "ヒューマノイドロボットメーカー",
            "ロボティクス企業",
            "Physical AI / AI企業",
            "製造業",
            "大学・研究機関",
            "戦略的パートナー",
          ],
          closing:
            "特に、遊星ローラーねじやロボットハンドなどのコアコンポーネントの提供・共同開発、製造現場におけるPhysical AIのPoC、米国企業との戦略的パートナーシップにつなげていきます。",
        },
      ],
      quote: {
        speaker: "深瀬マリエル麻美（Mariel Fukase）",
        role: "Founder & CEO, RoboFounders",
        text: "「RoboFoundersは、創業直後から世界市場を見据えて事業をスタートしました。\n\n私たちが目指しているのは、単なるロボットメーカーではありません。\nAI、ロボット、コアコンポーネント、ソフトウェア、そして製造現場をつなぎ、Physical AIを実際の現場に実装していくためのプラットフォームを構築することです。\n\n今回、創業から間もないタイミングでX-HUB TOKYO Bostonコースに採択いただいたことを大変光栄に思っています。\nBostonには、AI、Robotics、Deep Techを中心とした世界有数のエコシステムがあります。\n現地のロボットメーカー、製造業、研究機関、パートナーの皆様との出会いを通じて、日本で培われた技術を世界の製造現場へ届けるための事業機会を創出していきます。」",
      },
      visionHeading: "Japan × ASEAN × USA",
      visionText: [
        "RoboFoundersは、Japan × ASEAN × USAを軸に、Physical AI・ロボティクスのグローバルエコシステム構築を進めています。",
        "日本の製造業・ロボティクス技術と、ASEANの製造現場、そして米国のAI・Robotics・Deep Techエコシステムをつなぎ、世界の製造業が抱える人手不足、安全性、生産性などの課題に取り組みます。",
        "From critical components to intelligent robots — from robots to the factory floor.",
        "そして、RoboFoundersが目指すのは、Physical AIによって、人が危険な仕事をしなくていい未来。",
        "その実現に向けて、ロボットの基盤となるコンポーネントから、ロボットハンド、AI、そして製造現場へのPoC・導入まで、技術と事業を一体で進めていきます。",
      ],
      collaborationHeading: "Business Partnerships & Strategic Collaboration",
      collaborationIntro:
        "企業・研究機関・技術パートナーの皆さまとの連携を歓迎しています。",
      collaborationItems: [
        "遊星ローラーねじの共同開発・量産",
        "ロボットハンドの共同開発・PoC",
        "ヒューマノイドロボットメーカーとの技術連携",
        "製造業におけるPhysical AIのPoC・導入",
        "AI・ロボティクス技術の共同研究",
        "米国・ASEANにおける事業・販売パートナーシップ",
        "事業連携および技術協業",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Let’s build the future of Physical AI together.",
      ctaButton: "お問い合わせ",
      backLink: "← ニュース一覧へ戻る",
    },
  },
  "ivs2026-startup-market": {
    id: "ivs2026-startup-market",
    date: "2026.07.03",
    category: {
      en: "Exhibitions & Events",
      ja: "展示会・イベント",
    },
    images: {
      hero: "/images/news/ivs-2026/founder-at-ivs.webp",
    },
    heroDisplay: "contain",
    video: null,
    en: {
      title: "RoboFounders Exhibits at IVS2026 Startup Market",
      subtitles: [
        "— Showcasing a Manufacturing-Focused Physical AI Platform with “Protect People. Automate Danger.” —",
      ],
      lead: "RoboFounders, Inc. exhibited at the Startup Market of IVS2026, one of Japan’s largest startup conferences, held in Kyoto, Japan, from July 1–3, 2026.",
      sections: [
        {
          heading: "RoboFounders at IVS2026 Startup Market",
          paragraphs: [
            "IVS2026 brought together startups, corporations, government organizations, media, and other ecosystem participants from Japan and around the world.",
            "Startup Market is one of IVS’s key programs. Launched in 2025, it features promising startups recommended by industry organizations and prominent entrepreneurs or selected through a competitive screening process. In 2026, 340 startups exhibited over three days, with approximately 100 companies rotating each day.",
          ],
        },
        {
          heading: "Showcasing the Future of Manufacturing through Physical AI × Robotics",
          paragraphs: [
            "Through its participation in Startup Market, RoboFounders presented its vision of using Physical AI and robotics to enable automation, reduce dependence on manual labor, and improve safety in manufacturing environments.",
            "Manufacturers today face growing challenges, including labor shortages, a shortage of skilled workers, and the need to automate physically demanding and hazardous processes such as welding, painting, assembly, and inspection.",
            "RoboFounders is developing a Physical AI platform for manufacturing that combines AI, robotics, robotic hands, computer vision, and other technologies to address real-world challenges on the factory floor and support practical deployment.",
            "At IVS2026, RoboFounders introduced the concept “One AI Platform, One Autonomous Factory”—a more flexible and autonomous factory in which multiple robots and AI technologies work together through an integrated Physical AI platform.",
          ],
        },
        {
          heading: "Engaging with Companies, Partners, and the Global Startup Ecosystem",
          paragraphs: [
            "Throughout the event, RoboFounders welcomed visitors from a wide range of industries, including manufacturing, logistics, services, and IT.",
            "Discussions focused on practical challenges and future applications of Physical AI and robotics, including factory automation, workplace safety, AI-powered inspection and quality control, and the introduction of robotics into manufacturing operations.",
            "The event also created opportunities to connect with international companies, technology partners, and startup ecosystem participants while exchanging ideas about linking Japanese manufacturing expertise, ASEAN manufacturing markets, and the U.S. AI and robotics ecosystem.",
            "RoboFounders is currently working with manufacturing companies in Japan and Malaysia on initiatives involving AI vision inspection, robotics, and factory automation.",
          ],
        },
        {
          heading: "Japan × ASEAN × USA: Bringing Physical AI to the Real World",
          paragraphs: [
            "RoboFounders is pursuing the social and industrial implementation of Physical AI across Japan, ASEAN, and the United States.",
            "By connecting Japan’s manufacturing expertise and technologies, ASEAN’s rapidly growing manufacturing markets, and innovation in AI and robotics—particularly from the United States—RoboFounders aims to create new solutions for critical manufacturing challenges such as labor shortages and hazardous work.",
            "Going forward, RoboFounders will pursue PoCs with manufacturing companies, joint development with robotics and AI companies, technology and business collaboration, sales and distribution partnerships, and international market expansion.",
          ],
        },
        {
          heading: "Event Information",
          paragraphs: [
            "IVS 2026 — Startup Market",
            "Kyoto, Japan · July 1–3, 2026",
          ],
        },
      ],
      visionHeading: "The Future of Manufacturing Starts Now.",
      visionText: [
        "RoboFounders will continue to build on the connections made at IVS2026 and accelerate the real-world implementation of Physical AI through collaboration with manufacturers, technology companies, and ecosystem partners around the world.",
      ],
      collaborationHeading: "Seeking PoC and Partnership Opportunities",
      collaborationIntro:
        "RoboFounders welcomes discussions with companies and partners interested in:",
      collaborationItems: [
        "Introducing Physical AI and robotics into manufacturing operations",
        "Addressing hazardous work, physically demanding tasks, and labor shortages",
        "Testing and deploying AI and robotics in real manufacturing environments",
        "Expanding robotics businesses into Japan, ASEAN, and the United States",
        "Exploring joint development, technology partnerships, and commercial collaboration",
      ],
      ctaTitle: "Protect People. Automate Danger.",
      ctaSubtitle: "Let’s bring Physical AI into the real world.",
      ctaButton: "Get in touch",
      backLink: "← Back to News & Events",
    },
    ja: {
      title: "RoboFounders、IVS2026 Startup Marketに出展",
      subtitles: [
        "― 製造業向けPhysical AIプラットフォームで「Protect People. Automate Danger.」を発信 ―",
      ],
      lead: "株式会社RoboFoundersは、2026年7月1日から7月3日まで京都で開催された国内最大級のスタートアップカンファレンス「IVS2026」のStartup Marketに出展いたしました。",
      sections: [
        {
          heading: "IVS2026 Startup Marketに出展",
          paragraphs: [
            "IVS2026は、国内外のスタートアップ、企業、自治体、メディアなど、多様なプレイヤーが集結する、日本を代表するスタートアップイベントの一つです。",
            "Startup Marketは、2025年から開始されたIVSの注目コンテンツの一つで、業界団体や著名起業家からの推薦、または審査を通過したスタートアップが出展する展示エリアです。2026年は3日間で延べ340社が出展し、1日あたり約100社が入れ替わる形式で、多様なスタートアップが最新の事業・技術を発信しました。",
          ],
        },
        {
          heading: "Physical AI × Roboticsで、製造業の未来を発信",
          paragraphs: [
            "RoboFoundersは今回のStartup Marketへの出展を通じて、Physical AIとロボティクスを活用し、製造現場における自動化・省人化・安全性向上を実現するという事業ビジョンを発信しました。",
            "現在、製造業では人手不足や熟練人材の不足に加え、溶接・塗装・組立・検査など、身体的負担や危険を伴う作業の自動化が重要な課題となっています。",
            "RoboFoundersは、こうした製造現場の課題に対して、AI、ロボット、ロボットハンド、画像認識などの技術を組み合わせ、現場への導入までを見据えたPhysical AIソリューションの構築に取り組んでいます。",
            "今回の展示では「One AI Platform, One Autonomous Factory」というコンセプトを掲げ、複数のロボットやAI技術を製造現場で連携させ、より柔軟で自律的な工場を実現する構想を紹介しました。",
          ],
        },
        {
          heading: "製造業を中心に、幅広い企業・パートナーと意見交換",
          paragraphs: [
            "会期中は、製造業をはじめ、物流、サービス、ITなど幅広い分野の企業・関係者にブースへお立ち寄りいただきました。",
            "RoboFoundersのPhysical AIへの取り組みに対して、製造現場における自動化、安全性向上、AIによる検査・品質管理、ロボット導入などについて、具体的な課題や導入構想に関する意見交換が行われました。",
            "また、日本国内の企業だけでなく、海外企業、技術パートナー、スタートアップ関係者との交流も生まれ、日本の製造技術、ASEANの製造現場、米国のAI・ロボティクスエコシステムをつなぐ方向性について意見を交わす機会となりました。",
            "RoboFoundersは現在、日本・マレーシアを中心に、製造業向けのAI画像検査、ロボティクス、工場自動化などの取り組みを進めています。",
          ],
        },
        {
          heading: "Japan × ASEAN × USAで、Physical AIの社会実装へ",
          paragraphs: [
            "RoboFoundersは、Japan × ASEAN × USAを軸に、Physical AIの製造現場への社会実装を目指しています。",
            "日本が持つ製造業の知見や技術、ASEANの成長する製造市場、そして米国を中心とするAI・ロボティクスのイノベーションをつなぐことで、人手不足や危険作業などの課題に対する新たなソリューションの創出を目指します。",
            "今後は、製造企業とのPoC、ロボット・AI企業との共同開発、販売・事業連携、海外展開に向けたパートナーシップなどを積極的に進めてまいります。",
          ],
        },
        {
          heading: "イベント情報",
          paragraphs: [
            "IVS 2026 — Startup Market",
            "京都 · 2026年7月1日〜3日",
          ],
        },
      ],
      visionHeading: "The Future of Manufacturing Starts Now.",
      visionText: [
        "IVS2026でいただいたご縁を今後の事業につなげるとともに、多様な企業・パートナーとの共創を通じて、Physical AIの製造現場への社会実装を加速してまいります。",
      ],
      collaborationHeading: "製造業・ロボティクス企業とのPoC・パートナーシップ",
      collaborationIntro:
        "RoboFoundersでは、以下のような企業・パートナーとの協業を歓迎しています。",
      collaborationItems: [
        "製造現場でPhysical AI・ロボティクスを導入したい企業",
        "危険作業・重労働・人手不足の解決に取り組む製造企業",
        "AI・ロボティクス技術を製造現場で実証したい企業",
        "日本・ASEAN・米国市場での事業展開を目指すロボティクス企業",
        "共同開発・販売連携・技術連携を検討する企業・パートナー",
      ],
      ctaTitle: "Protect People. Automate Danger.",
      ctaSubtitle: "Physical AIを現実の現場へ。",
      ctaButton: "お問い合わせ",
      backLink: "← ニュース一覧へ戻る",
    },
  },
  "diffusion-borneo-beyond-poc": {
    id: "diffusion-borneo-beyond-poc",
    date: "2026.06.24",
    category: {
      en: "Speaking & Events",
      ja: "登壇・イベント",
    },
    images: {
      hero: "/images/news/diffusion-borneo-beyond-poc/hero.webp",
      event: "/images/events/diffusion-borneo.jpeg",
      program: "/images/news/diffusion-borneo-beyond-poc/hero.webp",
      clientStage: "/images/news/diffusion-borneo-beyond-poc/client-stage.jpeg",
    },
    supportingImages: ["clientStage"],
    heroDisplay: "contain",
    video: null,
    en: {
      title:
        "RoboFounders CEO Mariel Asami Fukase Speaks at Diffusion Borneo 2026 on “Beyond POC”",
      subtitles: [
        "― Moving innovation from proof of concept to real-world implementation ―",
        "― Connecting manufacturing expertise across Japan × ASEAN × USA ―",
      ],
      lead: "RoboFounders CEO Mariel Asami Fukase spoke at Diffusion Borneo 2026 | Ignited by Slush'D in Kuching, Sarawak, Malaysia, sharing practical perspectives on the theme of “Beyond POC.”",
      sections: [
        {
          heading: "Turning Innovation into Real-World Deployment",
          paragraphs: [
            "The session explored how companies can move beyond isolated proof-of-concept projects and turn promising technology into practical implementation, commercialization, and sustainable value.",
            "Mariel shared lessons from cross-border open innovation and explained how companies, technologies, and industrial ecosystems can work together to solve real manufacturing challenges.",
          ],
        },
        {
          heading: "Connecting Technology with Manufacturing",
          paragraphs: [
            "Drawing on initiatives involving Japanese companies, the talk highlighted the importance of connecting precision engineering, robotics, AI, software, and factory-floor expertise.",
            "RoboFounders is building the Physical AI platform for manufacturing across Japan, ASEAN, and the United States—helping technology move from experimentation into real production environments.",
          ],
        },
      ],
      quote: {
        speaker: "Mariel Fukase (深瀬マリエル麻美)",
        role: "Founder & CEO, RoboFounders",
        text: "“Our focus is to move technology beyond POC and into real manufacturing environments where it can protect people, improve safety, and create lasting value.”",
      },
      visionHeading: "From POC to the Factory Floor",
      visionText: [
        "RoboFounders connects robotics, AI, critical components, software, and manufacturing expertise to accelerate the real-world deployment of Physical AI.",
        "From Factory to World.",
      ],
      collaborationHeading: "Technology & Manufacturing Collaboration",
      collaborationIntro:
        "We welcome collaboration with manufacturers, research institutions, robotics companies, and technology partners.",
      collaborationItems: [
        "Physical AI and industrial automation PoCs",
        "Robotics component co-development",
        "AI and robotics joint research",
        "Manufacturing deployment across Japan, ASEAN, and the USA",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Let’s bring Physical AI into the real world.",
      ctaButton: "Get in touch",
      backLink: "← Back to News & Events",
    },
    ja: {
      title:
        "Diffusion Borneo 2026にてRoboFounders CEO 深瀬マリエル麻美が「Beyond POC」をテーマに登壇",
      subtitles: [
        "― PoCから現場導入・事業化へ ―",
        "― Japan × ASEAN × USAの製造エコシステムをつなぐ ―",
      ],
      lead: "RoboFounders CEO 深瀬マリエル麻美が、マレーシア・サラワク州クチンで開催されたDiffusion Borneo 2026 | Ignited by Slush'Dにて、「Beyond POC」をテーマに登壇しました。",
      sections: [
        {
          heading: "技術をPoCで終わらせず、現場へ",
          paragraphs: [
            "セッションでは、PoCを実施して終わりにするのではなく、実際の現場導入・事業化へつなげ、持続的な価値を生み出すための考え方を共有しました。",
            "国や企業、技術、産業エコシステムを横断して連携し、製造現場が抱える課題を解決するクロスボーダー・オープンイノベーションについてお話ししました。",
          ],
        },
        {
          heading: "テクノロジーと製造現場をつなぐ",
          paragraphs: [
            "日本企業との取り組みを例に、精密技術、ロボティクス、AI、ソフトウェア、製造現場の知見をつなぐ重要性を紹介しました。",
            "RoboFoundersは、Japan × ASEAN × USAを軸に、技術を実験段階から実際の生産環境へ届ける製造業のためのPhysical AIプラットフォームを構築しています。",
          ],
        },
      ],
      quote: {
        speaker: "深瀬マリエル麻美（Mariel Fukase）",
        role: "Founder & CEO, RoboFounders",
        text: "「技術をPoCで終わらせず、実際の製造現場へ届け、人を守り、安全性を高め、持続的な価値を生み出すことを目指しています。」",
      },
      visionHeading: "PoCから、製造現場へ",
      visionText: [
        "RoboFoundersは、ロボティクス、AI、重要コンポーネント、ソフトウェア、製造の知見をつなぎ、Physical AIの社会実装を加速します。",
        "工場の現場から、世界へ。",
      ],
      collaborationHeading: "技術・製造における協業",
      collaborationIntro:
        "製造企業、研究機関、ロボティクス企業、技術パートナーの皆さまとの連携を歓迎しています。",
      collaborationItems: [
        "製造現場におけるPhysical AI・自動化のPoC",
        "ロボティクス重要部品の共同開発",
        "AI・ロボティクス技術の共同研究",
        "日本・ASEAN・米国における製造現場への導入",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Physical AIを現実の現場へ。",
      ctaButton: "お問い合わせ",
      backLink: "← ニュース一覧へ戻る",
    },
  },
  "diffusion-borneo-2026": {
    id: "diffusion-borneo-2026",
    date: "2026.06.24",
    category: {
      en: "Exhibitions & Conferences",
      ja: "展示会・カンファレンス",
    },
    images: {
      hero: "/images/events/diffusion-borneo.jpeg",
      event: "/images/events/diffusion-borneo.jpeg",
      program: "/images/events/team-banner.jpeg",
    },
    heroDisplay: "tall",
    video: null,
    en: {
      title:
        "RoboFounders Makes Its First Exhibition at Diffusion Borneo 2026 Shortly After Launch",
      subtitles: [
        "― First conference exhibition shortly after founding on June 12, 2026 ―",
        "― Accelerating Physical AI and robotics deployment across ASEAN from Kuching, Sarawak ―",
      ],
      lead: "On June 23–24, 2026, RoboFounders, Inc. exhibited at Diffusion Borneo 2026 | Ignited by Slush'D held in Kuching, Sarawak, Malaysia, marking its first conference exhibition shortly after its founding on June 12, 2026.",
      sections: [
        {
          heading: "First Exhibition Shortly After Founding",
          paragraphs: [
            "Diffusion Borneo is a premier global innovation and ecosystem summit derived from Slush’D Malaysia, gathering startups, enterprises, researchers, and ecosystem builders across ASEAN and international markets to discuss innovation and cross-border collaboration.",
            "During the exhibition, RoboFounders showcased its Physical AI platform, robotics technologies, core motion components, and solutions engineered for dangerous and demanding manufacturing environments.",
            "The event served as an important platform to engage with startups, manufacturing leaders, and ecosystem partners across the region.",
          ],
        },
        {
          heading: "Connecting Japan × ASEAN × USA",
          paragraphs: [
            "RoboFounders is building a global robotics ecosystem connecting precision Japanese component engineering, agile ASEAN manufacturing hubs, and US deep-tech innovation.",
            "Starting from this debut exhibition in Sarawak, RoboFounders will continue forging cross-border partnerships to accelerate the social implementation and global deployment of Physical AI.",
          ],
          bullets: [
            "Expanding shop-floor PoCs and manufacturing automation across ASEAN",
            "Co-developing roller screws and dexterous robotic hands with global partners",
            "Fostering cross-border open innovation connecting Japan, ASEAN, and the US",
          ],
          closing:
            "We will continue connecting critical components, AI intelligence, and real manufacturing floors to build a safer future for industrial workers.",
        },
      ],
      visionHeading: "Japan × ASEAN × USA",
      visionText: [
        "RoboFounders is building the global ecosystem connecting robots, AI, components, data, and manufacturing.",
        "We will continue connecting Japan, ASEAN, and the United States to accelerate the development and real-world deployment of next-generation robotics.",
        "From critical components to intelligent robots — from robots to the factory floor.",
      ],
      collaborationHeading: "Business Partnerships & Strategic Collaboration",
      collaborationIntro:
        "RoboFounders welcomes collaboration with enterprises, research institutions, and technology partners across the following areas:",
      collaborationItems: [
        "Physical AI and industrial automation PoCs",
        "Humanoid robotics component co-development",
        "ASEAN regional distribution and manufacturing partnerships",
        "Business partnerships and strategic collaboration",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Let’s build the future of Physical AI together.",
      ctaButton: "Get in touch",
      backLink: "← Back to News & Events",
    },
    ja: {
      title: "RoboFounders、Diffusion Borneo 2026に創業直後の初出展",
      subtitles: [
        "― 2026年6月12日の米国法人創業直後、初のカンファレンス出展 ―",
        "― マレーシア・サラワク州クチンから、Physical AIとクロスボーダー連携を発信 ―",
      ],
      lead: "2026年6月23日・24日、マレーシア・サラワク州クチンで開催された Diffusion Borneo 2026 | Ignited by Slush'D に、RoboFounders, Inc.が出展いたしました。",
      sections: [
        {
          heading: "創業直後の初出展",
          paragraphs: [
            "Diffusion Borneoは、Slush’D Malaysiaから派生したグローバルなイノベーション・エコシステム・サミットで、ASEANをはじめとする各地域から、スタートアップ、企業、エコシステムビルダーなどが集まり、イノベーションやクロスボーダー連携について議論・交流する場です。",
            "今回の出展は、2026年6月12日のRoboFounders, Inc.の創業直後に行った初めてのカンファレンス出展となりました。",
            "ブースでは、RoboFoundersが取り組むPhysical AI、ロボティクス、重要部品、製造業向けソリューションを紹介し、国内外のスタートアップ、企業、エコシステム支援者の皆さまと交流する機会となりました。",
          ],
        },
        {
          heading: "Japan × ASEAN × USAの連携",
          paragraphs: [
            "RoboFoundersは、Japan × ASEAN × USAを軸に、ロボティクス、AI、重要部品、ソフトウェア、そして製造現場の知見をつなぎ、製造業のためのPhysical AIプラットフォームの構築を目指しています。",
            "創業直後の初出展となった今回の機会を起点に、今後も国境を越えたパートナーシップを構築し、Physical AI・ロボティクス技術の社会実装とグローバル展開を進めてまいります。",
          ],
          bullets: [
            "ASEAN製造業におけるPhysical AI PoCおよび現場導入の推進",
            "遊星ローラーねじ・ロボットハンド等の重要部品の共同開発",
            "日本・ASEAN・米国をつなぐクロスボーダー・オープンイノベーション",
          ],
          closing:
            "技術の現場導入・量産化・世界展開へつなげる取り組みを加速してまいります。",
        },
      ],
      visionHeading: "日本からASEAN、そして世界へ",
      visionText: [
        "RoboFoundersは、部品、ロボット、AI、データ、製造をつなぐグローバルエコシステムの構築を進めています。",
        "今後も、日本・ASEAN・米国をつなぎながら、次世代ロボティクスの社会実装に取り組んでまいります。",
        "From critical components to intelligent robots — from robots to the factory floor.",
      ],
      collaborationHeading: "Business Partnerships & Strategic Collaboration",
      collaborationIntro:
        "企業・研究機関・技術パートナーの皆さまとの連携を歓迎しています。",
      collaborationItems: [
        "製造現場におけるPhysical AIのPoC・現場導入",
        "ヒューマノイドロボット・重要部品の共同開発",
        "ASEAN・グローバル市場における販売・製造パートナーシップ",
        "事業連携および技術協業",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Let’s build the future of Physical AI together.",
      ctaButton: "お問い合わせ",
      backLink: "← ニュース一覧へ戻る",
    },
  },
  "startup-world-cup-malaysia": {
    id: "startup-world-cup-malaysia",
    date: "2026.05.15",
    category: {
      en: "Awards & Events",
      ja: "アワード・イベント",
    },
    images: {
      hero: "/images/news/startup-world-cup-tokyo/founder-rofi-client.webp",
      event: "/images/events/team-banner.jpeg",
      program: "/images/events/team-ivs.jpeg",
    },
    heroDisplay: "tall",
    heroObjectPosition: "center 40%",
    video: {
      src: "/videos/events/event-clip1.mp4",
      poster: "/images/events/robot-hug.jpeg",
    },
    en: {
      title:
        "RoboFounders Selected as a Semi-Finalist at Startup World Cup Malaysia 2026",
      subtitles: [
        "― Competing on Malaysia’s biggest startup stage ―",
        "― Connecting Japan, ASEAN, and the United States to accelerate Physical AI deployment ―",
      ],
      lead: "RoboFounders has been selected as a Semi-Finalist at Startup World Cup Malaysia 2026. We are honored to have the opportunity to showcase our work in Physical AI and robotics on a global startup stage.",
      sections: [
        {
          heading: "Showcasing Physical AI on a Global Startup Stage",
          paragraphs: [
            "Startup World Cup is one of the world’s premier startup pitch competitions organized by Pegasus Tech Ventures, connecting top innovators and corporate leaders worldwide.",
            "At the Malaysia regional competition, RoboFounders stood out as a Semi-Finalist, taking the stage to present our vision for Physical AI and industrial robotics automation.",
            "This selection highlights the growing international interest in Physical AI solutions engineered to automate dangerous and repetitive manufacturing labor while protecting worker safety.",
          ],
        },
        {
          heading: "Advancing Physical AI for Manufacturing",
          paragraphs: [
            "Rather than presenting abstract software concepts, RoboFounders demonstrated how Physical AI bridges the digital and physical realms to solve real-world industrial challenges.",
            "Grounded in our core philosophy—Physical AI starts with the physical layer—our presentation demonstrated how robotics hardware, AI vision, and industrial manufacturing expertise come together across ASEAN and global markets.",
            "Our cross-border model connecting Japanese precision engineering, ASEAN manufacturing hubs, and US innovation resonated strongly with judges and industry leaders.",
          ],
        },
        {
          heading: "Connecting Japan, ASEAN, and the USA",
          paragraphs: [
            "RoboFounders operates across three pivotal regions: precision engineering from Japan, agile production and deployment in ASEAN (Malaysia & Vietnam), and AI and robotics innovation in the United States.",
            "Our participation in Startup World Cup Malaysia reinforces our deep commitment to the Southeast Asian deep-tech ecosystem as a regional launchpad for global manufacturing automation.",
          ],
          bullets: [
            "Deepening partnerships with ASEAN manufacturing and technology leaders",
            "Expanding real-world PoCs across hazardous and high-precision factory environments",
            "Accelerating commercialization of roller screws and dexterous robotic hands",
          ],
          closing:
            "We will continue connecting Japan, ASEAN, and the United States to accelerate the development and real-world deployment of next-generation robotics.",
        },
      ],
      quote: {
        speaker: "Mariel Fukase (深瀬マリエル麻美)",
        role: "Founder & CEO, RoboFounders",
        text: "“Being recognized as a Semi-Finalist at Startup World Cup Malaysia is an exciting milestone for RoboFounders. Our goal is to bring Physical AI from laboratories into real factories to protect people from hazardous work. Showcasing our vision on Malaysia's biggest startup stage was a major step forward. We will continue connecting Japan, ASEAN, and the United States to accelerate the real-world deployment of next-generation robotics.”",
      },
      visionHeading: "Japan × ASEAN × USA",
      visionText: [
        "RoboFounders is building the global ecosystem connecting robots, AI, components, data, and manufacturing.",
        "We will continue connecting Japan, ASEAN, and the United States to accelerate the development and real-world deployment of next-generation robotics.",
        "From critical components to intelligent robots — from robots to the factory floor.",
      ],
      collaborationHeading: "Business Partnerships & Strategic Collaboration",
      collaborationIntro:
        "RoboFounders welcomes collaboration with enterprises, research institutions, and technology partners across the following areas:",
      collaborationItems: [
        "Physical AI and industrial automation PoCs",
        "Humanoid robotics component co-development",
        "ASEAN regional distribution and manufacturing partnerships",
        "Business partnerships and strategic collaboration",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Let’s build the future of Physical AI together.",
      ctaButton: "Get in touch",
      backLink: "← Back to News & Events",
    },
    ja: {
      title: "Startup World Cup Malaysia 2026 セミファイナリストに選出",
      subtitles: [
        "― マレーシア最大のスタートアップの舞台に出場 ―",
        "― 日本・ASEAN・米国をつなぎ、Physical AIの社会実装を加速 ―",
      ],
      lead: "RoboFoundersは、世界最大級のピッチコンテスト「Startup World Cup Malaysia 2026」において、セミファイナリストに選出されましたことをお知らせいたします。グローバルな舞台で、RoboFoundersのPhysical AIおよびロボティクスへの取り組みを発信する機会をいただきました。",
      sections: [
        {
          heading: "世界的な舞台でPhysical AIの取り組みを発信",
          paragraphs: [
            "Startup World Cup（スタートアップワールドカップ）は、米Pegasus Tech Venturesが主催する世界最大級のグローバルピッチコンテストです。世界各国のトップイノベーターや企業リーダーが集う本大会のマレーシア予選において、RoboFoundersがセミファイナリストとして選出されました。",
            "今回のピッチでは、製造現場のためのPhysical AI構想とRoboFoundersの取り組みについてプレゼンテーションを実施し、国内外から大きな注目を集めました。",
            "製造現場における危険・過酷・反復作業をロボットで自動化し、人を守るPhysical AIプラットフォームの重要性と独自性を広くアピールしました。",
          ],
        },
        {
          heading: "製造現場のためのPhysical AIの提唱",
          paragraphs: [
            "RoboFoundersは、単なるソフトウェアの提案にとどまらず、「身体性を持つAI」が現実世界の課題をどう解決するかを提示しました。",
            "核となる思想「Physical AI starts with the physical layer（Physical AIは物理層から始まる）」のもと、日本の精密加工技術と、ASEANのスピード感・製造力、米国のイノベーションをつなぐビジネスモデルが高く評価されました。",
            "実現場に根ざしたロボティクス技術の社会実装を推進してまいります。",
          ],
        },
        {
          heading: "日本 × ASEAN × 米国をつなぐ展開",
          paragraphs: [
            "RoboFoundersは、日本・ASEAN・米国を横断するグローバルなロボティクスエコシステムの構築を推進しています。",
            "マレーシア大会でのセミファイナリスト選出を弾みに、東南アジア地域における製造業パートナーとの連携および現場PoCの展開をさらに加速してまいります。",
          ],
          bullets: [
            "ASEAN製造業およびテクノロジー企業との協業強化",
            "危険作業・高精度作業現場におけるPhysical AI PoCの推進",
            "遊星ローラーねじおよびロボットハンドの社会実装と量産化",
          ],
          closing:
            "今後も、日本・ASEAN・米国をつなぎながら、次世代ロボティクスの社会実装に取り組んでまいります。",
        },
      ],
      quote: {
        speaker: "深瀬マリエル麻美（Mariel Fukase）",
        role: "Founder & CEO, RoboFounders",
        text: "「Startup World Cup Malaysiaでセミファイナリストに選出いただき、大変光栄に思います。私たちが目指すのは、AIとロボティクスによって人が危険な仕事を担わなくてよい未来をつくることです。マレーシア最大のスタートアップステージで私たちのPhysical AIビジョンを伝えられたことは大きな前進です。今後も日本・ASEAN・米国をつなぎながら、次世代ロボティクスの社会実装に取り組んでまいります。」",
      },
      visionHeading: "日本からASEAN、そして世界へ",
      visionText: [
        "RoboFoundersは、部品、ロボット、AI、データ、製造をつなぐグローバルエコシステムの構築を進めています。",
        "今後も、日本・ASEAN・米国をつなぎながら、次世代ロボティクスの社会実装に取り組んでまいります。",
        "From critical components to intelligent robots — from robots to the factory floor.",
      ],
      collaborationHeading: "Business Partnerships & Strategic Collaboration",
      collaborationIntro:
        "企業・研究機関・技術パートナーの皆さまとの連携を歓迎しています。",
      collaborationItems: [
        "製造現場におけるPhysical AIのPoC・現場導入",
        "ヒューマノイドロボット・重要部品の共同開発",
        "ASEAN・グローバル市場における販売・製造パートナーシップ",
        "事業連携および技術協業",
      ],
      ctaTitle: "Tell us your requirements.",
      ctaSubtitle: "Let’s build the future of Physical AI together.",
      ctaButton: "お問い合わせ",
      backLink: "← ニュース一覧へ戻る",
    },
  },
  "jungle-forge-award-2026": {
    id: "jungle-forge-award-2026",
    date: "2026.06.09",
    category: {
      en: "Press Release",
      ja: "プレスリリース",
    },
    images: {
      hero: "/images/events/startups-jungle.jpeg",
      judge: "/images/news/jungle-forge/ayano-masui.png",
    },
    supportingImages: [],
    video: null,
    en: {
      title: "JUNGLE FORGE AWARD Social Impact Edition 2026",
      subtitles: ["Organizer: RoboFounders"],
      lead: "Eight finalists selected from more than 200 applicants presented solutions to social challenges facing Japan at an outdoor pitch event in Malaysia.",
      supportingImageAlts: ["Ayano Masui (FIRST CVC)"],
      sections: [
        {
          heading: "Connecting Southeast Asian innovation with Japan",
          paragraphs: [
            "The JUNGLE FORGE AWARD Social Impact Edition 2026 was held on June 6, 2026, at Taman Tugu, Malaysia. More than 200 startups applied, and eight finalists were selected to present their ideas.",
            "The event focused on connecting Southeast Asian innovation with challenges facing Japan, including an aging population, labor shortages, food security, multicultural integration, and regional revitalization. The finalists were assessed on their technology and business models, as well as their commitment and potential to create meaningful impact in Japan.",
          ],
        },
        {
          heading: "An outdoor, electricity-free pitch event",
          paragraphs: [
            "The competition took place entirely outdoors in the natural surroundings of Taman Tugu and was conducted without electricity. With no projectors, microphones, spotlights, or digital displays, the founders relied on their ideas, voices, and direct connection with the audience.",
            "This low-impact format reflected the event’s belief that meaningful innovation and sustainability should go hand in hand.",
          ],
        },
        {
          heading: "Grand Prize — Robopreneur",
          paragraphs: [
            "Founded in 2015 and based in Malaysia, Robopreneur develops AI-powered service robots and Physical AI solutions for professional and domestic use. Its work spans robotics, AI software, and additive manufacturing for fields including healthcare, hospitality, education, security, cleaning, tourism, and smart cities.",
          ],
          judgeComments: [
            {
              label: "Judge’s comment",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "Addresses key challenges in Japan, including labor shortages, elderly care, and manufacturing. Its solution also has strong potential to address similar challenges globally.",
            },
            {
              label: "Judge’s comment",
              name: "Akiyuki Minami",
              affiliation: "Crest Skill Partners",
              text: "Its service robots and Physical AI offer a practical response to structural labor shortages across Japan and Asia, with strong relevance to hospitals, security, cleaning, and tourism.",
            },
            {
              label: "Judge’s comment",
              name: "Takeshi Kanamori",
              affiliation: "COO, RoboFounders",
              text: "The technology addresses several of Japan’s social challenges, backed by a clear commitment to building partnerships with Japanese companies and organizations.",
            },
          ],
        },
        {
          heading: "Silver Award & Green Award — Qarbotech",
          paragraphs: [
            "Qarbotech is an agritech startup that uses nanotechnology to improve photosynthesis, plant productivity, and crop yields. Its approach is designed to support food security and agricultural sustainability while reducing reliance on additional labor.",
          ],
          judgeComments: [
            {
              label: "Judge’s comment",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "Its patented technology delivers three clear social benefits: reducing CO₂ emissions, increasing food production, and reducing chemical fertilizer use. It also aligns well with Japan’s agricultural needs.",
            },
            {
              label: "Judge’s comment",
              name: "Yuji Hara",
              affiliation: "Director & Partner, Apollo Capital",
              text: "This scalable, proven solution tackles food security, climate change, and smallholder income, with meaningful potential for implementation through Japanese corporate partnerships.",
            },
            {
              label: "Judge’s comment",
              name: "Junichi Eto",
              affiliation: "Managing Director, JRE VENTURES",
              text: "Real-farm validation and clear economic benefits for farmers make the solution highly applicable to Japan’s agricultural sector.",
            },
            {
              label: "Judge’s comment",
              name: "Akiyuki Minami",
              affiliation: "Crest Skill Partners",
              text: "Increasing crop yields without depending on additional labor makes this approach well suited to Japan’s shrinking agricultural workforce.",
            },
            {
              label: "Judge’s comment",
              name: "Takeshi Kanamori",
              affiliation: "COO, RoboFounders",
              text: "The solution is highly relevant to agricultural labor shortages and food self-sufficiency in Japan, with a mature and feasible approach.",
            },
          ],
        },
        {
          heading: "AI Award — Pixelence",
          paragraphs: [
            "Pixelence develops medical AI for brain MRI imaging without contrast injections. Trained on more than 350,000 patient datasets, its technology is designed to improve image quality, support earlier detection, reduce repeated scanning, and lower imaging costs.",
          ],
          judgeComments: [
            {
              label: "Judge’s comment",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "Its AI-powered brain MRI diagnosis without contrast agents offers a clear and focused solution. It combines strong commercial potential with meaningful social impact in an aging society.",
            },
            {
              label: "Judge’s comment",
              name: "Akiyuki Minami",
              affiliation: "Crest Skill Partners",
              text: "The AI could reduce medical costs, patient burden, and diagnostic-imaging workflow challenges at the same time, creating considerable value for an aging Japan.",
            },
            {
              label: "Judge’s comment",
              name: "Daisuke Mitani",
              affiliation: "General Manager, SBI",
              text: "Grounded in scientific evidence, this breakthrough could make MRI access more widely available in underserved regions across Asia and beyond.",
            },
            {
              label: "Judge’s comment",
              name: "Takeshi Kanamori",
              affiliation: "COO, RoboFounders",
              text: "The technology fits Japan’s growing medical-imaging needs and shows strong long-term growth and development potential.",
            },
          ],
        },
        {
          heading: "Next Generation Award — Midwest Composites",
          paragraphs: [
            "Midwest Composites is a Malaysia-based advanced materials startup that converts agricultural waste, including discarded tea leaves, into sustainable bio-composites for industrial applications. Its materials have potential across mobility, manufacturing, automotive, EV, aerospace, and other sectors.",
          ],
          judgeComments: [
            {
              label: "Judge’s comment",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "Its bio-composite materials made from agricultural waste have already been applied to UAVs, buses, and railways. Its proven technology and external recognition demonstrate strong potential.",
            },
            {
              label: "Kids Judge comment",
              name: "Kids Judge",
              affiliation: "JUNGLE FORGE AWARD",
              text: "Turning tea leaves that would otherwise be discarded into a new material was especially impressive.",
            },
            {
              label: "Judge’s comment",
              name: "Yuji Hara",
              affiliation: "Director & Partner, Apollo Capital",
              text: "The biocomposite technology combines decarbonization with high-performance materials for major markets such as automotive, EV, and aerospace, creating strong opportunities with Japanese mobility and manufacturing companies.",
            },
            {
              label: "Judge’s comment",
              name: "Daisuke Mitani",
              affiliation: "SBI",
              text: "Although still at an early stage, the team’s ambition and active pursuit of mass production deserve recognition.",
            },
          ],
        },
        {
          heading: "Open Innovation Award — Global Cerah",
          paragraphs: [
            "Global Cerah is a Malaysia-based sustainability startup that transforms agricultural waste into alternative animal feed through an IoT-enabled circular system. Its solution combines waste management, automation, and optical sensing to create higher-value protein feed while supporting more sustainable agriculture.",
          ],
          judgeComments: [
            {
              label: "Judge’s comment",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "Its automated, IoT-integrated process can reduce waste-treatment costs by 50%. Its licensing model also offers potential for expansion through Japanese partners.",
            },
            {
              label: "Judge’s comment",
              name: "Daisuke Mitani",
              affiliation: "SBI",
              text: "The road ahead will require hard work, but the team has the capability to overcome it. Applying proven technology to a real problem puts the company close to meaningful success.",
            },
            {
              label: "Judge’s comment",
              name: "Junichi Eto",
              affiliation: "Managing Director, JRE VENTURES",
              text: "Its circular model turns organic waste into useful protein and fertilizer. Demonstrated operating impact and scalability give it strong potential to support a more sustainable and resilient food system in Japan.",
            },
          ],
        },
      ],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "JUNGLE FORGE AWARD Social Impact Edition 2026",
      subtitles: ["主催：RoboFounders"],
      lead: "200社を超える応募から選ばれた8社のファイナリストが、マレーシアで開催された屋外ピッチイベントで、日本の社会課題に向けた解決策を発表しました。",
      supportingImageAlts: ["Ayano Masui（FIRST CVC）"],
      sections: [
        {
          heading: "東南アジアのイノベーションと日本をつなぐ",
          paragraphs: [
            "JUNGLE FORGE AWARD Social Impact Edition 2026は、2026年6月6日にマレーシアのTaman Tuguで開催されました。200社を超えるスタートアップから応募があり、その中から8社がファイナリストとして選出されました。",
            "本イベントは、東南アジアのイノベーションと、高齢化、労働力不足、食料安全保障、多文化共生、地方創生といった日本の課題を結びつけることを目的としています。審査では、技術やビジネスモデルだけでなく、日本社会の課題解決に対する姿勢と、実際にインパクトを生み出す可能性も重視されました。",
          ],
        },
        {
          heading: "自然の中で行われた電力を使わないピッチイベント",
          paragraphs: [
            "コンテストはTaman Tuguの自然に囲まれた屋外環境で、電力を使用せずに実施されました。プロジェクター、マイク、照明、デジタルディスプレイを使わず、起業家たちはアイデアと言葉、そして観客との直接的な対話によって事業を伝えました。",
            "環境への負荷を抑えたこの形式には、社会的意義のあるイノベーションと持続可能性を両立させるというイベントの考え方が表れています。",
          ],
        },
        {
          heading: "グランプリ — Robopreneur",
          paragraphs: [
            "2015年創業のマレーシア企業Robopreneurは、業務用・家庭用のAI搭載サービスロボットおよびPhysical AIソリューションを開発しています。ロボティクス、AIソフトウェア、積層造形を軸に、医療、ホスピタリティ、教育、警備、清掃、観光、スマートシティなど幅広い分野に取り組んでいます。",
          ],
          judgeComments: [
            {
              label: "審査員コメント",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "労働力不足・高齢者見守り・製造業という日本の最重要課題に最も具体的にアプローチしている点が評価できます。今後世界的にも共通する課題であり、先行して解決策を持つ意義は大きいと思います。",
            },
            {
              label: "審査員コメント",
              name: "Akiyuki Minami",
              affiliation: "Crest Skill Partners",
              text: "サービスロボットとPhysical AIを活用し、日本とアジアに共通する構造的な労働力不足へ実行可能な解決策を提示しています。病院、警備、清掃、観光など、日本で需要の高い分野との親和性も高いと評価できます。",
            },
            {
              label: "審査員コメント",
              name: "Takeshi Kanamori",
              affiliation: "COO, RoboFounders",
              text: "日本が抱える複数の社会課題に直接応える技術であり、日本企業・団体とのパートナーシップを積極的に進める明確な意思も評価できます。",
            },
          ],
        },
        {
          heading: "シルバー賞・グリーン賞 — Qarbotech",
          paragraphs: [
            "Qarbotechは、ナノテクノロジーを活用して光合成効率、植物の生産性、収穫量の向上を目指すアグリテック企業です。追加の労働力への依存を抑えながら、食料安全保障と持続可能な農業を支えるソリューションを開発しています。",
          ],
          judgeComments: [
            {
              label: "審査員コメント",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "特許取得済みの技術で、CO₂削減・食料増産・化学肥料削減という三つの社会価値を一製品で出せるのがシンプルでわかりやすい。日本の食料自給率向上・農業の脱炭素化というニーズとも素直に重なる点が評価できます。",
            },
            {
              label: "審査員コメント",
              name: "Yuji Hara",
              affiliation: "Director & Partner, Apollo Capital",
              text: "食料安全保障、気候変動、小規模農家の所得という共通課題に、実証済みで拡張性のある解決策を提示しています。日本企業との連携による社会実装にも大きな可能性があります。",
            },
            {
              label: "審査員コメント",
              name: "Junichi Eto",
              affiliation: "Managing Director, JRE VENTURES",
              text: "実際の農地で検証され、農家にとって明確な経済的メリットが示されているため、日本の農業分野にも高い適用可能性があります。",
            },
            {
              label: "審査員コメント",
              name: "Akiyuki Minami",
              affiliation: "Crest Skill Partners",
              text: "追加の労働力に頼らず収穫量を増やすアプローチは、農業従事者が減少する日本の課題に適しています。",
            },
            {
              label: "審査員コメント",
              name: "Takeshi Kanamori",
              affiliation: "COO, RoboFounders",
              text: "農業の人手不足や食料自給率向上という日本の課題との関連性が高く、成熟度と実現可能性のあるアプローチです。",
            },
          ],
        },
        {
          heading: "AI賞 — Pixelence",
          paragraphs: [
            "Pixelenceは、造影剤の注入を必要としない脳MRI画像のための医療AIを開発しています。35万人を超える患者データで学習した技術により、画質向上、早期発見の支援、再撮影の削減、画像診断コストの低減を目指しています。",
          ],
          judgeComments: [
            {
              label: "審査員コメント",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "造影剤不使用の脳MRI AI診断というニッチ深堀りが明確です。薬機法認証さえ通れば強固な参入障壁になり、高齢化に伴う脳疾患増加と直結するため、商業性と社会性が両立している部分がとても評価できます。",
            },
            {
              label: "審査員コメント",
              name: "Akiyuki Minami",
              affiliation: "Crest Skill Partners",
              text: "医療費、患者負担、画像診断現場の運用課題を同時に軽減できる可能性があり、画像診断需要が高まる高齢社会の日本に大きな価値をもたらします。",
            },
            {
              label: "審査員コメント",
              name: "Daisuke Mitani",
              affiliation: "General Manager, SBI",
              text: "科学的根拠に基づく画期的な技術であり、アジアをはじめ医療サービスが十分に届いていない地域へMRI検査を広げる可能性があります。",
            },
            {
              label: "審査員コメント",
              name: "Takeshi Kanamori",
              affiliation: "COO, RoboFounders",
              text: "日本で拡大する医療画像診断のニーズと相性が良く、長期的な成長性と開発可能性を備えています。",
            },
          ],
        },
        {
          heading: "次世代賞 — Midwest Composites",
          paragraphs: [
            "Midwest Compositesは、茶葉などの農業廃棄物を産業向けの持続可能な高機能バイオコンポジットへ転換する、マレーシアの先端素材スタートアップです。モビリティ、製造、自動車、EV、航空宇宙など、幅広い分野での活用が期待されています。",
          ],
          judgeComments: [
            {
              label: "審査員コメント",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "ケナフ・パームオイル廃棄物を使ったバイオコンポジット材料をUAV・バス・鉄道など複数実案件に適用済みで技術力は本物。Startup World Cup 2024地域優勝など外部評価も確かです。もう一歩のところでいくと、日本の製造業はサプライヤー認証のハードルが高く、参入戦略の具体性が見えるとなお良いと感じます。",
            },
            {
              label: "キッズ審査員コメント",
              name: "Kids Judge",
              affiliation: "JUNGLE FORGE AWARD",
              text: "捨てられてしまう茶葉が新しい素材に生まれ変わる点が、とても印象的でした。",
            },
            {
              label: "審査員コメント",
              name: "Yuji Hara",
              affiliation: "Director & Partner, Apollo Capital",
              text: "脱炭素と高性能素材を両立するバイオコンポジット技術で、自動車、EV、航空宇宙などの大規模市場を対象としています。日本のモビリティ・製造企業との連携にも大きな可能性があります。",
            },
            {
              label: "審査員コメント",
              name: "Daisuke Mitani",
              affiliation: "SBI",
              text: "まだ初期段階ではありますが、量産化への道筋を積極的に模索する姿勢と意欲は高く評価できます。",
            },
          ],
        },
        {
          heading: "オープンイノベーション賞 — Global Cerah",
          paragraphs: [
            "Global Cerahは、IoTを活用した循環型システムにより、農業廃棄物を代替動物飼料へ転換するマレーシアのサステナビリティ企業です。廃棄物管理、自動化、光学センサー技術を組み合わせ、高価値のタンパク質飼料を生み出しながら、持続可能な農業を支援しています。",
          ],
          judgeComments: [
            {
              label: "審査員コメント",
              name: "Ayano Masui",
              affiliation: "FIRST CVC",
              text: "プロセスが自動化・IoT統合済みで、廃棄物処理コストを50%削減できるという具体的な数字が出ている点が強みです。ライセンス供与モデルも持っており、日本のパートナー企業経由での展開もしやすい構造になっている点が面白いと思います。",
            },
            {
              label: "審査員コメント",
              name: "Daisuke Mitani",
              affiliation: "SBI",
              text: "今後は困難も予想されますが、それを乗り越える力を備えたチームです。実証された技術を現実の課題へ適用する姿勢から、大きな成果に近づいていると感じます。",
            },
            {
              label: "審査員コメント",
              name: "Junichi Eto",
              affiliation: "Managing Director, JRE VENTURES",
              text: "有機廃棄物を価値あるタンパク質や肥料へ変換する循環型の仕組みです。実運用での効果と拡張性が示されており、日本の持続可能で強靭な食料システムにも貢献する可能性があります。",
            },
          ],
        },
      ],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "x-hub-tokyo-singapore": {
    id: "x-hub-tokyo-singapore",
    date: "2026.09",
    category: { en: "Press Release", ja: "プレスリリース" },
    images: {
      hero: "/images/news/x-hub-singapore/hero.jpg",
      globalTeam: "/images/news/x-hub-singapore/global-team.webp",
      teamEvent: "/images/news/x-hub-singapore/team-event.webp",
      tokyoBootcamp:
        "/images/news/x-hub-singapore/tokyo-bootcamp-presentation.png",
    },
    supportingImages: ["globalTeam", "teamEvent", "tokyoBootcamp"],
    video: null,
    en: {
      title: "RoboFounders Selected for X-HUB TOKYO Global Startup Accelerator Outbound Program — Singapore Course",
      subtitles: [
        "Expanding Physical AI for manufacturing from Japan to ASEAN and the United States",
      ],
      lead: "RoboFounders has been selected for the Singapore Course of the X-HUB TOKYO GLOBAL STARTUP ACCELERATOR OUTBOUND PROGRAM, organized by the Tokyo Metropolitan Government and operated by JETRO.",
      sections: [
        {
          heading: "Expanding Physical AI from Singapore across ASEAN",
          paragraphs: [
            "Through the program, RoboFounders will pursue business development, customer discovery, and strategic partnerships in Singapore and across Southeast Asia. The Singapore Course is operated in partnership with ATUM Ventures, with an in-person program scheduled for October 26–30, 2026.",
            "RoboFounders will also participate in SWITCH — Singapore Week of Innovation and Technology — from October 27–29, 2026, connecting with companies, technology providers, startups, and research institutions across the Singapore innovation ecosystem.",
          ],
        },
        {
          heading: "Bringing Physical AI into real manufacturing environments",
          paragraphs: [
            "RoboFounders aims to move dangerous, physically demanding, and repetitive work from people to robots through AI and robotics, improving safety, productivity, and resilience in manufacturing.",
            "Rather than offering a single robot product, RoboFounders is building a Physical AI platform that connects robotics, AI, manufacturing technologies, data, and real-world deployment and operations.",
          ],
          bullets: [
            "Robotic hands",
            "Planetary roller screws",
            "AI Vision",
            "Manufacturing systems",
            "Data and deployment technologies",
          ],
        },
        {
          heading: "Powering the next generation of humanoids",
          paragraphs: [
            "Planetary roller screws distribute loads across multiple threaded rollers, providing the high load capacity, stiffness, and long service life required by high-cycle, next-generation robotic actuators.",
            "RoboFounders is advancing this technology as one of the foundations supporting high-performance motion in humanoid robots and other advanced robotics systems.",
          ],
        },
        {
          heading: "Singapore as a strategic base for ASEAN expansion",
          paragraphs: [
            "For RoboFounders, Singapore is a strategic gateway connecting Japan, ASEAN, and the United States. Japan contributes precision manufacturing and robotics expertise, ASEAN contributes engineering talent and growing manufacturing capabilities, and the United States contributes advanced technology and global market connections.",
            "Through the X-HUB TOKYO Singapore program, RoboFounders will expand its regional network, listen directly to market needs, and develop concrete opportunities for Physical AI in manufacturing.",
          ],
          bullets: [
            "Manufacturing PoCs and deployments",
            "Strategic partnerships with operating companies",
            "Robotics and Physical AI collaboration",
            "Technology and co-R&D partnerships",
            "Commercial and distribution partnerships",
          ],
        },
        {
          heading: "Building a global Physical AI team",
          paragraphs: [
            "RoboFounders operates as a global team across six locations. From regular online meetings to remote birthday celebrations and virtual gatherings, we place strong importance on communication and connection across borders.",
            "By connecting people across Japan, ASEAN, the United States, and other locations, RoboFounders is building a team capable of operating globally while staying closely connected.",
            "From Japan to ASEAN. From ASEAN to the world. RoboFounders is building the technology and partnerships needed to bring Physical AI into real manufacturing environments.",
          ],
        },
      ],
      supportingImageAlts: [
        "RoboFounders team members connecting online across six locations",
        "RoboFounders team members at an event",
        "RoboFounders team presenting during the Tokyo bootcamp",
      ],
      supportingImageCaptions: [
        "Connecting the RoboFounders global team across six locations",
        "RoboFounders team members at an event",
        "RoboFounders team presentation during the Tokyo bootcamp",
      ],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "RoboFounders、JETRO「X-HUB TOKYO GLOBAL STARTUP ACCELERATOR OUTBOUND PROGRAM」シンガポールコースに採択",
      subtitles: ["日本発のPhysical AIをASEANへ。シンガポールを起点にグローバル展開を加速"],
      lead: "RoboFoundersは、東京都が主催し、JETRO（日本貿易振興機構）が運営する海外展開支援プログラム「X-HUB TOKYO GLOBAL STARTUP ACCELERATOR OUTBOUND PROGRAM シンガポールコース」に採択されました。",
      sections: [
        {
          heading: "シンガポールを起点にASEANへ",
          paragraphs: [
            "本プログラムを通じて、RoboFoundersはシンガポールおよびASEAN市場における事業開発、顧客開拓、パートナーシップ構築を進め、Physical AI事業のグローバル展開を加速します。シンガポールコースはATUM Venturesとの連携で運営され、2026年10月26日から30日まで現地プログラムが予定されています。",
            "また、2026年10月27日から29日までシンガポールで開催されるSWITCH（Singapore Week of Innovation and Technology）にも参加し、現地企業、テクノロジー企業、スタートアップ、研究機関などとのネットワーク構築を進めます。",
          ],
        },
        {
          heading: "製造業の現場にPhysical AIを届ける",
          paragraphs: [
            "RoboFoundersは、AIとロボティクスによって、危険・過酷・反復的な作業を人からロボットへ移し、製造現場の安全性、生産性、持続力を高めることを目指しています。",
            "単一のロボット製品を提供するだけではなく、ロボティクス、AI、製造技術、データ、現場への導入・運用をつなぐPhysical AIプラットフォームの構築を進めています。",
          ],
          bullets: [
            "ロボットハンド",
            "Planetary Roller Screws（遊星ローラーねじ）",
            "AI Vision",
            "製造システム",
            "データ・現場導入技術",
          ],
        },
        {
          heading: "次世代ヒューマノイドの動きを支える",
          paragraphs: [
            "遊星ローラーねじは、複数のねじローラーに荷重を分散することで、高荷重・高剛性・長寿命が求められる次世代ロボットアクチュエータに適した高性能な機構部品です。",
            "RoboFoundersは、ヒューマノイドロボットをはじめとする次世代ロボティクスの高性能な動きを支える基盤技術の一つとして、遊星ローラーねじの展開を進めています。",
          ],
        },
        {
          heading: "シンガポールをASEAN展開の戦略拠点に",
          paragraphs: [
            "RoboFoundersにとって、シンガポールは日本、ASEAN、米国をつなぐ戦略拠点です。日本の精密加工・製造技術、ASEANのエンジニアリング人材と製造力、米国の先端技術とグローバル市場を結びつけます。",
            "X-HUB TOKYOシンガポールコースを通じて地域のネットワークを広げ、市場のニーズを直接把握しながら、製造業におけるPhysical AIの具体的な事業機会を創出します。",
          ],
          bullets: [
            "製造現場におけるPoC・実証実験",
            "事業会社との戦略的パートナーシップ",
            "Physical AI・ロボティクスの共同開発",
            "技術・Co-R&Dパートナーシップ",
            "販売・ディストリビューションパートナーシップ",
          ],
        },
        {
          heading: "世界6拠点をつなぐグローバルチーム",
          paragraphs: [
            "RoboFoundersは、6つの拠点に展開するグローバルチームとして、定期的なオンライン会議やリモートでのバースデーパーティー、バーチャルでの交流を通じ、国や地域を越えたコミュニケーションとつながりを大切にしています。",
            "日本、ASEAN、米国、その他の拠点にいるメンバーをつなぎ、密接な連携を保ちながらグローバルに活動できるチームを構築しています。",
            "From Japan to ASEAN. From ASEAN to the World. RoboFoundersは、Physical AIを実際の製造現場へ届けるための技術とパートナーシップを構築していきます。",
          ],
        },
      ],
      supportingImageAlts: [
        "世界6拠点をオンラインでつなぐRoboFoundersチーム",
        "イベントに参加するRoboFoundersチーム",
        "東京ブートキャンプでプレゼンテーションを行うRoboFoundersチーム",
      ],
      supportingImageCaptions: [
        "6拠点をつなぐ、RoboFoundersのグローバルチーム",
        "イベントに参加するRoboFoundersチーム",
        "東京ブートキャンプ参加時のRoboFoundersチームによるプレゼンテーションの様子",
      ],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "ai-malaysia-takeover-2026": {
    id: "ai-malaysia-takeover-2026",
    date: "2026.08.11",
    category: { en: "Press Release", ja: "プレスリリース" },
    images: {
      hero: "/images/news/ai-malaysia-takeover-2026/hero.png",
      demo: "/images/news/ai-malaysia-takeover-2026/physical-ai-demo.png",
      audience: "/images/news/ai-malaysia-takeover-2026/audience.png",
      manufacturing: "/images/news/ai-malaysia-takeover-2026/manufacturing-case.png",
      clientSite: "/images/news/ai-malaysia-takeover-2026/client-site.png",
      community: "/images/news/ai-malaysia-takeover-2026/community.jpg",
      onilema: "/images/news/ai-malaysia-takeover-2026/onilema.png",
    },
    supportingImages: ["demo", "audience", "manufacturing", "clientSite", "community", "onilema"],
    video: null,
    en: {
      title: "RoboFounders Founder Mariel Asami Fukase Speaks at AI Malaysia Takeover 2026",
      subtitles: [
        "“SMEs Don’t Need AI Magic. They Need AI That Works.”",
        "From AI implementation to Physical AI: connecting Japan, Malaysia, ASEAN, and Silicon Valley",
      ],
      lead: "RoboFounders Founder Mariel Asami Fukase participated as a panelist at AI Malaysia Takeover 2026 in Kuala Lumpur on August 11, sharing practical examples of AI implementation in manufacturing and RoboFounders’ vision for Physical AI.",
      supportingImageAlts: [
        "RoboFounders presenting a Physical AI inspection solution",
        "AI Malaysia Takeover 2026 panel session",
        "RoboFounders presenting a manufacturing implementation case",
        "RoboFounders presenting a client manufacturing site",
        "RoboFounders community gathering in Malaysia",
        "Onilema characters connecting Japan and Malaysia",
      ],
      sections: [
        {
          heading: "AI Malaysia Takeover 2026",
          paragraphs: [
            "The conference was held at The Campus Ampang in Kuala Lumpur on August 11–12, 2026. Supported by Malaysia’s Ministry of Digital, it featured AI keynotes, policy discussions, live demonstrations, workshops, exhibitions, and networking, with more than 3,500 registered participants.",
            "Mariel Asami Fukase joined speakers from Microsoft and The AI Collective Kuala Lumpur for the panel “SMEs Don’t Need AI Magic. They Need AI That Works.” The discussion focused on moving AI beyond emerging technology and using it to solve practical business and manufacturing challenges.",
          ],
        },
        {
          heading: "AI implementation in real manufacturing environments",
          paragraphs: [
            "RoboFounders presented AI solutions being implemented for a manufacturing client in Malaysia, including applications for welding processes and automated inspection.",
            "By combining AI Vision, robotics, and automation, RoboFounders aims to improve the consistency and efficiency of quality inspection and process monitoring while reducing manual work in dangerous, physically demanding, and repetitive tasks.",
            "These initiatives are an early implementation of RoboFounders’ AI Workforce vision, in which AI and robotics work alongside people and increasingly handle work that is difficult, dangerous, or highly repetitive.",
          ],
        },
        {
          heading: "From using AI to AI that works in the real world",
          paragraphs: [
            "RoboFounders’ approach begins by understanding the operational challenges inside real manufacturing environments, then deploying AI, robotics, hardware, and automation and continuously improving the solution with field data.",
            "Technology → Implementation → Data → Improvement. This cycle is central to building practical Physical AI for industry.",
            "Successful implementation also requires combining young technical teams with strong AI and software capabilities with people who have deep knowledge of manufacturing and on-site operations.",
          ],
        },
        {
          heading: "Building the next infrastructure for manufacturing with Physical AI",
          paragraphs: [
            "RoboFounders combines AI Vision, robotics, robotic hands, robot components, and automation to deploy Physical AI in manufacturing. Its focus includes dangerous, demanding, and repetitive work and manufacturing sites affected by chronic labor shortages.",
            "If software AI works in digital environments, Physical AI perceives, decides, and acts in the real world. RoboFounders aims to connect AI, robotics, hardware, and manufacturing technology on a unified platform.",
          ],
        },
        {
          heading: "Onilema: connecting Japan and Malaysia",
          paragraphs: [
            "The session also introduced Onilema, a character representing RoboFounders’ commitment to creating innovation between Japan and Malaysia. The concept combines onigiri, a source of energy in Japan, with nasi lemak, a source of energy in Malaysia.",
            "It symbolizes the combination of Japan’s manufacturing knowledge with Malaysia’s AI and technology talent and growing startup ecosystem. The presentation closed with the message: “Let’s combine the power of Japanese onigiri and Malaysian nasi lemak and create innovation together.”",
          ],
        },
        {
          heading: "Japan × Malaysia × Silicon Valley",
          paragraphs: [
            "RoboFounders is building a Physical AI platform that connects Japan, Malaysia and the wider ASEAN region, and the United States. Japan contributes manufacturing and robotics expertise; Malaysia and ASEAN contribute AI and engineering talent; and Silicon Valley contributes advanced technology and global networks.",
            "RoboFounders will continue expanding these connections and accelerating the implementation of AI, robotics, and automation in manufacturing. AI should not end as technology—it should become a force that works in the real world.",
          ],
        },
        {
          heading: "Event information",
          paragraphs: [
            "AI Malaysia Takeover 2026 (AIMTO_26) — The Campus Ampang, Kuala Lumpur, Malaysia — August 11–12, 2026.",
          ],
        },
      ],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "RoboFounders CEO、AI Malaysia Takeover 2026に登壇",
      subtitles: [
        "「SMEs Don’t Need AI Magic. They Need AI That Works.」をテーマに、AIの実装とPhysical AIの可能性を発信",
      ],
      lead: "RoboFounders Founder CEOの深瀬マリエル麻美が、2026年8月11日にマレーシア・クアラルンプールで開催されたAI Malaysia Takeover 2026に登壇し、製造業におけるAI実装事例とPhysical AIの可能性を紹介しました。",
      supportingImageAlts: [
        "RoboFoundersのPhysical AI検査ソリューションの紹介",
        "AI Malaysia Takeover 2026のパネルセッション",
        "製造現場への導入事例を紹介するRoboFounders",
        "クライアントの製造現場を紹介するRoboFounders",
        "マレーシアでのRoboFoundersコミュニティ交流",
        "日本とマレーシアをつなぐオニレマ",
      ],
      sections: [
        {
          heading: "AI Malaysia Takeover 2026",
          paragraphs: [
            "AI Malaysia Takeover 2026は、2026年8月11日から12日にかけてThe Campus Ampangで開催されました。マレーシアデジタル省が支援するAIカンファレンスとして、キーノート、政策対話、ライブデモ、ワークショップ、展示、ネットワーキングなどが行われ、3,500人以上が参加登録しました。",
            "深瀬マリエル麻美は、MicrosoftおよびThe AI Collective Kuala Lumpurの登壇者とともに「SMEs Don’t Need AI Magic. They Need AI That Works.」をテーマとしたパネルに参加しました。AIを先端技術として紹介するだけでなく、実際の企業・製造現場に導入し、具体的な業務課題の解決につなげることについて議論しました。",
          ],
        },
        {
          heading: "実際の製造現場で進むAI実装",
          paragraphs: [
            "RoboFoundersからは、マレーシアのクライアントの製造現場に提供しているAIソリューションとして、溶接工程やAIを活用した自動検品の事例を紹介しました。",
            "AI Vision、ロボティクス、オートメーションを組み合わせることで、品質検査や工程監視の一貫性と効率を高め、危険・過酷・反復的な作業に必要な人手を減らすことを目指しています。",
            "これらは、AIとロボティクスが人とともに働き、困難・危険・反復的な作業を担う「AI Workforce」の実装例です。",
          ],
        },
        {
          heading: "「AIを導入する」から「AIが現場で働く」へ",
          paragraphs: [
            "RoboFoundersは実際の製造現場に入り、企業が抱える課題を理解し、AI、ロボティクス、ハードウェア、オートメーションを業務プロセスへ導入します。そして、現場から得られるデータを活用しながら継続的に改善します。",
            "Technology → Implementation → Data → Improvement。この循環が、産業向けPhysical AIを実装する事業基盤となります。",
            "AIの導入には、AI・ソフトウェアに強い若い技術チームと、製造業や現場を深く理解する人材を組み合わせることも重要です。",
          ],
        },
        {
          heading: "Physical AIで製造業の次のインフラをつくる",
          paragraphs: [
            "RoboFoundersは、AI Vision、ロボティクス、ロボットハンド、ロボットコンポーネント、オートメーションを組み合わせ、製造現場におけるPhysical AIの社会実装を進めています。特に危険・過酷・反復的な作業や、慢性的な人手不足が発生している現場を対象としています。",
            "ソフトウェアAIがデジタル空間で働くAIだとすれば、Physical AIは現実の世界を認識し、判断し、実際に動くAIです。AI、ロボティクス、ハードウェア、製造技術を一つのプラットフォーム上でつなぎます。",
          ],
        },
        {
          heading: "日本とマレーシアをつなぐ「オニレマ」",
          paragraphs: [
            "セッションでは、日本とマレーシアの間でイノベーションを生み出す想いを象徴するキャラクター「オニレマ」も紹介しました。日本の元気の源である「おにぎり」と、マレーシアの元気の源である「ナシレマ」を掛け合わせたキャラクターです。",
            "日本の製造技術とものづくりの知見、マレーシアのAI・テクノロジー人材と成長するスタートアップエコシステムを組み合わせるというメッセージを込めています。「日本のおにぎりの力と、マレーシアのナシレマの力を合わせて、一緒にイノベーションを起こしましょう」と会場へ呼びかけました。",
          ],
        },
        {
          heading: "Japan × Malaysia × Silicon Valley",
          paragraphs: [
            "RoboFoundersは、日本、マレーシアをはじめとするASEAN、そして米国をつなぐPhysical AIプラットフォームの構築を進めています。日本の製造・ロボティクス、マレーシアとASEANのAI・エンジニアリング人材、Silicon Valleyの先端技術とグローバルネットワークを結びつけます。",
            "今後もネットワークを拡大し、製造業におけるAI・ロボティクス・オートメーションの実装を加速します。AIを技術で終わらせず、実際の現場で働く力へ変えていきます。",
          ],
        },
        {
          heading: "イベント情報",
          paragraphs: [
            "AI Malaysia Takeover 2026（AIMTO_26）— マレーシア・クアラルンプール The Campus Ampang — 2026年8月11日・12日。",
          ],
        },
      ],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "startup-world-cup-tokyo-2026": {
    id: "startup-world-cup-tokyo-2026",
    date: "2026.07.17",
    category: { en: "Press Release", ja: "プレスリリース" },
    images: {
      hero: "/images/news/startup-world-cup-tokyo/team-booth-client.webp",
      rofi: "/images/news/startup-world-cup-tokyo/rofi-event.jpg",
      dialogue: "/images/news/startup-world-cup-tokyo/industry-dialogue.jpg",
    },
    heroDisplay: "tall",
    supportingImages: ["rofi", "dialogue"],
    video: null,
    en: {
      title: "RoboFounders Exhibits at Startup World Cup Tokyo",
      subtitles: [
        "Sharing “Protect People. Automate Danger.” through a Physical AI platform for manufacturing",
        "Robot COO ROFI welcomed visitors in a traditional kimono",
      ],
      lead: "San Francisco-based robotics startup studio RoboFounders Inc. exhibited at Startup World Cup Tokyo on July 17, 2026, presenting its vision for Physical AI and AI robotics in manufacturing.",
      supportingImageAlts: [
        "Robot COO ROFI at Startup World Cup Tokyo",
        "RoboFounders Founder and CEO Mariel Asami Fukase with Professor Yoshiyuki Sankai",
      ],
      sections: [
        {
          heading: "A future where people and intelligent robots work as one team",
          paragraphs: [
            "RoboFounders is not pursuing a future in which robots simply replace people. Its vision is a manufacturing environment where people and AI-powered robots work together as one team.",
            "At the event, robot COO ROFI welcomed visitors in a traditional Japanese kimono, creating an exhibition that connected Japanese culture with next-generation robotics. Entrepreneurs, manufacturing professionals, researchers, and corporate innovation teams visited the booth and discussed the growing potential of Physical AI.",
          ],
        },
        {
          heading: "Physical AI moves to the center of the next technology era",
          paragraphs: [
            "As generative AI advances, attention is increasingly turning toward Physical AI: intelligence that perceives and acts in the real world through robots.",
            "RoboFounders expects the next generation of AI innovation to extend beyond software into factories, warehouses, hospitals, retail, and logistics, where intelligent robots can work safely alongside people.",
            "Under the vision “THE PHYSICAL AI PLATFORM FOR MANUFACTURING,” RoboFounders connects robotics, AI, core components, software, and manufacturing expertise to move Physical AI into real operations.",
          ],
        },
        {
          heading: "Protect people. Automate danger.",
          paragraphs: [
            "RoboFounders is developing a platform that spans core components, robots, AI, and real manufacturing environments. The goal is to automate dangerous, demanding, and repetitive tasks such as welding, inspection, and material handling so that people can work more safely.",
            "Over the long term, RoboFounders envisions robots from different manufacturers becoming intelligent through AI and serving as AI workers across manufacturing and enterprise environments worldwide.",
          ],
        },
        {
          heading: "Discussing the future of Physical AI with an industry pioneer",
          paragraphs: [
            "Professor Yoshiyuki Sankai of the University of Tsukuba, a global pioneer in robotic suit technology, visited the RoboFounders booth. The discussion covered the future of Physical AI, human-robot collaboration, labor shortages, and the role of robotics in improving manufacturing productivity.",
          ],
        },
        {
          heading: "Celebrating Japan’s startup ecosystem",
          paragraphs: [
            "RoboFounders congratulates KAUCHE on winning the Startup World Cup Tokyo Regional. The event demonstrated the strength of Japan’s startup ecosystem and the importance of connecting Japanese innovation with global markets.",
            "RoboFounders will continue strengthening collaboration with manufacturers, universities, robotics companies, startups, and global partners to accelerate real-world AI robotics deployment in Asia and beyond.",
          ],
        },
        {
          heading: "Event information",
          paragraphs: [
            "Startup World Cup Tokyo — Tokyo, Japan — July 17, 2026.",
          ],
        },
      ],
      quote: {
        text: "We are not aiming to become simply another robot manufacturer. We are building a platform that connects AI, robots, core components, software, and manufacturing environments so that Physical AI can be implemented in the real world.",
        speaker: "Mariel Asami Fukase",
        role: "Founder & CEO, RoboFounders",
      },
      backLink: "Back to News & Events",
    },
    ja: {
      title: "米国発のRoboFounders、「Startup World Cup 東京」に出展",
      subtitles: [
        "製造業向けPhysical AIプラットフォームで「Protect People. Automate Danger.」を発信",
        "着物姿のロボットCOO「ROFI」が来場者をお出迎え",
      ],
      lead: "サンフランシスコを拠点とするロボティクス・スタートアップスタジオRoboFounders Inc.は、2026年7月17日に開催された「Startup World Cup 東京」に出展し、製造業向けAIロボティクスが切り拓くPhysical AIの未来像を紹介しました。",
      supportingImageAlts: [
        "Startup World Cup 東京の着物姿のロボットCOO ROFI",
        "RoboFounders Founder CEO 深瀬マリエル麻美と筑波大学 山海嘉之教授",
      ],
      sections: [
        {
          heading: "人と知能ロボットが一つのチームとして協働する未来",
          paragraphs: [
            "RoboFoundersが描くのは、ロボットが人間の仕事を奪う未来ではありません。人とAI搭載ロボットが一つのチームとして協働する製造環境です。",
            "会場では、ロボットCOO「ROFI」が日本の伝統的な着物姿で来場者を迎え、日本文化と次世代ロボティクスを融合した展示を披露しました。起業家、製造業関係者、研究者、企業の新規事業担当者などがブースを訪れ、Physical AIの可能性について意見を交わしました。",
          ],
        },
        {
          heading: "Physical AIが新たな時代の中心へ",
          paragraphs: [
            "生成AIの進化により、世界の注目はロボットを通じて現実世界を認識し、行動するPhysical AIへと移りつつあります。",
            "次世代のAIイノベーションはソフトウェアの枠を超え、工場、物流倉庫、病院、小売、物流などの現場で、人と安全に協働する知能ロボットへ広がっていくとRoboFoundersは考えています。",
            "「THE PHYSICAL AI PLATFORM FOR MANUFACTURING」を掲げ、ロボティクス、AI、コアコンポーネント、ソフトウェア、製造現場の知見をつなぎ、Physical AIを実際の現場へ届けます。",
          ],
        },
        {
          heading: "Protect People. Automate Danger.",
          paragraphs: [
            "RoboFoundersは、コアコンポーネントからロボット、AI、実際の製造現場までをつなぐプラットフォームを構築しています。溶接、検査、搬送などの危険・過酷・反復的な作業をロボットが担い、人がより安全に働ける環境の実現を目指します。",
            "長期的には、メーカーの垣根を越えたさまざまなロボットがAIによって知能化され、世界中の製造業や企業で活躍するAIワーカーとなる未来を目指しています。",
          ],
        },
        {
          heading: "業界リーダーとPhysical AIの未来を議論",
          paragraphs: [
            "ロボットスーツ技術の世界的パイオニアである筑波大学の山海嘉之教授にもブースへお立ち寄りいただきました。Physical AIの将来、人とロボットの協働、製造業が直面する人手不足や生産性向上の課題に対し、ロボティクスが果たす役割について意見交換を行いました。",
          ],
        },
        {
          heading: "日本のスタートアップエコシステムを祝福",
          paragraphs: [
            "RoboFoundersは、「Startup World Cup 東京予選」でグランプリを受賞したKAUCHEの皆様に心よりお祝い申し上げます。本イベントは、日本のスタートアップエコシステムの力強さと、日本発イノベーションを世界市場へつなぐ重要性を示す機会となりました。",
            "今後も製造業、大学、ロボティクス企業、スタートアップ、グローバルパートナーとの連携を強化し、アジアをはじめ世界各地でAIロボティクスの社会実装を加速します。",
          ],
        },
        {
          heading: "イベント情報",
          paragraphs: [
            "Startup World Cup 東京 — 東京 — 2026年7月17日。",
          ],
        },
      ],
      quote: {
        text: "私たちが目指しているのは、単なるロボットメーカーではありません。AI、ロボット、コアコンポーネント、ソフトウェア、そして製造現場をつなぎ、Physical AIを実際の現場に実装していくためのプラットフォームを構築することです。",
        speaker: "深瀬マリエル麻美",
        role: "RoboFounders Founder & CEO",
      },
      backLink: "ニュース一覧へ戻る",
    },
  },
  "japan-corporation-established": {
    id: "japan-corporation-established",
    date: "2026.08.19",
    category: { en: "Press Release", ja: "プレスリリース" },
    images: {
      hero: "/images/news/japan-corporation/client-photo.jpg",
    },
    supportingImages: [],
    video: null,
    en: {
      title: "RoboFounders Establishes Japanese Corporation",
      subtitles: [
        "Bringing Japanese manufacturing technology and Physical AI to the world from San Francisco",
      ],
      lead: "RoboFounders established its Japanese corporation, RoboFounders Co., Ltd., on August 19, 2026, strengthening its foundation for collaboration with Japan’s manufacturing industry and global business expansion.",
      supportingImageAlts: ["RoboFounders team and robot COO ROFI"],
      sections: [
        {
          heading: "Connecting San Francisco, Japan, and ASEAN",
          paragraphs: [
            "Starting from San Francisco, RoboFounders combines AI and robotics with Japanese manufacturing technology to build Physical AI for the next generation of industry. Establishing the Japanese corporation is an important step toward deeper collaboration with manufacturers and technology partners in Japan and faster global expansion.",
            "Manufacturing sites include dangerous, demanding, and repetitive work as well as tasks that require deep experience and technical skill. RoboFounders aims to use AI and robotics to create environments where people and machines each contribute their strengths.",
          ],
        },
        {
          heading: "A technology foundation for Physical AI",
          paragraphs: [
            "RoboFounders combines AI Vision for perception and inspection with hardware such as robotic hands and precision mechanical components, plus manufacturing data and systems. The objective is a foundation where AI understands, robots act, and real manufacturing operations gain measurable value.",
            "Current product development includes lightweight, flexible, energy-efficient robotic hands and roller screws that support precise motion in robots and industrial machinery.",
            "These technologies are not intended to remain standalone products. RoboFounders connects AI, robotics, data, and manufacturing systems to build solutions that can be deployed in real operations and continue creating value over time.",
          ],
        },
        {
          heading: "Strengthening collaboration in Japan and ASEAN",
          paragraphs: [
            "The Japanese corporation will expand joint development and proof-of-concept projects with Japanese manufacturers and technology companies while strengthening connections with Malaysia and the wider ASEAN region.",
            "San Francisco × Japan × ASEAN: RoboFounders connects the San Francisco technology ecosystem, Japan’s manufacturing expertise and operational knowledge, and ASEAN’s growing manufacturing markets to advance cross-border technology development and business deployment.",
          ],
        },
        {
          heading: "Taking Japanese manufacturing knowledge to the world",
          paragraphs: [
            "The Japanese corporation will serve as a point of connection with manufacturers, technology partners, startups, and research institutions in Japan, and as a base for bringing technologies and knowledge developed in Japan to global markets.",
            "RoboFounders will use this new stage to connect Japanese manufacturing with Physical AI and create new value for manufacturing worldwide. From San Francisco to Japan, and from Japan to ASEAN, the future of manufacturing starts now.",
          ],
        },
      ],
      backLink: "Back to News & Events",
    },
    ja: {
      title: "RoboFounders、日本法人 株式会社RoboFoundersを設立",
      subtitles: ["San Franciscoを起点に、日本の製造技術とPhysical AIを世界へ"],
      lead: "RoboFoundersは、2026年8月19日付で日本法人 株式会社RoboFoundersを設立いたしました。日本の製造業との連携とグローバルな事業展開をさらに強化します。",
      supportingImageAlts: ["RoboFoundersチームとロボットCOO ROFI"],
      sections: [
        {
          heading: "San Francisco、日本、ASEANをつなぐ",
          paragraphs: [
            "RoboFoundersは、米国・サンフランシスコを起点に、AI・ロボティクスと日本の製造技術を組み合わせ、次世代の製造業を支えるPhysical AIの実現に取り組んでいます。日本法人設立は、国内の製造企業・技術パートナーとの連携を深め、グローバルな事業展開を加速するための重要な一歩です。",
            "製造現場には、危険・過酷・反復的な作業や、熟練した技術・経験を必要とする業務があります。RoboFoundersはAIとロボティクスを活用し、人と機械がそれぞれの強みを発揮できる新しい製造環境を目指します。",
          ],
        },
        {
          heading: "Physical AIを支える技術基盤",
          paragraphs: [
            "AI Visionによる認識・検査技術、ロボットハンドや精密機械部品などのハードウェア、製造現場のデータとシステムを組み合わせ、「AIが理解し、ロボットが動き、現場で価値を生み出す」ための技術基盤を構築します。",
            "現在、軽量・柔軟・省電力を特徴とするロボットハンドや、ロボット・産業機械の高精度な動きを支えるRoller Screwなど、日本の製造技術を活かしたプロダクト開発にも取り組んでいます。",
            "これらを単体の製品として提供するだけではなく、AI・ロボティクス・データ・製造システムをつなぎ、実際の現場に導入され、継続的に価値を生み出すソリューションを構築します。",
          ],
        },
        {
          heading: "日本とASEANでの連携を強化",
          paragraphs: [
            "日本法人の設立を契機に、日本国内の製造企業や技術企業との共同開発・実証実験を推進するとともに、マレーシアをはじめとするASEAN地域との連携も強化します。",
            "San Francisco × Japan × ASEAN。サンフランシスコのテクノロジーエコシステム、日本の製造技術と現場知見、ASEANの成長する製造市場をつなぎ、国境を越えた技術開発と事業展開を進めます。",
          ],
        },
        {
          heading: "日本の製造技術を世界へ",
          paragraphs: [
            "日本法人は、日本の製造業、技術パートナー、スタートアップ、研究機関との接点となるだけでなく、日本で生まれた技術や知見を世界へ展開するための重要な拠点です。",
            "日本法人の設立を新たなステージへの出発点として、日本の製造業とPhysical AIをつなぎ、世界の製造業に新たな価値を届けます。サンフランシスコから日本、そしてASEANへ。The Future of Manufacturing Starts Now.",
          ],
        },
      ],
      backLink: "ニュース一覧へ戻る",
    },
  },
  "onilema-abis-2025": {
    id: "onilema-abis-2025",
    date: "2025.10.26",
    category: { en: "In the Media", ja: "メディア掲載" },
    images: {
      hero: "/images/works/asean-summit.jpeg",
      groupPhoto: "/images/news/onilema-abis-2025/abis-group-photo.png",
    },
    heroDisplay: "contain",
    supportingImages: ["groupPhoto"],
    sourceUrl: "https://beamstart.com/news/onilema-japan-malaysia-innovation",
    en: {
      title: "Japanese Entrepreneur Highlights “Onilema” as a Symbol of ASEAN–Japan Innovation at ABIS 2025",
      subtitles: ["ABIS 2025 panel · Kuala Lumpur, Malaysia"],
      lead: "At ABIS 2025 in Kuala Lumpur, Mariel Asami Fukase introduced Onilema as a symbol of collaboration between Japan and Southeast Asia. BEAMSTART’s Maria Lourdes covered her remarks and the conversations that followed.",
      sections: [
        {
          heading: "Women entrepreneurs and digital innovation",
          paragraphs: [
            "On October 26, the ASEAN Business and Investment Summit brought leaders and innovators together to discuss how digital change can benefit more people. That day, Japanese Prime Minister Sanae Takaichi attended ASEAN summit meetings in Kuala Lumpur on her first overseas trip in office.",
            "Fukase spoke at a panel co-hosted by the ASEAN–Japan Centre titled “Driving Inclusive Futures in ASEAN and Japan: Women’s Entrepreneurship in a Digital World.” She highlighted how women entrepreneurs can apply creativity and empathy to lifestyle products, e-commerce, healthcare, femtech, and beauty.",
          ],
        },
        {
          heading: "A meeting of Japanese and Malaysian food cultures",
          paragraphs: [
            "Onilema combines Japanese onigiri and Malaysian nasi lemak. Fukase used the idea to express her hope for closer ties across ASEAN and to “co-create innovation through the power of diversity and technology,” as quoted by BEAMSTART.",
          ],
        },
        {
          heading: "A fair digital transition and a path from research to market",
          paragraphs: [
            "Dr. Kunihiko Hirabayashi, Secretary General of the ASEAN–Japan Centre, put people at the center of digital transformation. He called for a “Just Digital Transition” shaped by women, young people, and innovators.",
            "Fukase discussed working with Malaysia’s national universities to bring research to market. She favored practical applications over competition that takes substantial funding and said Malaysia’s willingness to act quickly gave her confidence in the country’s potential.",
          ],
        },
        {
          heading: "Continuing the discussion at the ASEAN Indo-Pacific Forum",
          paragraphs: [
            "The next day, Fukase presented Onilema to Indonesia’s Coordinating Minister for Economic Affairs, Airlangga Hartarto. She also spoke with Joey Concepcion, chair of the Philippine ASEAN Business Advisory Council, about how women entrepreneurs can help drive AI and digital innovation across ASEAN.",
            "Concepcion highlighted the three Ms: mentorship, money, and market access. He singled out mentors for helping founders work through practical challenges. Looking ahead to the Philippines’ 2026 ASEAN chairmanship and its turn hosting the summit, BEAMSTART expected women’s entrepreneurship and digital inclusion to remain priorities for regional cooperation.",
          ],
        },
      ],
      supportingImageAlts: ["Mariel Asami Fukase in an orange kimono poses with three guests at ABIS 2025."],
      supportingImageCaptions: ["Mariel Asami Fukase with guests at ABIS 2025 in Kuala Lumpur."],
      sourceLinkLabel: "Read the original BEAMSTART article",
      backLink: "Back to News & Events",
    },
    ja: {
      title: "日本人起業家がABIS 2025で紹介した「オニレマ」、日本とASEANの共創の象徴に",
      subtitles: ["ABIS 2025 パネル討論（マレーシア・クアラルンプール）"],
      lead: "クアラルンプールで開催されたABIS 2025で、深瀬マリエル麻美は日本とASEANの共創を象徴する「オニレマ」を紹介しました。BEAMSTARTのMaria Lourdes記者が、登壇での発言とその後の対話を報じました。",
      sections: [
        {
          heading: "女性起業家が切り開くデジタル分野の可能性",
          paragraphs: [
            "10月26日のABIS 2025では、より多くの人がデジタル化の恩恵を受けられるよう、各界のリーダーやイノベーションの担い手が議論しました。同日、就任後初の外遊でマレーシアを訪問していた高市早苗首相は、クアラルンプールでASEAN関連首脳会議に出席しました。",
            "日本アセアンセンターが共催したパネル討論では、デジタル時代の女性の起業を通じて、日本とASEANで誰もが参加できる社会をどう実現するかを話し合いました。深瀬は、女性起業家が創造性や共感力を生かし、ライフスタイル、電子商取引、ヘルスケア、フェムテック、美容などの分野で新たなサービスや技術を生み出せると語りました。",
          ],
        },
        {
          heading: "日本とマレーシアの食文化をつなぐ発想",
          paragraphs: [
            "「オニレマ」は、日本のおにぎりとマレーシアのナシレマを組み合わせたアイデアです。深瀬はこの発想を通じて、ASEAN各国との交流を深め、「多様性とテクノロジーの力でイノベーションを共に生み出したい」との思いを伝えました（BEAMSTART掲載の発言を日本語訳）。",
          ],
        },
        {
          heading: "公正なデジタル移行と、研究成果の事業化",
          paragraphs: [
            "日本アセアンセンターの平林国彦事務総長は、デジタル変革の中心に人を置くことの重要性を強調しました。女性や若者、イノベーションの担い手が参画できる、公正なデジタル移行（Just Digital Transition）を呼びかけました。",
            "深瀬は、マレーシアの国立大学と連携し、研究成果を事業化につなげる構想を語りました。多額の資金を要する競争よりも、研究を実際に役立てる取り組みを重視し、すぐに行動に移すマレーシアのビジネス文化に、同国の可能性を感じていると述べました。",
          ],
        },
        {
          heading: "ASEANインド太平洋フォーラムで続いた対話",
          paragraphs: [
            "翌日のASEANインド太平洋フォーラムで、深瀬はインドネシアのアイルランガ・ハルタルト経済担当調整大臣に「オニレマ」を紹介しました。また、ASEANビジネス諮問評議会フィリピンのジョーイ・コンセプシオン議長と、女性起業家がASEANのAI・デジタル分野をけん引する可能性について意見を交わしました。",
            "コンセプシオン氏は、起業家に必要な支援を「3つのM」として、メンターによる助言（Mentorship）、資金（Money）、市場へのアクセス（Market）を挙げました。なかでも、事業の具体的な課題を乗り越えるうえで、メンターの助言が重要だと強調しました。BEAMSTARTは、フィリピンが2026年にASEAN議長国として首脳会議を主催するのを前に、女性の起業とデジタル分野への幅広い参加が、引き続き地域協力の主要テーマになると伝えました。",
          ],
        },
      ],
      supportingImageAlts: ["ABIS 2025で、オレンジ色の着物を着た深瀬マリエル麻美と参加者3名が並ぶ集合写真。"],
      supportingImageCaptions: ["クアラルンプールで開催されたABIS 2025で、参加者と並ぶ深瀬マリエル麻美。写真出典：BEAMSTART。"],
      sourceLinkLabel: "BEAMSTARTの元記事を読む",
      backLink: "ニュース一覧へ戻る",
    },
  },
  "robofounders-beamstart-physical-ai": {
    id: "robofounders-beamstart-physical-ai",
    date: "2026.08",
    category: { en: "In the Media", ja: "メディア掲載" },
    images: {
      hero: "/images/news/beamstart/founder-professor-sankai.webp",
      founderRofi: "/images/news/beamstart/founder-rofi.webp",
    },
    heroDisplay: "contain",
    supportingImages: ["founderRofi"],
    sourceUrl: "https://beamstart.com/news/robofounders-aims-to-transform-manufacturing",
    video: null,
    en: {
      title: "RoboFounders Aims to Transform Manufacturing With Physical AI",
      subtitles: [],
      lead: "RoboFounders was featured by BEAMSTART for its exhibition at Startup World Cup Tokyo and its work on Physical AI for the manufacturing industry. By combining AI software and robotics, RoboFounders aims to develop practical Physical AI solutions that support manufacturing sites facing serious labor shortages and challenges in skills transfer.",
      sections: [
        {
          heading: "What Is Physical AI and Why Does It Matter?",
          paragraphs: [
            "Unlike traditional artificial intelligence that operates mainly in digital environments, **Physical AI brings AI into the real world through robotics**. It enables machines to understand their surroundings, make decisions, and perform tasks in factories, warehouses, logistics facilities, and other industrial environments.",
            "As industries worldwide face challenges such as aging workforces and shortages of skilled labor, many companies are turning to robotics and AI automation to improve productivity while allowing human workers to focus on higher-value tasks.",
            "The global Physical AI market is gaining momentum as technology companies, robotics startups, and manufacturers explore the next generation of intelligent machines.",
          ],
        },
        {
          heading: "RoboFounders’ Vision for AI-Powered Manufacturing",
          paragraphs: [
            "At Startup World Cup Tokyo, RoboFounders showcased its vision of a future where robots are not replacements for humans, but intelligent teammates working alongside them.",
            "One of the highlights of the exhibition was ROFI, RoboFounders’ Robot COO, which welcomed visitors while wearing a traditional Japanese kimono. The demonstration reflected the company’s approach of combining advanced robotics technology with human-centered interaction.",
            "Founded in San Francisco, RoboFounders is building a cross-border robotics ecosystem connecting Silicon Valley, Japan, Malaysia, and Southeast Asia. The company focuses on **Physical AI solutions for manufacturing, AI-powered robotics integration, enterprise proof-of-concept projects, and robotics commercialization**.",
          ],
        },
        {
          heading: "Connecting Silicon Valley Innovation With Japan’s Manufacturing Expertise",
          paragraphs: [
            "Japan has long been recognized as a global leader in manufacturing and industrial robotics. However, many Japanese manufacturers, particularly small and medium-sized enterprises, are facing increasing pressure from workforce shortages and an aging population.",
            "RoboFounders believes Physical AI can help preserve decades of manufacturing knowledge by enabling intelligent robots to support human workers and maintain industrial expertise for future generations.",
            "During the event, RoboFounders welcomed Professor Yoshiyuki Sankai of the University of Tsukuba, a pioneer in wearable robotics and robotic exoskeleton technology, to discuss the future of human-robot collaboration and how robotics innovation can address manufacturing challenges.",
          ],
        },
        {
          heading: "The Race for Robotics Talent",
          paragraphs: [
            "As investment in Physical AI accelerates, competition is growing not only for technology leadership but also for robotics talent.",
            "RoboFounders recently attracted global attention after posting a robotics engineering internship opportunity on LinkedIn. The company received more than 50 applications and direct inquiries within hours, including interest from engineers specializing in robotics, computer vision, autonomous systems, and embodied AI.",
            "The response highlights the growing interest among engineers and researchers in developing the next generation of AI-powered robots and intelligent automation systems.",
          ],
        },
        {
          heading: "Building the Future of Human-Robot Collaboration",
          paragraphs: [
            "For RoboFounders CEO Mariel, the company’s mission is driven by personal experience. Her family previously operated a manufacturing business in Saitama, Japan, which eventually closed as labor shortages became increasingly difficult to overcome.",
            "That experience shaped RoboFounders’ belief that robotics should empower people rather than replace them. The company aims to help manufacturers adopt Physical AI technologies that improve productivity while preserving valuable human expertise.",
            "As the Physical AI revolution accelerates, RoboFounders believes the future of artificial intelligence will not only exist inside computers and data centers. It will also be built on factory floors, warehouses, and workplaces where humans and intelligent robots collaborate.",
            "**Physical AI is no longer a distant concept—it is becoming a key technology shaping the future of manufacturing and industrial automation.**",
          ],
        },
      ],
      supportingImageAlts: ["Mariel Asami Fukase embracing ROFI at Startup World Cup Tokyo"],
      sourceLinkLabel: "Read the original BEAMSTART article",
      ctaTitle: "Build the next generation of manufacturing with us.",
      ctaSubtitle: "Explore how Physical AI can support real industrial work.",
      ctaButton: "Get in touch",
      backLink: "Back to News & Events",
    },
    ja: {
      title: "RoboFounders、Physical AIによる製造業の変革についてBEAMSTARTに掲載",
      subtitles: [
        "2026年8月、ASEANのスタートアップメディアBEAMSTARTが紹介",
        "AI・ロボティクスと製造技術を国境を越えてつなぐ",
      ],
      lead: "RoboFoundersは、BEAMSTARTにて、Startup World Cup Tokyoでの展示や、製造業向けに取り組むPhysical AIについて紹介されました。AIソフトウェアとロボティクスを組み合わせ、深刻な人手不足や技能継承の課題に直面する製造現場を支える、実用的なPhysical AIの実現を目指しています。",
      sections: [
        {
          heading: "デジタルの外へ広がるPhysical AI",
          paragraphs: [
            "一般的なAIが主にソフトウェアの中で情報を処理するのに対し、Physical AIはロボットなどの機械を通じて現実の環境で働きます。周囲を認識し、判断して動作することで、工場や倉庫、物流施設などの作業を支援します。",
            "高齢化や熟練人材の不足が進むなか、反復的で身体的負担の大きい作業や危険な作業を機械が担うことには大きな意味があります。人は品質の判断や改善、専門的な技術を要する仕事により多くの時間を使えるようになります。",
          ],
        },
        {
          heading: "東京で示した、人を中心にしたロボティクス",
          paragraphs: [
            "Startup World Cup東京大会では、RoboFoundersが製造現場の効率化や人手不足への対応につながる構想を紹介しました。会場では、着物をまとったロボットCOO「ROFI」が来場者を迎え、親しみやすいロボットの姿を示しました。",
            "同社が目指すのは、現場の人を置き換えることではなく、従業員とロボットがそれぞれの強みを生かして働くことです。人の経験を中心に据えながら、人手の確保が難しい作業や安全上の負担が大きい作業を技術で支えます。",
          ],
        },
        {
          heading: "技術と製造の知見を国境を越えてつなぐ",
          paragraphs: [
            "サンフランシスコを拠点とするRoboFoundersは、シリコンバレーの技術、日本の製造業の知見、マレーシアを含む東南アジアのパートナーを結びます。製造業向けPhysical AI、知能ロボットの統合、企業との実証、事業化に取り組んでいます。",
            "日本の中小製造業では、熟練者の引退と働き手の不足が課題になっています。RoboFoundersは、ロボティクスが長年培われた技術を生かし続け、次世代の現場を支える手段になると考えています。",
            "展示ブースには、装着型ロボット研究で知られる筑波大学の山海嘉之教授も訪れました。人とロボットの協働や、製造業が直面する課題への技術の活用について意見を交わしました。",
          ],
        },
        {
          heading: "次世代のエンジニアからの関心",
          paragraphs: [
            "BEAMSTARTによると、ロボティクスのインターン募集をLinkedInに掲載した際、数時間で50件を超える応募や直接の問い合わせが寄せられました。関心を示した人材には、コンピュータービジョン、自律システム、Embodied AI、ロボット工学を専門とするエンジニアが含まれます。",
            "この反響は、AIをデジタルの世界から現実の作業へ広げたいと考える技術者の増加を示しています。実際の現場で役立つ仕組みをつくるには、こうした技術者と製造現場で働く人々の連携が欠かせません。",
          ],
        },
        {
          heading: "家族の工場から生まれた使命",
          paragraphs: [
            "創業者兼CEOの深瀬麻里絵にとって、この事業には個人的な背景があります。家族が埼玉で営んでいた製造業の事業は、人手不足が深刻化し、閉鎖に至りました。同じ理由でほかの工場が技術や仕事を失わないようにしたいという思いが、RoboFoundersの原点の一つです。",
            "同社が描くのは、人と知能ロボットが仕事を分担する工場です。安全性や生産性を高めながら、製造を支える熟練の知識を次世代へ受け継いでいく。BEAMSTARTの記事は、その使命を現実世界で働くAIの広がりとともに紹介しています。",
          ],
        },
      ],
      supportingImageAlts: ["Startup World Cup東京でROFIを抱きしめる深瀬麻里絵"],
      sourceLinkLabel: "BEAMSTARTの元記事を読む",
      ctaTitle: "製造業の次の時代を、ともにつくる。",
      ctaSubtitle: "Physical AIの現場導入についてご相談ください。",
      ctaButton: "お問い合わせ",
      backLink: "ニュース一覧へ戻る",
    },
  },
};
