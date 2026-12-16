import type { Lang } from '../i18n/language';
import type { ServiceId } from './services';

/**
 * PORTFOLIO
 * ---------
 * Every project below is a FICTIONAL CONCEPT created by NEXORA to demonstrate
 * approach and craft. None represents a real client or commercial engagement.
 *
 * When real client work is available, add it with `concept: false` and
 * replace the concept entries. Keep `concept: true` on anything fictional —
 * the UI labels those clearly. Text is provided in English (`en`) and Arabic (`ar`).
 */
export type CategoryId = 'business' | 'ecommerce' | 'landing' | 'uiux' | 'branding';

export const categoryLabels: Record<Lang, Record<CategoryId, string>> = {
  en: { business: 'Business', ecommerce: 'E-commerce', landing: 'Landing Page', uiux: 'UI/UX', branding: 'Branding' },
  ar: { business: 'مواقع الشركات', ecommerce: 'التجارة الإلكترونية', landing: 'صفحات الهبوط', uiux: 'واجهات وتجربة المستخدم', branding: 'الهوية البصرية' },
};
export const categoryOrder: CategoryId[] = ['business', 'ecommerce', 'landing', 'uiux', 'branding'];

/** Which service a project category maps to (used by "Start a similar project"). */
export const categoryService: Record<CategoryId, ServiceId> = {
  business: 'business',
  ecommerce: 'ecommerce',
  landing: 'landing',
  uiux: 'uiux',
  branding: 'branding',
};

type ProjectText = {
  name: string;
  industry: string;
  summary: string;
  brief: string;
  approach: string[];
  designGoals: string[];
};

export type Project = ProjectText & {
  id: string;
  concept: boolean;
  category: CategoryId;
  tech: string[];
  /** Two colours used to render the device previews. */
  palette: [string, string];
  /** Layout style of the generated preview. */
  layout: 'editorial' | 'shop' | 'dashboard' | 'split' | 'brand';
};

type ProjectBase = Omit<Project, keyof ProjectText> & { text: Record<Lang, ProjectText> };

