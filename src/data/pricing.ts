import type { Lang } from '../i18n/language';

/**
 * PRICING
 * -------
 * Packages are configurable. NEXORA has not published fixed prices, so every
 * plan shows "Request a quote" by default.
 *
 * To display a price, set `price` on the plan in `base`, e.g.
 *   price: { en: { amount: 'From 450', currency: 'OMR' }, ar: { amount: 'ابتداءً من 450', currency: 'ر.ع' } }
 * Any price shown should be a real, approved figure.
 */
type Price = { amount: string; currency: string };
type PlanText = { name: string; tagline: string; idealFor: string; scope: string; timeframe: string; deliverables: string[]; features: string[] };

export type Plan = PlanText & { id: string; featured?: boolean; price: Price | null };

const base: Array<{ id: string; featured?: boolean; price: Record<Lang, Price> | null; text: Record<Lang, PlanText> }> = [
  {
    id: 'starter',
    price: null,
    text: {
      en: {
        name: 'Starter',
        tagline: 'A polished first presence.',
        idealFor: 'New businesses, freelancers and small teams launching online.',
        scope: 'Up to 5 pages or a single landing page',
        timeframe: 'Typically 2–3 weeks',
        deliverables: ['Custom responsive design', 'Website development & launch', 'Basic on-page SEO'],
        features: ['Contact / enquiry form', 'Mobile-first layouts', 'Social media links', '1 round of revisions', '2 weeks post-launch support'],
      },
      ar: {
        name: 'الانطلاقة',
        tagline: 'حضور أول متقن.',
        idealFor: 'الشركات الناشئة والمستقلون والفرق الصغيرة التي تنطلق على الإنترنت.',
        scope: 'حتى 5 صفحات أو صفحة هبوط واحدة',
        timeframe: 'عادةً من 2 إلى 3 أسابيع',
        deliverables: ['تصميم متجاوب مخصّص', 'تطوير الموقع وإطلاقه', 'تهيئة أساسية لمحركات البحث'],
        features: ['نموذج تواصل / استفسار', 'تخطيطات مصمّمة للجوال أولاً', 'روابط مواقع التواصل', 'جولة تعديلات واحدة', 'دعم لمدة أسبوعين بعد الإطلاق'],
      },
    },
  },
  {
    id: 'professional',
    featured: true,
    price: null,
    text: {
      en: {
        name: 'Professional',
        tagline: 'For growing businesses.',
        idealFor: 'Established companies that need a complete, credible website.',
        scope: 'Up to 12 pages with CMS',
        timeframe: 'Typically 4–6 weeks',
        deliverables: ['Discovery & sitemap', 'UI design system', 'CMS-powered development', 'SEO & analytics setup'],
        features: ['Editable content (CMS)', 'Bilingual-ready layouts', 'Performance optimisation', '2 rounds of revisions', '1 month post-launch support'],
      },
      ar: {
        name: 'الاحترافية',
        tagline: 'للشركات النامية.',
        idealFor: 'الشركات القائمة التي تحتاج إلى موقع متكامل وموثوق.',
        scope: 'حتى 12 صفحة مع نظام إدارة محتوى',
        timeframe: 'عادةً من 4 إلى 6 أسابيع',
        deliverables: ['جلسة استكشاف وخريطة الموقع', 'نظام تصميم للواجهات', 'تطوير بنظام إدارة المحتوى', 'إعداد تحسين محركات البحث والتحليلات'],
        features: ['محتوى قابل للتعديل', 'تخطيطات جاهزة للّغتين', 'تحسين الأداء', 'جولتا تعديلات', 'دعم لمدة شهر بعد الإطلاق'],
      },
    },
  },
  {
    id: 'premium',
    price: null,
    text: {
      en: {
        name: 'Premium',
        tagline: 'A flagship digital experience.',
        idealFor: 'Brands that want a distinctive, high-impact flagship site.',
        scope: 'Custom scope, advanced features',
        timeframe: 'Typically 6–10 weeks',
        deliverables: ['Strategy & UX research', 'Bespoke art direction', 'Advanced interactions', 'Integrations (e.g. e-commerce, booking)'],
        features: ['Brand refinement', 'Custom animations', 'Accessibility review', '3 rounds of revisions', '3 months post-launch support'],
      },
      ar: {
        name: 'المتميّزة',
        tagline: 'تجربة رقمية رائدة.',
        idealFor: 'العلامات التي تريد موقعاً رائداً مميزاً وعالي التأثير.',
        scope: 'نطاق مخصّص ومزايا متقدمة',
        timeframe: 'عادةً من 6 إلى 10 أسابيع',
        deliverables: ['استراتيجية وبحث تجربة المستخدم', 'توجيه فني مخصّص', 'تفاعلات متقدمة', 'تكاملات (مثل المتاجر والحجوزات)'],
        features: ['تحسين الهوية', 'حركات مخصّصة', 'مراجعة سهولة الوصول', '3 جولات تعديلات', 'دعم لمدة 3 أشهر بعد الإطلاق'],
      },
    },
  },
];

export function getPlans(lang: Lang): Plan[] {
  return base.map(({ text, price, ...rest }) => ({ ...rest, price: price ? price[lang] : null, ...text[lang] }));
}
