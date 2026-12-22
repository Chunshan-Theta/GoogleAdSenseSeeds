export type Locale = 'zh-TW' | 'en';
export const LOCALES: Locale[] = ['zh-TW', 'en'];
export const DEFAULT_LOCALE: Locale = 'zh-TW';

export type DimensionLevel = 'H' | 'M' | 'L';
export type TypeId =
  | 'E-H_R-H'
  | 'E-H_R-M'
  | 'E-H_R-L'
  | 'E-M_R-H'
  | 'E-M_R-M'
  | 'E-M_R-L'
  | 'E-L_R-H'
  | 'E-L_R-M'
  | 'E-L_R-L';

export type SubDimension = 'E1' | 'E2' | 'E3' | 'R1' | 'R2' | 'R3';
export type Facet = 'd' | 'c' | 'p';

export interface LocalizedText {
  'zh-TW': string;
  en: string;
}

export interface TypeContent {
  name: string;
  shortTag: string;
  englishCode: string;
  introduction: string;
  strengths_and_growth_edges: string;
  information_and_advice_style: string;
  peer_collaboration: string;
  knowledge_guidance: string;
  inquiry_roles: string;
  inquiry_habits: string;
  conclusion_and_growth: string;
  keywords: string[];
}

export interface PersonaType {
  id: TypeId;
  eLevel: DimensionLevel;
  rLevel: DimensionLevel;
  palette: {
    primary: string;
    primaryDark: string;
    secondary: string;
    surface: string;
    accent: string;
    hair: string;
    skin: string;
    outfit: string;
    prop: string;
  };
  content: Record<Locale, TypeContent>;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://iea-persona.dev.lazyinwork.com';

export function isValidLocale(value: string): value is Locale {
  return value === 'zh-TW' || value === 'en';
}

export function isValidTypeId(value: string): value is TypeId {
  return [
    'E-H_R-H',
    'E-H_R-M',
    'E-H_R-L',
    'E-M_R-H',
    'E-M_R-M',
    'E-M_R-L',
    'E-L_R-H',
    'E-L_R-M',
    'E-L_R-L',
  ].includes(value);
}

export const TYPE_IDS: TypeId[] = [
  'E-H_R-H',
  'E-H_R-M',
  'E-H_R-L',
  'E-M_R-H',
  'E-M_R-M',
  'E-M_R-L',
  'E-L_R-H',
  'E-L_R-M',
  'E-L_R-L',
];

export const PERSONA_TYPES: Record<TypeId, PersonaType> = {
  'E-H_R-H': {
    id: 'E-H_R-H',
    eLevel: 'H',
    rLevel: 'H',
    palette: {
      primary: '#2D6A7E',
      primaryDark: '#1E4A59',
      secondary: '#4FB0A0',
      surface: '#EEF7F8',
      accent: '#E9B949',
      hair: '#243447',
      skin: '#F6CFAF',
      outfit: '#2D6A7E',
      prop: '#E9B949',
    },
    content: {
      'zh-TW': {
        name: '遠見架構師',
        shortTag: '高建構 × 高調控',
        englishCode: 'Visionary Architect',
        introduction: '你既是點子發電機，也是出色的專案管理者。面對陌生問題或新機會時，你擅長提出大膽且具突破性的想法，同時能主動規劃驗證步驟、定期停下來檢視方向，將充滿想像力的靈感一步步落實成站得住腳的成果。',
        strengths_and_growth_edges: '你的最大優勢在於結合原創思辨與高度掌控力，能把新創意、現實檢驗與執行進度流暢整合，遇到新資訊時也願意彈性修正。相對地，當你對品質要求很高時，偶爾會花較多心力追求每個環節都完善，若能適度留出空間給不同做法，並讓擅長數據分析或開放探索的夥伴一起主導，整體合作會更加分。',
        information_and_advice_style: '面對專家建議、網路資訊或權威說法時，你很少直接照單全收，而是習慣先拆解背後的邏輯與依據。你最享受與能提出反例、不同視角或極端情境的人交流，藉由互相挑戰把原本已經很完整的想法再推向更高層次。',
        peer_collaboration: '在朋友聚會或工作會議裡，你常是推動討論往深處走的靈魂人物，擅長提問、串聯線索並收斂方向。與重視數據實證或喜歡開放探索的夥伴搭檔，往往能碰撞出既有創意又可靠的成果。',
        knowledge_guidance: '當身邊的人遇到困惑、卡關或提出不成熟的想法時，你擅長用實例與層層追問，引導對方自己看見邏輯脈絡，並逐步理出屬於自己的解決方案。',
        inquiry_roles: '你在生活與職場中最能發揮核心規劃與架構設計的角色，也適合擔任決策品質的把關人，或負責整合多方意見、產出最終藍圖。',
        inquiry_habits: '開始一件事之前，你習慣先釐清目前還不清楚的盲點；執行過程中會自然停頓確認方向是否正確，並在收到新回饋時靈活優化計畫。',
        conclusion_and_growth: '你的思考與執行底子非常全面。下一階段可以練習把自己腦中的判斷邏輯分享給身邊的人，帶動整個團隊或生活圈一起建立更有條理的討論節奏。',
        keywords: ['原創思辨', '高度掌控', '架構設計', '藍圖落實'],
      },
      en: {
        name: 'Visionary Architect',
        shortTag: 'High E × High R',
        englishCode: 'Visionary Architect',
        introduction: 'You are both an idea generator and an accomplished project director. Faced with unfamiliar problems or new opportunities, you craft bold, breakthrough hypotheses while proactively designing validation steps and pausing to verify direction—turning imaginative sparks into rock-solid outcomes.',
        strengths_and_growth_edges: 'Your greatest strength lies in uniting original critical thinking with high self-regulation. You smoothly integrate fresh creativity, reality checks, and execution pacing, and willingly adapt when new evidence arrives. Because you hold high quality standards, you may occasionally over-invest in perfecting every link; leaving room for alternative approaches and sharing the lead with data-driven or exploratory peers makes collaboration even stronger.',
        information_and_advice_style: 'When encountering expert advice, online claims, or authoritative views, you rarely accept them at face value. You prefer dismantling the underlying logic and evidence first. You thrive in conversations with people who bring counterexamples, fresh perspectives, or edge cases—pushing already-solid ideas to the next level.',
        peer_collaboration: 'In group chats or workplace meetings, you often drive discussions deeper by asking pointed questions, connecting clues, and converging on direction. Partnering with empirical analysts or open-ended explorers frequently produces outcomes that are both imaginative and dependable.',
        knowledge_guidance: 'When people around you feel stuck or share half-formed ideas, you naturally use concrete examples and layered follow-up questions to help them spot the logical thread and arrive at their own solutions.',
        inquiry_roles: 'You shine in core planning and systems architecture roles, serving as a gatekeeper for decision quality or synthesizing diverse viewpoints into the final blueprint.',
        inquiry_habits: 'Before launching any endeavor, you clarify what blind spots remain. During execution, you pause naturally to verify alignment and flexibly refine plans whenever new feedback arrives.',
        conclusion_and_growth: 'Your foundation in both thinking and execution is remarkably complete. Next, practice articulating your internal judgment criteria so your entire team or circle can adopt a more structured rhythm of inquiry.',
        keywords: ['Original Thinking', 'Self-Regulation', 'Systems Design', 'Blueprint Execution'],
      },
    },
  },
  'E-H_R-M': {
    id: 'E-H_R-M',
    eLevel: 'H',
    rLevel: 'M',
    palette: {
      primary: '#2A9D8F',
      primaryDark: '#1E7368',
      secondary: '#76C7B7',
      surface: '#ECF8F6',
      accent: '#F4A261',
      hair: '#3A2E39',
      skin: '#F5CCA8',
      outfit: '#2A9D8F',
      prop: '#F4A261',
    },
    content: {
      'zh-TW': {
        name: '靈活創見家',
        shortTag: '高建構 × 中調控',
        englishCode: 'Agile Innovator',
        introduction: '你對新線索與不同觀點擁有極高的敏銳度，樂於自己提出想法、確認細節並隨著新變化動態修正。在節奏掌控上，你偏向彈性推進，能視當下情境靈活切換發散思考與務實收斂。',
        strengths_and_growth_edges: '你的優勢是擁有強大的原創思辨與迭代能力，能迅速吸收外界回饋來升級觀點，面對計畫轉折時也有極佳的適應力。不過有時精彩點子湧現得很快，在需要做決定時可以藉助簡單清單排序重點，並在階段告一段落後稍微回顧一下，讓表現更穩定。',
        information_and_advice_style: '你喜歡透過開放討論來吸收外部觀點，同時保有挑戰既有說法的勇氣。比起單一的標準答案，你更擅長蒐集不同來源的資訊後加以重組，並在適當時機透過梳理脈絡來聚焦核心問題。',
        peer_collaboration: '你是人群裡的創意加速器，擅長接住別人的想法並賦予新角度。在討論接近尾聲時，主動與夥伴確認當下的共識，能讓大家的成果既有靈氣又有條理。',
        knowledge_guidance: '向朋友或同事解釋複雜事情時，你很擅長舉出貼近生活的多元例子打開對方思路，只要再搭配簡單的重點歸納，對方就能更快融會貫通。',
        inquiry_roles: '你很適合扮演提案與測試新點子的角色，同時也能負責挖掘盲點、延伸觀點，成為團隊裡串連不同領域經驗的橋樑。',
        inquiry_habits: '你習慣一邊行動、一邊在嘗試與對話中修正方向，對未知的事物始終抱持鮮活的好奇心。搭配輕量級的階段檢查點，能讓你更穩定地交出漂亮成果。',
        conclusion_and_growth: '你天生具備不斷升級想法的動能。善用自己的彈性與銳利度，再搭配一點階段性收斂的技巧，就能把每一個好靈感轉化為實際改變。',
        keywords: ['敏銳洞察', '動態迭代', '跨域連結', '彈性切換'],
      },
      en: {
        name: 'Agile Innovator',
        shortTag: 'High E × Mid R',
        englishCode: 'Agile Innovator',
        introduction: 'You are acutely tuned to fresh clues and differing viewpoints, eager to propose ideas, verify details, and adjust dynamically as conditions change. In pacing yourself, you favor agile progress—shifting smoothly between divergent exploration and pragmatic convergence.',
        strengths_and_growth_edges: 'Your edge is formidable original thinking paired with fast iteration. You absorb external feedback quickly to upgrade concepts and adapt gracefully when plans pivot. Because great ideas arrive rapidly, using a simple priority list at decision points and pausing briefly after each milestone will make your output even steadier.',
        information_and_advice_style: 'You learn through open dialogue while retaining the courage to challenge prevailing narratives. Rather than settling for a single textbook answer, you recombine insights from multiple sources and synthesize the thread to zero in on the core issue.',
        peer_collaboration: 'You act as a creative accelerator in any group, catching other people’s half-built thoughts and giving them a fresh angle. Confirming shared takeaways near the end of a discussion keeps outcomes both inspired and organized.',
        knowledge_guidance: 'When explaining complex topics to friends or colleagues, you naturally draw on relatable, varied examples to open up their thinking. Pairing those with a concise recap helps ideas click even faster.',
        inquiry_roles: 'You excel at pitching and prototyping new concepts, uncovering blind spots, extending arguments, and bridging experiences across disciplines.',
        inquiry_habits: 'You revise your direction on the move—through experimentation and dialogue—guided by vivid curiosity about the unknown. Lightweight milestone checkpoints help you deliver strong results consistently.',
        conclusion_and_growth: 'You naturally carry the momentum to keep upgrading ideas. Combine your agility and sharpness with gentle periodic convergence, and every spark can turn into tangible change.',
        keywords: ['Sharp Insight', 'Dynamic Iteration', 'Cross-Domain Bridge', 'Adaptive Flow'],
      },
    },
  },
  'E-H_R-L': {
    id: 'E-H_R-L',
    eLevel: 'H',
    rLevel: 'L',
    palette: {
      primary: '#E07A5F',
      primaryDark: '#B85A42',
      secondary: '#F2B880',
      surface: '#FDF3EF',
      accent: '#3D5A80',
      hair: '#4A2C2A',
      skin: '#F8D4B4',
      outfit: '#E07A5F',
      prop: '#3D5A80',
    },
    content: {
      'zh-TW': {
        name: '未來思想家',
        shortTag: '高建構 × 低調控',
        englishCode: 'Future Thinker',
        introduction: '你是身邊最具前瞻性的靈感來源。面對沒有標準答案的情境，你樂於跳脫既有框架並自行發想解釋，同時保持高度開放的心態擁抱未知的未來與連貫的心流，經常能看見別人沒注意到的新可能。',
        strengths_and_growth_edges: '你的問題意識與原創想像力非常出眾，能為大家開啟全新的視角，在思考流動中也不容易被死板規矩束縛。當靈感一路奔馳時，偶爾停下來確認一下方向與核心目標的連結，並與擅長規劃細節的夥伴合作，能讓你的前瞻想法順利落地。',
        information_and_advice_style: '面對既有的規則或主流建議，你往往不會急著接受，而是會好奇背後還有沒有其他可能。如果在自由吸收資訊的同時，能偶爾停下來用關鍵問題檢視現實依據，你的判斷會更有說服力。',
        peer_collaboration: '在腦力激盪或討論新計畫時，你是團隊珍貴的催化劑，總能丟出令人眼睛一亮的火花。大方分享你的開放提問，能幫助大家突破僵化的思考瓶頸。',
        knowledge_guidance: '面對思考卡關的朋友或同事時，你很擅長換個角度提出意想不到的問題，喚醒對方的好奇心並激發他們重新看待眼前的困境。',
        inquiry_roles: '你適合擔任新方向的發起人與創意構思者，也能在團隊討論陷入盲點時，扮演跳脫框架的觀察與提問角色。',
        inquiry_habits: '你習慣由好奇心與當下心流驅動行動，喜歡保留探索空間與彈性，在開放且不被過度限制的環境裡最能釋放潛能。',
        conclusion_and_growth: '你的前瞻視野是突破現狀的重要火種。保持對未知的熱情，並練習在關鍵時刻替想法加上簡單的現實檢核點，就能帶動身邊的人看見更多未來可能。',
        keywords: ['前瞻視野', '跳脫框架', '好奇驅動', '心流探索'],
      },
      en: {
        name: 'Future Thinker',
        shortTag: 'High E × Low R',
        englishCode: 'Future Thinker',
        introduction: 'You are the most forward-looking spark in your circle. When there is no single right answer, you gladly step outside conventional frames to invent explanations—staying radically open to unknown futures and continuous creative flow, noticing possibilities others walk right past.',
        strengths_and_growth_edges: 'Your sense of inquiry and original imagination stand out effortlessly, opening brand-new horizons without getting trapped by rigid rules. When ideas race ahead, pausing occasionally to link them back to core goals—and pairing with detail-oriented planners—helps your boldest visions touch down in reality.',
        information_and_advice_style: 'Facing established rules or mainstream advice, you rarely rush to agree; instead, you wonder what else might be possible. Balancing free exploration with an occasional reality-check question makes your judgments even more persuasive.',
        peer_collaboration: 'During brainstorming or early planning, you are a precious catalyst who tosses out eye-opening sparks. Sharing your open-ended questions generously helps everyone break through rigid bottlenecks.',
        knowledge_guidance: 'When a friend or colleague is stuck, you flip the lens with an unexpected question that reawakens their curiosity and invites them to see the dilemma anew.',
        inquiry_roles: 'You thrive as the initiator of new directions and conceptual thinker, and as the out-of-the-box observer who challenges team blind spots.',
        inquiry_habits: 'You are propelled by curiosity and in-the-moment flow, preferring breathing room and flexibility. Open, lightly constrained environments unlock your highest potential.',
        conclusion_and_growth: 'Your forward gaze is the spark that moves the status quo. Keep that passion for the unknown, and practice adding simple reality checkpoints at pivotal moments so others can see the future with you.',
        keywords: ['Foresight', 'Unbound Framing', 'Curiosity Driven', 'Flow State'],
      },
    },
  },
  'E-M_R-H': {
    id: 'E-M_R-H',
    eLevel: 'M',
    rLevel: 'H',
    palette: {
      primary: '#3B5998',
      primaryDark: '#263B66',
      secondary: '#6C91C2',
      surface: '#EFF4FB',
      accent: '#E9B949',
      hair: '#222831',
      skin: '#F2C6A0',
      outfit: '#3B5998',
      prop: '#E9B949',
    },
    content: {
      'zh-TW': {
        name: '戰略調度師',
        shortTag: '中建構 × 高調控',
        englishCode: 'Strategic Coordinator',
        introduction: '你在個人判斷與客觀事實之間擁有絕佳的平衡感，同時具備極強的目標領航力。你擅長在龐雜的資訊裡理出清晰步驟、穩健控管進度，確保自己與團隊始終走在最有價值的路上。',
        strengths_and_growth_edges: '你最突出的優勢是規劃與自我檢視能力，能有效挑選合適方法並確保事情如期完成，決策務實且有憑有據。當既有方案已經足夠穩健時，偶爾給自己留一點探索其他可能的空間，並邀請愛做白日夢的夥伴補充靈感，能讓成果更有突破性。',
        information_and_advice_style: '你能有條理地篩選外部資訊與他人的建議，很快分辨哪些內容對達成目標最有幫助。在穩健採納可靠方案的同時，若偶爾刻意接觸與自己立場相反的例外案例，能讓你的思考深度再往上跳一階。',
        peer_collaboration: '你是身邊最令人安心的領航者，擅長整合資源、分配工作並維持討論焦點，讓每個人都能在清楚的結構下安心發揮所長。',
        knowledge_guidance: '協助他人或整理難題時，你擅長拆解出清楚的思考步驟與檢查重點，幫助對方快速建立有系統的解決架構。',
        inquiry_roles: '你很適合擔任計畫規劃與進度統籌的角色，也能協調執行方法與資源分配，並在後期負責成果整合與收尾。',
        inquiry_habits: '你習慣先看清大目標與時限，再挑出最可靠的方法穩步執行，並在中途定期檢視品質，對如何把事情做好擁有很高的掌控感。',
        conclusion_and_growth: '你已具備出色的統籌與判斷力。下一階段可以在計畫中刻意保留一個「跳脫慣性」的小空間，讓你的戰略藍圖更具開創性。',
        keywords: ['目標領航', '穩健統籌', '務實決策', '進度掌控'],
      },
      en: {
        name: 'Strategic Coordinator',
        shortTag: 'Mid E × High R',
        englishCode: 'Strategic Coordinator',
        introduction: 'You strike an admirable balance between personal judgment and objective facts, backed by strong goal-setting leadership. You turn noisy information into clear steps and steady pacing, keeping yourself and your team on the highest-value path.',
        strengths_and_growth_edges: 'Your standout edge is planning and self-monitoring: choosing reliable methods, delivering on time, and grounding decisions in evidence. When a plan is already sturdy, reserving a small pocket to explore alternatives—and inviting daydreaming peers to toss in ideas—can spark bigger breakthroughs.',
        information_and_advice_style: 'You filter external inputs and advice methodically, swiftly spotting what truly serves the objective. Alongside adopting proven options, deliberately examining counter-cases that contradict your assumptions will elevate your analytical depth.',
        peer_collaboration: 'You are the reassuring navigator of any group—aligning resources, dividing work cleanly, and keeping discussions focused so everyone performs well inside a clear structure.',
        knowledge_guidance: 'When helping someone untangle a tough problem, you break it into crisp steps and checkpoints so they rapidly gain a structured framework.',
        inquiry_roles: 'You excel at planning, schedule coordination, resource allocation, and late-stage integration and wrap-up.',
        inquiry_habits: 'You clarify the big objective and timeline first, select the most dependable method, execute steadily, and inspect quality along the way—maintaining strong command over outcomes.',
        conclusion_and_growth: 'You already bring superb orchestration and judgment. Next, deliberately carve out one small “break the routine” slot in your plans to make your strategic blueprints even more pioneering.',
        keywords: ['Goal Navigation', 'Steady Orchestration', 'Pragmatic Decisions', 'Quality Control'],
      },
    },
  },
  'E-M_R-M': {
    id: 'E-M_R-M',
    eLevel: 'M',
    rLevel: 'M',
    palette: {
      primary: '#4A8E7A',
      primaryDark: '#306354',
      secondary: '#87C1AD',
      surface: '#EFF7F4',
      accent: '#E29578',
      hair: '#3E2F28',
      skin: '#F5CDA9',
      outfit: '#4A8E7A',
      prop: '#E29578',
    },
    content: {
      'zh-TW': {
        name: '全能平衡者',
        shortTag: '中建構 × 中調控',
        englishCode: 'All-Round Balancer',
        introduction: '你是最百搭、最具彈性的思考夥伴。無論情境需要你提出點子、參考客觀數據、聚焦目標還是擁抱開放可能，你都能隨時調整站位，用最順暢的方式與大家一起前進。',
        strengths_and_growth_edges: '你的心態開放且穩定，能同時理解創意派與數據派的觀點，在自由發想與務實收斂之間也維持著健康的節奏。因為什麼都能配合，偶爾不妨更主動地亮出自己的立場，或在感興趣的方向上多深挖一步，打造更鮮明的個人特色。',
        information_and_advice_style: '你面對外部建議與資訊的態度自然務實，不會盲目排斥，也不會毫無保留地全盤接受。當你蒐集到多元看法後，擅長取長補短並歸納出兼顧各方的折衷判斷。',
        peer_collaboration: '你是團隊與朋友圈裡的潤滑劑與全能補位手，缺點子時能幫忙腦力激盪，缺收尾時能協助整理重點，讓整體合作氣氛融洽且推進順利。',
        knowledge_guidance: '與他人溝通時，你的語氣溫和且具包容力，擅長用容易理解的方式解釋事情；若偶爾多追問對方背後的原因與依據，對話會更有深度。',
        inquiry_roles: '你非常適合擔任跨立場的溝通協調者，也能勝任執行支援、資訊整合以及重點摘要等需要靈活補位的關鍵角色。',
        inquiry_habits: '你能順應不同階段靈活切換節奏，需要細節時查資料、需要進展時推一把，展現出穩定又具彈性的適應力。',
        conclusion_and_growth: '均衡是非常難得的優勢，代表你沒有明顯的思考盲區。接下來可以大膽嘗試在自己熱愛的事情上站到主導位置，發揮你的全方位潛力。',
        keywords: ['全方位適應', '跨立場協調', '健康節奏', '靈活補位'],
      },
      en: {
        name: 'All-Round Balancer',
        shortTag: 'Mid E × Mid R',
        englishCode: 'All-Round Balancer',
        introduction: 'You are the most versatile, adaptable thinking partner in any room. Whether the moment calls for fresh ideas, objective data, tight focus, or open exploration, you adjust your stance seamlessly to keep everyone moving forward.',
        strengths_and_growth_edges: 'Open-minded and grounded, you translate easily between creative thinkers and data analysts while keeping a healthy rhythm between ideation and execution. Because you adapt so effortlessly, try voicing your own stance more boldly—or diving one layer deeper into topics you love—to carve out an unmistakable signature.',
        information_and_advice_style: 'You meet outside advice with natural pragmatism: neither dismissing it blindly nor swallowing it whole. After gathering varied views, you blend the strongest pieces into a balanced judgment.',
        peer_collaboration: 'You are the glue and versatile utility player of your team and circle—brainstorming when ideas run dry, organizing takeaways when it is time to close, keeping morale warm and momentum steady.',
        knowledge_guidance: 'Your tone is calm and inclusive, making tricky ideas easy to grasp. Adding an occasional gentle follow-up about reasons and evidence will deepen those conversations further.',
        inquiry_roles: 'You shine as a cross-perspective facilitator, execution supporter, information synthesizer, and flexible gap-filler.',
        inquiry_habits: 'You switch gears effortlessly across project stages—checking references when details matter, nudging progress when momentum slows.',
        conclusion_and_growth: 'Balance is a rare superpower with very few blind spots. Next, step boldly into the lead on projects you genuinely care about and unleash your full spectrum of strengths.',
        keywords: ['Versatile Mind', 'Cross-View Bridge', 'Balanced Pace', 'Agile Support'],
      },
    },
  },
  'E-M_R-L': {
    id: 'E-M_R-L',
    eLevel: 'M',
    rLevel: 'L',
    palette: {
      primary: '#528A73',
      primaryDark: '#36614F',
      secondary: '#94C9A9',
      surface: '#F0F7F2',
      accent: '#E0A458',
      hair: '#5C4033',
      skin: '#F6D0AF',
      outfit: '#528A73',
      prop: '#E0A458',
    },
    content: {
      'zh-TW': {
        name: '開拓漫遊者',
        shortTag: '中建構 × 低調控',
        englishCode: 'Trailblazing Wanderer',
        introduction: '你帶著務實的眼睛去擁抱開放的未來。你不會急著過早下定論，而是享受在多元資訊與流動的對話中自由穿梭，經常能在大家沒留意的角落，敏銳地發掘出值得繼續追尋的新方向。',
        strengths_and_growth_edges: '你同時兼顧客觀理性與開放彈性，不易陷入僵化思維，面對未知變化時依然能保持自在的好奇心。在資訊豐富、選項眾多的時刻，若能給自己設定一個簡單的小停損點，並與擅長訂目標的夥伴配合，好發現會更快成型。',
        information_and_advice_style: '你樂於廣泛瀏覽不同領域的觀點與建議，並順著興趣延伸聯想。當你探索了足夠多有趣的可能性後，給自己一點時間梳理脈絡並做出選擇，能讓收集到的養分發揮最大價值。',
        peer_collaboration: '你在對話中總能帶來放鬆而開放的氛圍，讓大家不怕說出尚未成熟的想法。試著更早分享你發現的有趣線索，常能為身邊的人省下許多彎路。',
        knowledge_guidance: '面對困惑的夥伴時，你會先傾聽並陪對方一起看看不同的可能性，這種沒有壓力的引導方式非常適合幫對方找回信心。',
        inquiry_roles: '你適合扮演新趨勢與跨域靈感的探索者，也能負責比對多元資訊、發掘延伸機會，並記錄開放討論中的好點子。',
        inquiry_habits: '你偏好連貫順暢地跟隨興趣與新線索前進，不被繁瑣的規劃表綁住。偶爾回頭整理目前最值得留下的幾個發現，能讓你的探索更有效率。',
        conclusion_and_growth: '能夠在未知中保持務實與好奇，是非常迷人的氣質。持續保持這份開闊的視野，並練習將發掘到的收穫定期收斂分享，你的影響力會越來越強大。',
        keywords: ['務實好奇', '跨域漫遊', '開放對話', '線索捕捉'],
      },
      en: {
        name: 'Trailblazing Wanderer',
        shortTag: 'Mid E × Low R',
        englishCode: 'Trailblazing Wanderer',
        introduction: 'You embrace an open future with grounded eyes. Rather than jumping to premature conclusions, you enjoy drifting through diverse sources and fluid conversations—spotting promising new trails in corners everyone else overlooked.',
        strengths_and_growth_edges: 'You combine pragmatic fairness with open flexibility, resisting rigid habits and staying calmly curious amid uncertainty. When options multiply, setting a gentle timebox—and pairing with a goal-focused teammate—helps your discoveries take shape much faster.',
        information_and_advice_style: 'You happily browse perspectives across disciplines and follow associative sparks. Once you have surveyed enough intriguing possibilities, pausing to map the thread and pick a focus maximizes the value of everything you gathered.',
        peer_collaboration: 'You create a relaxed, open atmosphere where people feel safe voicing unfinished ideas. Sharing the interesting clues you notice a little earlier often saves everyone a long detour.',
        knowledge_guidance: 'With perplexed teammates, you listen first and explore options side by side—a low-pressure style that restores confidence fast.',
        inquiry_roles: 'You shine as a trend and cross-domain scout, comparing diverse sources, uncovering adjacent opportunities, and capturing gems from open discussions.',
        inquiry_habits: 'You prefer flowing smoothly with curiosity and fresh leads instead of tight checklists. Periodically curating your top keepers boosts the payoff of your wandering.',
        conclusion_and_growth: 'Staying grounded yet curious inside the unknown is a magnetic trait. Keep that wide horizon and practice sharing distilled takeaways regularly to multiply your impact.',
        keywords: ['Grounded Curiosity', 'Open Exploration', 'Fluid Dialogue', 'Signal Spotting'],
      },
    },
  },
  'E-L_R-H': {
    id: 'E-L_R-H',
    eLevel: 'L',
    rLevel: 'H',
    palette: {
      primary: '#4A5759',
      primaryDark: '#2F3839',
      secondary: '#7B9EA8',
      surface: '#F1F4F5',
      accent: '#C98B4B',
      hair: '#1E2426',
      skin: '#F3C9A6',
      outfit: '#4A5759',
      prop: '#C98B4B',
    },
    content: {
      'zh-TW': {
        name: '精準實證家',
        shortTag: '低建構 × 高調控',
        englishCode: 'Precision Empiricist',
        introduction: '你重視紮實的數據、結構完整的既有經驗與經過驗證的可靠方法，同時擁有極強的目標領航與進度掌控力，是確保每一件事都能穩健產出高品質成果的定海神針。',
        strengths_and_growth_edges: '你的執行紀律與風險控管能力非常突出，善用成熟方法能大幅減少無謂的試錯成本，判斷也講求客觀依據。遇到表達流暢的權威說法或熱門觀點時，多做一次來源核對，並偶爾允許團隊嘗試新點子，能讓你的嚴謹更無懈可擊。',
        information_and_advice_style: '你偏好採納結構清晰、經過驗證且有數據支撐的建議，這能幫你大幅降低風險並快速推進。如果在面對語氣篤定或包裝流暢的資訊時，偶爾練習多問一句「這個前提成立嗎」，你的實證敏銳度會更上一層樓。',
        peer_collaboration: '你是團隊裡最值得信賴的核心，總能把鬆散的討論收斂成具體行動與成果。留一點空間讓大家補充不同觀點，能讓最終決定更加全面。',
        knowledge_guidance: '協助他人或指出問題時，你的條理分明、證據明確，能迅速幫對方釐清錯誤並建立可靠且可驗證的判斷基準。',
        inquiry_roles: '你非常適合擔任時程與品質的把關者，也能負責標準流程維護、實務驗證，以及最終數據與成果的定稿統整。',
        inquiry_habits: '開始一件事前，你習慣先確認明確目標與成熟流程，執行過程中高度專注於精準度與進度，以穩定可靠的表現贏得大家信任。',
        conclusion_and_growth: '你擁有一流的紀律與實證精神。保持對成熟方法的信任，同時多加上一點對流暢表象背後細節的核查，就能展現更深厚的判斷力。',
        keywords: ['實證精神', '紀律執行', '風險控管', '品質把關'],
      },
      en: {
        name: 'Precision Empiricist',
        shortTag: 'Low E × High R',
        englishCode: 'Precision Empiricist',
        introduction: 'You prize solid data, well-structured prior experience, and proven methods—combined with formidable goal direction and execution control. You are the steady anchor that ensures high-quality, dependable results.',
        strengths_and_growth_edges: 'Your discipline and risk management are exceptional. Leveraging mature methods trims wasteful trial-and-error, and your judgments rest on objective evidence. When encountering polished authoritative claims, running one extra source check—and occasionally letting the team test a fresh experiment—makes your rigor unbeatable.',
        information_and_advice_style: 'You favor clear, verified, data-backed guidance that keeps risk low and progress brisk. Asking “does this premise actually hold?” when information sounds overly confident or slick will sharpen your empirical edge even further.',
        peer_collaboration: 'You are the backbone teams count on most, turning loose talk into concrete action and finished work. Leaving a little breathing room for alternative viewpoints rounds out the final decision.',
        knowledge_guidance: 'When coaching or flagging issues, your crisp logic and clear evidence quickly resolve errors and establish reliable, testable standards.',
        inquiry_roles: 'You excel as the guardian of timelines and quality, maintaining standard workflows, conducting verification, and finalizing data and deliverables.',
        inquiry_habits: 'Before starting, you confirm clear goals and proven procedures. During execution, you lock in on accuracy and schedule, earning lasting trust through consistency.',
        conclusion_and_growth: 'You bring first-rate discipline and empirical grounding. Keep trusting proven craft while adding a quick check beneath smooth surfaces for even deeper judgment.',
        keywords: ['Evidence Based', 'Disciplined Execution', 'Risk Control', 'Quality Gate'],
      },
    },
  },
  'E-L_R-M': {
    id: 'E-L_R-M',
    eLevel: 'L',
    rLevel: 'M',
    palette: {
      primary: '#5C6F91',
      primaryDark: '#3E4D69',
      secondary: '#93A8C8',
      surface: '#F1F4F9',
      accent: '#D9A05B',
      hair: '#2E2A2B',
      skin: '#F6CEAE',
      outfit: '#5C6F91',
      prop: '#D9A05B',
    },
    content: {
      'zh-TW': {
        name: '穩健分析師',
        shortTag: '低建構 × 中調控',
        englishCode: 'Steady Analyst',
        introduction: '你腳踏實地、重視客觀資訊的完整度，遇到問題時擅長快速蒐集並比對既有經驗與數據，避免陷入無止盡的猜測，同時具備良好的彈性，能隨著現實需求順暢微調方向。',
        strengths_and_growth_edges: '你吸收與彙整外部資訊的效率很高，能迅速幫大家建立清晰的判斷基準，並懂得善用前人累積的成果前進。在整理各方資料與建議時，練習多分辨哪一份證據更直接，並在有把握時大膽分享自己的延伸看法，你的分析價值會更加放大。',
        information_and_advice_style: '你善於參考背景清楚、論述完整的外部資訊來建立安全感與判斷基礎。在吸收與比對他人說法的過程中，若能多花一點心思挑出其中隱藏的邏輯前提，你的資訊整合力會進一步升級為獨立判讀力。',
        peer_collaboration: '你是身邊可靠的資訊後盾，能快速把龐雜的資料整理得清清楚楚，讓大家的討論很快就能站在共同的事實基礎上往後推進。',
        knowledge_guidance: '與他人對話時，你擅長把查到的客觀資料化為清楚易懂的說明，協助大家用事實而非感覺來解決爭論。',
        inquiry_roles: '你適合負責背景資訊與數據彙整、方案比較與篩選，也能擔任團隊裡的事實查核與資源整理角色。',
        inquiry_habits: '你偏好先建立完整的資訊地圖再著手推進，這讓你總能穩穩地避開盲目摸索，並適時配合整體節奏調整做法。',
        conclusion_and_growth: '在資訊爆炸的時代，懂得去蕪存菁與善用既有知識是極大的優勢。持續信任你的分析力，並練習在資料之上加入自己的觀點與判斷，就能創造更大的影響力。',
        keywords: ['客觀分析', '資訊彙整', '事實基礎', '穩健彈性'],
      },
      en: {
        name: 'Steady Analyst',
        shortTag: 'Low E × Mid R',
        englishCode: 'Steady Analyst',
        introduction: 'Grounded and thorough, you care deeply about objective completeness. When problems arise, you rapidly gather and compare prior findings and data to avoid endless guesswork—while staying flexible enough to fine-tune direction as real-world needs evolve.',
        strengths_and_growth_edges: 'You synthesize external information swiftly, setting a crisp factual baseline and standing on the shoulders of proven work. Practice distinguishing direct evidence from indirect claims—and share your own extended take whenever you feel confident—to amplify your analytical value.',
        information_and_advice_style: 'You draw reassurance and grounding from well-contextualized, cohesive external sources. Spending a moment to surface hidden assumptions inside those sources upgrades your strong synthesis into independent critique.',
        peer_collaboration: 'You are the reliable intelligence backbone of any group, turning sprawling information into crisp summaries so debates immediately move forward on shared facts.',
        knowledge_guidance: 'In conversation, you translate researched facts into plain, digestible explanations—helping groups resolve disagreements with evidence rather than guesswork.',
        inquiry_roles: 'You fit background research, data synthesis, option comparison, fact-checking, and resource curation.',
        inquiry_habits: 'You map out the information landscape before diving in, steering clear of blind wandering while adapting smoothly to the group’s pace.',
        conclusion_and_growth: 'In an age of information overload, separating signal from noise is a tremendous gift. Trust your analytical strength and start layering your own judgment on top of the data.',
        keywords: ['Objective Analysis', 'Fact Baseline', 'Information Synthesis', 'Grounded Flexibility'],
      },
    },
  },
  'E-L_R-L': {
    id: 'E-L_R-L',
    eLevel: 'L',
    rLevel: 'L',
    palette: {
      primary: '#7D6B9E',
      primaryDark: '#564770',
      secondary: '#B1A0CE',
      surface: '#F4F1F8',
      accent: '#E2B15B',
      hair: '#3A3142',
      skin: '#F7D2B3',
      outfit: '#7D6B9E',
      prop: '#E2B15B',
    },
    content: {
      'zh-TW': {
        name: '趨勢探勘者',
        shortTag: '低建構 × 低調控',
        englishCode: 'Trend Scout',
        introduction: '你雙腳穩穩踩在紮實的數據、既有經驗與成熟範例上，雙眼卻保持開放地望向未知的未來。你喜歡順暢地跟隨資訊流探索，擅長從龐雜線索中捕捉值得深入挖掘的新領域。',
        strengths_and_growth_edges: '你善於運用可靠的外部資源降低摸索門檻，同時對未來趨勢保持開放視野，學習與吸收的節奏相當連貫。在瀏覽大量流暢資訊時，可以練習挑出一個最讓自己好奇的細節親自驗證一下，並試著先猜一次背後原因，讓探索變得更立體有感。',
        information_and_advice_style: '你很擅長透過既有資料、範例與別人的經驗快速掌握一個新領域的輪廓。在輕鬆無壓力地吸收資訊之餘，試著偶爾對看似理所當然的說法提出一個小疑問，能自然養出看穿資訊盲點的敏銳度。',
        peer_collaboration: '你喜歡先聽取大家的資料與想法，再安靜地從中找出被忽略的有趣趨勢。記得偶爾把你的觀察分享出來，身邊的人往往會因為你的提醒而發現新大陸。',
        knowledge_guidance: '與他人交流時，你可以從自己看到的實例或數據出發，用客觀且沒有壓力的方式帶出新的討論角度。',
        inquiry_roles: '你適合擔任外部資訊與趨勢情報員，也能負責現象觀察、資料蒐集，以及成熟範例與新工具的發掘。',
        inquiry_habits: '你喜歡先參考清楚的脈絡與既有資訊建立安全感，接著順著興趣連貫地往下探索，在友善且支持度高的環境裡會展現出很好的吸收力。',
        conclusion_and_growth: '立足數據並擁抱未來，是這個時代非常珍貴的姿態。不需要強迫自己立刻成為發號施令的主導者，只要一步步把看見的資訊轉化為自己的小疑問，就能走出獨一無二的探勘之路。',
        keywords: ['趨勢雷達', '範例借鑑', '連貫吸收', '友善探索'],
      },
      en: {
        name: 'Trend Scout',
        shortTag: 'Low E × Low R',
        englishCode: 'Trend Scout',
        introduction: 'Your feet stand firmly on solid data, proven experience, and mature examples, while your eyes scan openly toward the future. You enjoy gliding through information streams, spotting emerging pockets worth exploring more deeply.',
        strengths_and_growth_edges: 'You smartly lean on reliable external resources to lower the barrier to learning while maintaining an open horizon for what comes next. While browsing smooth streams of content, pick one intriguing detail to verify yourself—and venture your own hypothesis first—to make exploration even more vivid.',
        information_and_advice_style: 'You grasp the silhouette of a new field quickly through existing reports, examples, and others’ experience. While absorbing effortlessly, occasionally posing one small question to a seemingly obvious claim builds natural sharp vision for blind spots.',
        peer_collaboration: 'You prefer listening to everyone’s data and thoughts first, then quietly spotting the interesting trend others missed. Share those observations aloud more often—people around you will discover whole new worlds because of them.',
        knowledge_guidance: 'When engaging others, start from real examples or figures you encountered to introduce fresh angles in a calm, zero-pressure way.',
        inquiry_roles: 'You excel as a trend and information scout—observing phenomena, gathering references, and discovering mature benchmarks and useful new tools.',
        inquiry_habits: 'You build comfort from clear context and existing references first, then follow your curiosity fluidly. Warm, supportive environments bring out your remarkable capacity to absorb.',
        conclusion_and_growth: 'Standing on data while welcoming the future is a priceless stance today. You never need to force yourself into barking orders—simply turn one observed clue at a time into your own little question, and you will blaze a scouting path entirely your own.',
        keywords: ['Trend Radar', 'Proven Examples', 'Fluid Learning', 'Open Observation'],
      },
    },
  },
};

export const MATRIX_ROWS: DimensionLevel[] = ['H', 'M', 'L']; // E axis (vertical)
export const MATRIX_COLS: DimensionLevel[] = ['H', 'M', 'L']; // R axis (horizontal)

export function getTypeId(eLevel: DimensionLevel, rLevel: DimensionLevel): TypeId {
  return `E-${eLevel}_R-${rLevel}` as TypeId;
}

export function getLevelFromScore(avg: number): DimensionLevel {
  if (avg >= 3.67) return 'H';
  if (avg >= 2.67) return 'M';
  return 'L';
}
