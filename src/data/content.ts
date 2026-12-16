import {
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  MessagesSquare,
  MonitorSmartphone,
  Sparkles,
  Target,
  type LucideIcon,
} from 'lucide-react';
import type { Lang } from '../i18n/language';

type Step = { n: string; title: string; text: string; detail: string; outputs: string[] };

const steps: Record<Lang, Step[]> = {
  en: [
    { n: '01', title: 'Discovery', text: "Understanding the client's business and goals.", detail: 'We listen first — your audience, competitors, ambitions and constraints — and agree on what success looks like.', outputs: ['Kick-off session', 'Goals & audience brief', 'Content inventory'] },
    { n: '02', title: 'Strategy', text: 'Planning the structure and direction.', detail: 'We shape the sitemap, user journeys and messaging hierarchy so every page has a clear purpose.', outputs: ['Sitemap', 'User flows', 'Wireframes'] },
    { n: '03', title: 'Design', text: 'Creating the visual experience.', detail: 'We craft the visual language and high-fidelity screens, reviewing them with you along the way.', outputs: ['Visual direction', 'Responsive UI', 'Interactive prototype'] },
    { n: '04', title: 'Development', text: 'Building and testing the website.', detail: 'We build with clean, modern code, then test across devices, browsers and accessibility checks.', outputs: ['Production build', 'Cross-device QA', 'Performance tuning'] },
    { n: '05', title: 'Launch', text: 'Publishing and delivering the final project.', detail: 'We deploy, connect your domain and analytics, hand over documentation and stay close after launch.', outputs: ['Go-live', 'Handover & training', 'Post-launch support'] },
  ],
  ar: [
    { n: '01', title: 'الاستكشاف', text: 'فهم أعمال العميل وأهدافه.', detail: 'نبدأ بالإصغاء — إلى جمهورك ومنافسيك وطموحاتك وقيودك — ونتفق معاً على معنى النجاح.', outputs: ['جلسة انطلاق', 'موجز الأهداف والجمهور', 'حصر المحتوى'] },
    { n: '02', title: 'الاستراتيجية', text: 'تخطيط الهيكل والتوجّه.', detail: 'نرسم خريطة الموقع ومسارات المستخدم وتسلسل الرسائل، ليكون لكل صفحة هدف واضح.', outputs: ['خريطة الموقع', 'مسارات المستخدم', 'المخططات الهيكلية'] },
    { n: '03', title: 'التصميم', text: 'صناعة التجربة البصرية.', detail: 'نصوغ اللغة البصرية والشاشات عالية الدقة، ونراجعها معك خطوة بخطوة.', outputs: ['التوجّه البصري', 'واجهات متجاوبة', 'نموذج أولي تفاعلي'] },
    { n: '04', title: 'التطوير', text: 'بناء الموقع واختباره.', detail: 'نبني بشيفرة حديثة ونظيفة، ثم نختبر على مختلف الأجهزة والمتصفحات ومعايير سهولة الوصول.', outputs: ['النسخة النهائية', 'اختبار عبر الأجهزة', 'ضبط الأداء'] },
    { n: '05', title: 'الإطلاق', text: 'نشر المشروع النهائي وتسليمه.', detail: 'ننشر الموقع ونربط النطاق والتحليلات ونسلّم الوثائق، ونبقى قريبين بعد الإطلاق.', outputs: ['الإطلاق', 'التسليم والتدريب', 'دعم ما بعد الإطلاق'] },
  ],
};

const reasonIcons: LucideIcon[] = [Sparkles, MonitorSmartphone, Eye, MessagesSquare, Clock, Compass, CheckCircle2, Target];