const base: ProjectBase[] = [
  {
    id: 'halden-dunes',
    concept: true,
    category: 'business',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Headless CMS'],
    palette: ['#c08a52', '#1b2236'],
    layout: 'editorial',
    text: {
      en: {
        name: 'Halden Dunes Retreat',
        industry: 'Hospitality',
        summary: 'A calm, image-led website concept for a fictional desert eco-retreat.',
        brief:
          'Imagine a boutique desert retreat that wants its website to feel as quiet and spacious as the stay itself — and to make booking enquiries effortless.',
        approach: [
          'Editorial layouts with generous negative space and slow, deliberate motion.',
          'A warm sand-and-night palette paired with refined serif headlines.',
          'A focused enquiry flow surfaced at natural decision points.',
        ],
        designGoals: ['Communicate tranquillity at first glance', 'Reduce friction in room enquiries', 'Fast loading on mobile networks'],
      },
      ar: {
        name: 'منتجع هالدن ديونز',
        industry: 'الضيافة',
        summary: 'مفهوم لموقع هادئ تقوده الصور لمنتجع صحراوي بيئي خيالي.',
        brief:
          'تخيّل منتجعاً صحراوياً فاخراً يريد أن يكون موقعه بهدوء ورحابة الإقامة نفسها — وأن يجعل طلبات الحجز سهلة تماماً.',
        approach: [
          'تخطيطات تحريرية بمساحات بيضاء واسعة وحركة هادئة ومدروسة.',
          'لوحة ألوان دافئة مستوحاة من الرمال والليل مع عناوين أنيقة.',
          'مسار استفسار مركّز يظهر عند نقاط القرار الطبيعية.',
        ],
        designGoals: ['إيصال الشعور بالسكينة من النظرة الأولى', 'تبسيط طلبات حجز الغرف', 'تحميل سريع على شبكات الجوال'],
      },
    },
  },
  {
    id: 'saffa-atelier',
    concept: true,
    category: 'ecommerce',
    tech: ['Next.js', 'TypeScript', 'Shopify Storefront API', 'Tailwind CSS'],
    palette: ['#d4a5a5', '#2a1f2d'],
    layout: 'shop',
    text: {
      en: {
        name: 'Saffa Atelier',
        industry: 'Fashion & lifestyle',
        summary: 'A storefront concept for a fictional modest-fashion label.',
        brief:
          'A fictional fashion label needs a storefront that feels like a boutique — considered product presentation, simple sizing guidance and a calm checkout.',
        approach: [
          'Large product imagery in a restrained, gallery-like grid.',
          'Collection storytelling woven between product rows.',
          'A three-step checkout with clear progress and order summary.',
        ],
        designGoals: ['Elevate perceived product quality', 'Make size selection confident', 'Keep checkout under three steps'],
      },
      ar: {
        name: 'صفا أتيليه',
        industry: 'الأزياء ونمط الحياة',
        summary: 'مفهوم لمتجر إلكتروني لعلامة أزياء محتشمة خيالية.',
        brief:
          'علامة أزياء خيالية تحتاج إلى متجر يشبه البوتيك — عرض مدروس للمنتجات، وإرشادات مقاسات بسيطة، وإتمام شراء هادئ.',
        approach: [
          'صور منتجات كبيرة في شبكة هادئة تشبه المعرض الفني.',
          'سرد قصة المجموعات بين صفوف المنتجات.',
          'إتمام شراء من ثلاث خطوات مع مؤشر تقدّم وملخص واضح للطلب.',
        ],
        designGoals: ['الارتقاء بالجودة المُدرَكة للمنتجات', 'اختيار المقاس بثقة', 'إتمام الشراء في أقل من ثلاث خطوات'],
      },
    },
  },
  {
    id: 'falaj-analytics',
    concept: true,
    category: 'uiux',
    tech: ['React', 'TypeScript', 'D3', 'Figma design system'],
    palette: ['#22d3ee', '#0b1630'],
    layout: 'dashboard',
    text: {
      en: {
        name: 'Falaj Water Insights',
        industry: 'Utilities & data',
        summary: 'A dashboard concept for monitoring a fictional regional water network.',
        brief:
          'Explore how operators of a fictional water-distribution network could see usage, alerts and maintenance status at a glance.',
        approach: [
          'Information hierarchy that leads with what needs attention now.',
          'A restrained data-visualisation palette with accessible contrast.',
          'A reusable component library for cards, tables and charts.',
        ],
        designGoals: ['Surface alerts within one glance', 'Consistent, scalable components', 'Readable on tablets in the field'],
      },
      ar: {
        name: 'فلج لبيانات المياه',
        industry: 'المرافق والبيانات',
        summary: 'مفهوم للوحة تحكم لمراقبة شبكة مياه إقليمية خيالية.',
        brief:
          'استكشاف كيف يمكن لمشغّلي شبكة توزيع مياه خيالية رؤية الاستهلاك والتنبيهات وحالة الصيانة بنظرة واحدة.',
        approach: [
          'تسلسل معلومات يبدأ بما يحتاج إلى انتباه فوري.',
          'لوحة ألوان هادئة لعرض البيانات بتباين يسهل قراءته.',
          'مكتبة مكوّنات قابلة لإعادة الاستخدام للبطاقات والجداول والرسوم البيانية.',
        ],
        designGoals: ['إظهار التنبيهات بنظرة واحدة', 'مكوّنات متّسقة وقابلة للتوسّع', 'سهولة القراءة على الأجهزة اللوحية ميدانياً'],
      },
    },
  },
  {
    id: 'orbit-launch',
    concept: true,
    category: 'landing',
    tech: ['Astro', 'Tailwind CSS', 'Framer Motion'],
    palette: ['#a3e635', '#0f172a'],
    layout: 'split',
    text: {
      en: {
        name: 'Orbit Fitness App',
        industry: 'Health & fitness',
        summary: 'A launch landing page concept for a fictional fitness-tracking app.',
        brief:
          'A fictional fitness start-up is launching its app and needs a single page that explains the product quickly and drives pre-registrations.',
        approach: [
          'A bold hero with the product shown in context.',
          'Benefit-led sections, each ending in a clear call to action.',
          'A short pre-registration form with instant validation.',
        ],
        designGoals: ['Explain the product in five seconds', 'One primary action per screen', 'Lightweight, fast first paint'],
      },
      ar: {
        name: 'تطبيق أوربت للياقة',
        industry: 'الصحة واللياقة',
        summary: 'مفهوم لصفحة هبوط لإطلاق تطبيق خيالي لتتبّع اللياقة.',
        brief:
          'شركة ناشئة خيالية في مجال اللياقة تطلق تطبيقها وتحتاج إلى صفحة واحدة تشرح المنتج بسرعة وتشجّع على التسجيل المسبق.',
        approach: [
          'واجهة افتتاحية جريئة تعرض المنتج في سياق استخدامه.',
          'أقسام تركّز على الفوائد، ينتهي كل منها بدعوة واضحة لاتخاذ إجراء.',
          'نموذج تسجيل مسبق قصير مع تحقق فوري.',
        ],
        designGoals: ['شرح المنتج في خمس ثوانٍ', 'إجراء رئيسي واحد في كل شاشة', 'صفحة خفيفة وسريعة الظهور'],
      },
    },
  },
  {
    id: 'qasr-legal',
    concept: true,
    category: 'business',
    tech: ['React', 'TypeScript', 'i18n', 'Tailwind CSS', 'Headless CMS'],
    palette: ['#e7d9b9', '#14213d'],
    layout: 'editorial',
    text: {
      en: {
        name: 'Qasr Advisory',
        industry: 'Professional services',
        summary: 'A bilingual-ready corporate website concept for a fictional advisory firm.',
        brief:
          'A fictional advisory firm wants a website that conveys trust and expertise to corporate clients, with room for Arabic and English content.',
        approach: [
          'A sober navy-and-ivory palette with precise typographic rhythm.',
          'Layouts mirrored and tested for right-to-left reading.',
          'Practice-area pages structured for both clients and search engines.',
        ],
        designGoals: ['Project authority and discretion', 'RTL-ready from day one', 'Clear paths to consultation'],
      },
      ar: {
        name: 'قصر للاستشارات',
        industry: 'الخدمات المهنية',
        summary: 'مفهوم لموقع مؤسسي جاهز للّغتين لشركة استشارات خيالية.',
        brief:
          'شركة استشارات خيالية تريد موقعاً ينقل الثقة والخبرة إلى عملائها من الشركات، مع مساحة للمحتوى العربي والإنجليزي.',
        approach: [
          'لوحة ألوان رصينة من الكحلي والعاجي مع إيقاع طباعي دقيق.',
          'تخطيطات معكوسة ومختبرة للقراءة من اليمين إلى اليسار.',
          'صفحات لمجالات الممارسة مُهيكلة للعملاء ومحركات البحث معاً.',
        ],
        designGoals: ['إبراز الرصانة والتحفّظ المهني', 'جاهزية كاملة للعربية من اليوم الأول', 'مسارات واضحة لطلب الاستشارة'],
      },
    },
  },
  {
    id: 'nakhla-brand',
    concept: true,
    category: 'branding',
    tech: ['Figma', 'Illustrator', 'Brand guidelines', 'Web style tiles'],
    palette: ['#e07a3f', '#21160f'],
    layout: 'brand',
    text: {
      en: {
        name: 'Nakhla Roastery',
        industry: 'Food & beverage',
        summary: 'A digital identity concept for a fictional specialty coffee roaster.',
        brief:
          'Explore a digital-first identity for a fictional coffee roaster: mark, palette, type and how it all comes together on web and social.',
        approach: [
          'A simple, geometric mark built for small sizes first.',
          'An earthy palette with one vivid accent for calls to action.',
          'A compact guideline covering web, packaging and social templates.',
        ],
        designGoals: ['Recognisable at favicon size', 'Consistent across web and social', 'Warm but contemporary tone'],
      },
      ar: {
        name: 'محمصة نخلة',
        industry: 'الأغذية والمشروبات',
        summary: 'مفهوم لهوية رقمية لمحمصة قهوة مختصة خيالية.',
        brief:
          'استكشاف هوية رقمية أولاً لمحمصة قهوة خيالية: الرمز، والألوان، والخطوط، وكيف تجتمع كلها على الويب ومواقع التواصل.',
        approach: [
          'رمز هندسي بسيط مصمَّم للأحجام الصغيرة أولاً.',
          'لوحة ألوان ترابية مع لون بارز واحد لأزرار الإجراء.',
          'دليل هوية موجز يغطي الويب والتغليف وقوالب التواصل الاجتماعي.',
        ],
        designGoals: ['سهولة التعرّف حتى بحجم أيقونة المتصفح', 'اتّساق بين الويب ومواقع التواصل', 'طابع دافئ ومعاصر'],
      },
    },
  },
];

export function getProjects(lang: Lang): Project[] {
  return base.map(({ text, ...rest }) => ({ ...rest, ...text[lang] }));
}
