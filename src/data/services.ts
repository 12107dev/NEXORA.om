import { Building2, Code, Gem, Layers, PenTool, Rocket, ShoppingBag, Wrench, type LucideIcon } from 'lucide-react';
import type { Lang } from '../i18n/language';

export type ServiceId =
  | 'design'
  | 'development'
  | 'uiux'
  | 'landing'
  | 'business'
  | 'ecommerce'
  | 'branding'
  | 'maintenance';
/** @deprecated alias kept for the visuals component */
export type ServiceVisualKind = ServiceId;

type ServiceText = { title: string; short: string; description: string; features: string[]; idealFor: string };
export type Service = ServiceText & { id: ServiceId; icon: LucideIcon };

const icons: Record<ServiceId, LucideIcon> = {
  design: PenTool,
  development: Code,
  uiux: Layers,
  landing: Rocket,
  business: Building2,
  ecommerce: ShoppingBag,
  branding: Gem,
  maintenance: Wrench,
};

const order: ServiceId[] = ['design', 'development', 'uiux', 'landing', 'business', 'ecommerce', 'branding', 'maintenance'];

const text: Record<Lang, Record<ServiceId, ServiceText>> = {
  en: {
    design: {
      title: 'Website Design',
      short: 'Modern, responsive, visually distinctive websites.',
      description:
        'Bespoke visual design that gives your brand a clear, confident presence online — composed for every screen size and shaped around how your audience actually reads and decides.',
      features: ['Custom art direction', 'Responsive layouts', 'Typography & colour systems', 'Interactive prototypes'],
      idealFor: 'Brands that want to look as good online as they are in person.',
    },
    development: {
      title: 'Website Development',
      short: 'Fast, functional, scalable websites.',
      description:
        'Clean, modern front-end engineering with performance and accessibility built in from the first commit — so your site loads quickly, ranks well and is easy to grow.',
      features: ['Modern frameworks', 'Performance optimisation', 'SEO-ready structure', 'CMS integration'],
      idealFor: 'Teams that need a dependable, maintainable website foundation.',
    },
    uiux: {
      title: 'UI/UX Design',
      short: 'User-focused digital interfaces and experiences.',
      description:
        'Research-informed interface design for websites, dashboards and web apps — clear user flows, consistent components and interfaces that feel effortless to use.',
      features: ['User flows & wireframes', 'Design systems', 'Usability review', 'High-fidelity UI'],
      idealFor: 'Products and platforms where usability drives results.',
    },
    landing: {
      title: 'Landing Pages',
      short: 'Conversion-focused pages for products and campaigns.',
      description:
        'Focused single pages built around one goal — a launch, a campaign, a sign-up — with persuasive structure, sharp messaging hierarchy and fast load times.',
      features: ['Conversion-led structure', 'Campaign-ready delivery', 'Lead capture forms', 'Analytics setup'],
      idealFor: 'Product launches, events and marketing campaigns.',
    },
    business: {
      title: 'Business Websites',
      short: 'Professional websites for companies and organisations.',
      description:
        'Multi-page corporate websites that present your services, team and credibility with clarity — structured for both decision-makers and search engines.',
      features: ['Multi-page architecture', 'Service & team pages', 'Bilingual-ready layouts', 'Contact & enquiry flows'],
      idealFor: 'Companies, firms and organisations establishing credibility.',
    },
    ecommerce: {
      title: 'E-commerce',
      short: 'Online storefront concepts and digital shopping experiences.',
      description:
        'Storefront design and shopping experiences that make browsing feel considered and checkout feel simple — from product pages to cart flows.',
      features: ['Storefront & product design', 'Cart & checkout UX', 'Catalogue structure', 'Platform integration'],
      idealFor: 'Retailers and brands selling online.',
    },
    branding: {
      title: 'Branding',
      short: 'Digital identity, visual consistency, and brand presentation.',
      description:
        'Digital-first identity work — logo refinement, colour, type and usage guidelines — so your brand looks consistent and intentional everywhere it appears.',
      features: ['Logo & mark refinement', 'Colour & type palettes', 'Brand guidelines', 'Social & digital assets'],
      idealFor: 'New ventures and brands ready for a refresh.',
    },
    maintenance: {
      title: 'Website Maintenance',
      short: 'Updates, improvements, and ongoing website support.',
      description:
        'Ongoing care for your website — content updates, performance checks, security patches and thoughtful improvements over time.',
      features: ['Content updates', 'Performance monitoring', 'Security updates', 'Continuous improvements'],
      idealFor: 'Businesses that want their website kept sharp, without the overhead.',
    },
  },
  ar: {
    design: {
      title: 'تصميم المواقع',
      short: 'مواقع حديثة ومتجاوبة ومميزة بصرياً.',
      description:
        'تصميم بصري مخصّص يمنح علامتك حضوراً واضحاً وواثقاً على الإنترنت — مُعدّ لكل أحجام الشاشات، ومبني على الطريقة التي يقرأ بها جمهورك ويتخذ قراراته.',
      features: ['توجيه فني مخصّص', 'تخطيطات متجاوبة', 'أنظمة الخطوط والألوان', 'نماذج أولية تفاعلية'],
      idealFor: 'العلامات التي تريد أن تبدو على الإنترنت بالتميّز نفسه الذي تتمتع به في الواقع.',
    },
    development: {
      title: 'تطوير المواقع',
      short: 'مواقع سريعة وعملية وقابلة للتوسّع.',
      description:
        'برمجة واجهات حديثة ونظيفة، مع مراعاة الأداء وسهولة الوصول منذ السطر الأول — ليُحمَّل موقعك بسرعة، ويحتل مراتب جيدة، وينمو بسهولة.',
      features: ['أطر عمل حديثة', 'تحسين الأداء', 'بنية جاهزة لمحركات البحث', 'ربط بنظام إدارة المحتوى'],
      idealFor: 'الفرق التي تحتاج إلى أساس موثوق لموقع سهل الصيانة.',
    },
    uiux: {
      title: 'تصميم واجهات وتجربة المستخدم',
      short: 'واجهات وتجارب رقمية محورها المستخدم.',
      description:
        'تصميم واجهات قائم على البحث للمواقع ولوحات التحكم وتطبيقات الويب — مسارات استخدام واضحة، ومكوّنات متّسقة، وواجهات سهلة الاستخدام.',
      features: ['مسارات المستخدم والمخططات', 'أنظمة التصميم', 'تقييم سهولة الاستخدام', 'واجهات عالية الدقة'],
      idealFor: 'المنتجات والمنصات التي تعتمد نتائجها على سهولة الاستخدام.',
    },
    landing: {
      title: 'صفحات الهبوط',
      short: 'صفحات تركّز على التحويل للمنتجات والحملات.',
      description:
        'صفحات مستقلة مبنية حول هدف واحد — إطلاق أو حملة أو تسجيل — بهيكل مُقنع، وتسلسل رسائل واضح، وسرعة تحميل عالية.',
      features: ['هيكل يركّز على التحويل', 'تسليم جاهز للحملات', 'نماذج جمع العملاء المحتملين', 'إعداد التحليلات'],
      idealFor: 'إطلاق المنتجات والفعاليات والحملات التسويقية.',
    },
    business: {
      title: 'مواقع الشركات',
      short: 'مواقع احترافية للشركات والمؤسسات.',
      description:
        'مواقع مؤسسية متعددة الصفحات تعرض خدماتك وفريقك ومصداقيتك بوضوح — بهيكل يخدم صنّاع القرار ومحركات البحث معاً.',
      features: ['بنية متعددة الصفحات', 'صفحات الخدمات والفريق', 'تخطيطات جاهزة للّغتين', 'مسارات التواصل والاستفسار'],
      idealFor: 'الشركات والمكاتب والمؤسسات التي تبني مصداقيتها.',
    },
    ecommerce: {
      title: 'التجارة الإلكترونية',
      short: 'متاجر إلكترونية وتجارب تسوّق رقمية.',
      description:
        'تصميم واجهات المتاجر وتجارب التسوق بحيث يكون التصفح مدروساً وإتمام الشراء بسيطاً — من صفحات المنتجات إلى سلة التسوق.',
      features: ['تصميم المتجر والمنتجات', 'تجربة السلة والدفع', 'هيكلة الكتالوج', 'الربط بالمنصات'],
      idealFor: 'تجّار التجزئة والعلامات التي تبيع عبر الإنترنت.',
    },
    branding: {
      title: 'الهوية البصرية',
      short: 'هوية رقمية واتّساق بصري وحضور متقن للعلامة.',
      description:
        'هوية مصمّمة للعالم الرقمي أولاً — تحسين الشعار والألوان والخطوط وإرشادات الاستخدام — لتبدو علامتك متّسقة ومدروسة أينما ظهرت.',
      features: ['تحسين الشعار والرمز', 'لوحات الألوان والخطوط', 'دليل الهوية', 'أصول رقمية ولمواقع التواصل'],
      idealFor: 'المشاريع الجديدة والعلامات المستعدة للتجديد.',
    },
    maintenance: {
      title: 'صيانة المواقع',
      short: 'تحديثات وتحسينات ودعم مستمر لموقعك.',
      description:
        'رعاية مستمرة لموقعك — تحديث المحتوى، وفحص الأداء، والتحديثات الأمنية، وتحسينات مدروسة بمرور الوقت.',
      features: ['تحديث المحتوى', 'مراقبة الأداء', 'التحديثات الأمنية', 'تحسينات مستمرة'],
      idealFor: 'الشركات التي تريد موقعاً متجدداً دائماً دون أعباء إضافية.',
    },
  },
};

export function getServices(lang: Lang): Service[] {
  return order.map((id) => ({ id, icon: icons[id], ...text[lang][id] }));
}

export function serviceTitle(id: string, lang: Lang): string | undefined {
  return (text[lang] as Record<string, ServiceText>)[id]?.title;
}