const reasonText: Record<Lang, Array<{ title: string; text: string }>> = {
  en: [
    { title: 'Modern design', text: 'Contemporary, considered visuals that feel current without chasing trends.' },
    { title: 'Responsive experiences', text: 'Designed and tested for phones, tablets and large screens alike.' },
    { title: 'Attention to detail', text: 'Spacing, type and micro-interactions refined until they feel right.' },
    { title: 'Clear communication', text: 'Plain language, regular updates and one point of contact throughout.' },
    { title: 'Reliable delivery', text: 'Realistic timelines agreed up front — and milestones you can track.' },
    { title: 'Tailored solutions', text: 'No recycled templates. Every project is shaped around your goals.' },
    { title: 'Quality-focused approach', text: 'Performance, accessibility and code quality checked before launch.' },
    { title: 'Goal-driven thinking', text: 'Design decisions tied to what your website needs to achieve.' },
  ],
  ar: [
    { title: 'تصميم عصري', text: 'مرئيات معاصرة ومدروسة تبدو حديثة دون اللهاث خلف الصيحات.' },
    { title: 'تجارب متجاوبة', text: 'مصمّمة ومختبرة للهواتف والأجهزة اللوحية والشاشات الكبيرة على حد سواء.' },
    { title: 'اهتمام بالتفاصيل', text: 'المسافات والخطوط والتفاعلات الدقيقة تُصقل حتى تبدو في مكانها الصحيح.' },
    { title: 'تواصل واضح', text: 'لغة بسيطة، وتحديثات منتظمة، وجهة تواصل واحدة طوال المشروع.' },
    { title: 'تسليم موثوق', text: 'جداول زمنية واقعية نتفق عليها مسبقاً — ومراحل يمكنك متابعتها.' },
    { title: 'حلول مخصّصة', text: 'لا قوالب مكرّرة. كل مشروع يُصاغ حول أهدافك.' },
    { title: 'منهج يركّز على الجودة', text: 'نتحقق من الأداء وسهولة الوصول وجودة الشيفرة قبل الإطلاق.' },
    { title: 'تفكير موجَّه بالأهداف', text: 'قرارات تصميم مرتبطة بما يجب أن يحققه موقعك.' },
  ],
};

const valueText: Record<Lang, Array<{ title: string; text: string }>> = {
  en: [
    { title: 'Clarity', text: 'Simple, purposeful design that communicates instantly.' },
    { title: 'Craft', text: 'Care in every detail — pixel, word and line of code.' },
    { title: 'Honesty', text: 'Transparent scope, timelines and advice. No overpromising.' },
    { title: 'Partnership', text: 'We work with you, not just for you.' },
  ],
  ar: [
    { title: 'الوضوح', text: 'تصميم بسيط وهادف يوصل الرسالة فوراً.' },
    { title: 'الإتقان', text: 'عناية بكل تفصيل — كل بكسل وكلمة وسطر شيفرة.' },
    { title: 'الصدق', text: 'شفافية في النطاق والمواعيد والنصيحة. لا وعود مبالغ فيها.' },
    { title: 'الشراكة', text: 'نعمل معك، لا لأجلك فقط.' },
  ],
};

const faqText: Record<Lang, Array<{ q: string; a: string }>> = {
  en: [
    { q: 'What services does NEXORA offer?', a: 'We design and build websites, landing pages, business websites and e-commerce experiences, along with UI/UX design, digital branding and ongoing website maintenance.' },
    { q: 'How does the project process work?', a: 'Every project follows five stages: Discovery, Strategy, Design, Development and Launch. You review and approve work at each stage, so there are no surprises at the end.' },
    { q: 'How long does a website take?', a: 'It depends on scope. A landing page or small website typically takes 2–3 weeks, a full business website 4–6 weeks, and larger custom projects 6–10 weeks. We confirm a timeline in your proposal.' },
    { q: 'How much does a website cost?', a: 'Every project is quoted individually based on pages, features and content. Share a few details through the project form and we will send a clear, itemised quote — with no obligation.' },
    { q: 'Can I request a custom website?', a: 'Yes — most of our work is custom. If your needs fall outside our packages, choose “Custom project” and we will scope it together with you.' },
    { q: 'Will the website work on mobile?', a: 'Absolutely. Every website is designed mobile-first and tested on phones, tablets and desktops across modern browsers.' },
    { q: 'Can I request changes?', a: 'Yes. Each package includes revision rounds at the design stage, and we agree on how additional changes are handled before work begins.' },
    { q: 'Do you provide maintenance?', a: 'Yes. Every package includes a post-launch support period, and ongoing maintenance — updates, monitoring and improvements — is available afterwards.' },
    { q: 'How can I start a project?', a: 'Fill in the “Start a Project” form or email us directly. We will reply to arrange a short discovery call and outline the next steps.' },
  ],
  ar: [
    { q: 'ما الخدمات التي تقدمها نيكسورا؟', a: 'نصمّم ونطوّر المواقع الإلكترونية وصفحات الهبوط ومواقع الشركات وتجارب التجارة الإلكترونية، إلى جانب تصميم الواجهات وتجربة المستخدم، والهوية الرقمية، والصيانة المستمرة للمواقع.' },
    { q: 'كيف تسير مراحل المشروع؟', a: 'يمر كل مشروع بخمس مراحل: الاستكشاف، والاستراتيجية، والتصميم، والتطوير، والإطلاق. تراجع العمل وتعتمده في كل مرحلة، فلا مفاجآت في النهاية.' },
    { q: 'كم يستغرق تنفيذ الموقع؟', a: 'يعتمد ذلك على النطاق. تستغرق صفحة الهبوط أو الموقع الصغير عادةً من 2 إلى 3 أسابيع، وموقع الشركة المتكامل من 4 إلى 6 أسابيع، والمشاريع المخصّصة الأكبر من 6 إلى 10 أسابيع. نؤكد الجدول الزمني في العرض المقدَّم لك.' },
    { q: 'كم تبلغ تكلفة الموقع؟', a: 'نسعّر كل مشروع على حدة بحسب الصفحات والمزايا والمحتوى. شاركنا بعض التفاصيل عبر نموذج المشروع، وسنرسل إليك عرض سعر واضحاً ومفصّلاً — دون أي التزام.' },
    { q: 'هل يمكنني طلب موقع مخصّص؟', a: 'نعم — معظم أعمالنا مخصّصة. إذا كانت احتياجاتك خارج نطاق باقاتنا، اختر «مشروع مخصّص» وسنحدد نطاقه معك.' },
    { q: 'هل سيعمل الموقع على الجوال؟', a: 'بالتأكيد. نصمّم كل موقع للجوال أولاً، ونختبره على الهواتف والأجهزة اللوحية وأجهزة الحاسوب عبر المتصفحات الحديثة.' },
    { q: 'هل يمكنني طلب تعديلات؟', a: 'نعم. تتضمن كل باقة جولات تعديل في مرحلة التصميم، ونتفق مسبقاً على آلية التعامل مع أي تعديلات إضافية قبل بدء العمل.' },
    { q: 'هل تقدمون خدمات الصيانة؟', a: 'نعم. تتضمن كل باقة فترة دعم بعد الإطلاق، وتتوفر بعدها الصيانة المستمرة — من تحديثات ومراقبة وتحسينات.' },
    { q: 'كيف أبدأ مشروعاً؟', a: 'املأ نموذج «ابدأ مشروعك» أو راسلنا مباشرة عبر البريد الإلكتروني. سنرد عليك لترتيب مكالمة تعارف قصيرة وتوضيح الخطوات التالية.' },
  ],
};

export const getProcessSteps = (lang: Lang) => steps[lang];
export const getReasons = (lang: Lang) => reasonText[lang].map((r, i) => ({ ...r, icon: reasonIcons[i] }));
export const getValues = (lang: Lang) => valueText[lang];
export const getFaqs = (lang: Lang) => faqText[lang];

/**
 * TESTIMONIALS
 * ------------
 * Intentionally empty. Only add genuine reviews from real clients, with their
 * permission. Until then, the site shows a tasteful placeholder.
 * Quotes are shown as written (in the language the client used).
 */
export type Testimonial = { quote: string; name: string; role: string; company?: string };
export const testimonials: Testimonial[] = [];
