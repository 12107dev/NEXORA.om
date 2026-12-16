import { ArrowLeft } from 'lucide-react';
import { site } from '../config/site';
import { Button } from '../components/ui/Button';
import { useLanguage, type Lang } from '../i18n/language';

/**
 * Starter legal copy (English and Arabic) written for a site with no backend,
 * no cookies and optional cookieless analytics. Have both versions reviewed
 * by a qualified adviser before launch, and update the date in src/i18n/ui.ts.
 */
type Section = { h: string; p: string };
const e = site.email;

const privacy: Record<Lang, Section[]> = {
  en: [
    { h: 'Overview', p: `NEXORA ("we", "us") respects your privacy. This policy explains what information is handled when you visit this website or contact us.` },
    { h: 'Information you share with us', p: 'The project inquiry form on this website does not store or transmit your data to our servers. When you submit it, your own email application opens with a pre-filled message. Information is only shared with us if you choose to send that email. We use it solely to respond to your inquiry and to prepare proposals.' },
    { h: 'Analytics', p: 'If enabled, we use privacy-friendly, cookieless analytics that collect aggregated, anonymous usage statistics (such as page views). No personal data is collected, no cookies are set, and your browser’s Do Not Track preference is respected.' },
    { h: 'Cookies and local storage', p: 'This website does not use tracking cookies. Your chosen colour theme and language are stored in your browser’s local storage and never leave your device.' },
    { h: 'Retention and your rights', p: `We keep inquiry emails only as long as needed to respond and manage any resulting project. You may ask us to access, correct or delete your information at any time by emailing ${e}.` },
    { h: 'Third-party links', p: 'This website may link to external sites such as Instagram. Their privacy practices are governed by their own policies.' },
    { h: 'Contact', p: `Questions about this policy can be sent to ${e}. NEXORA is based in Muscat, Sultanate of Oman.` },
  ],
  ar: [
    { h: 'نظرة عامة', p: 'تحترم نيكسورا («نحن») خصوصيتك. توضّح هذه السياسة المعلومات التي يتم التعامل معها عند زيارتك لهذا الموقع أو تواصلك معنا.' },
    { h: 'المعلومات التي تشاركها معنا', p: 'لا يخزّن نموذج طلب المشروع على هذا الموقع بياناتك ولا يرسلها إلى خوادمنا. عند إرساله، يُفتح تطبيق البريد الإلكتروني لديك برسالة مُعدّة مسبقاً، ولا تصلنا أي معلومات إلا إذا اخترت إرسال تلك الرسالة. نستخدم هذه المعلومات فقط للرد على استفسارك وإعداد العروض.' },
    { h: 'التحليلات', p: 'عند تفعيلها، نستخدم أداة تحليلات تحترم الخصوصية ولا تستخدم ملفات تعريف الارتباط، وتجمع إحصاءات استخدام مجمّعة ومجهولة الهوية (مثل عدد مشاهدات الصفحات). لا تُجمع أي بيانات شخصية، ولا تُستخدم ملفات تعريف الارتباط، ويُحترم إعداد «عدم التتبّع» في متصفحك.' },
    { h: 'ملفات تعريف الارتباط والتخزين المحلي', p: 'لا يستخدم هذا الموقع ملفات تعريف ارتباط للتتبّع. يُحفظ اختيارك للمظهر واللغة في التخزين المحلي لمتصفحك، ولا يغادر جهازك أبداً.' },
    { h: 'مدة الاحتفاظ وحقوقك', p: `نحتفظ برسائل الاستفسار فقط للمدة اللازمة للرد عليها وإدارة أي مشروع ينتج عنها. يمكنك أن تطلب منا في أي وقت الاطلاع على معلوماتك أو تصحيحها أو حذفها عبر مراسلة ${e}.` },
    { h: 'روابط الأطراف الثالثة', p: 'قد يحتوي هذا الموقع على روابط لمواقع خارجية مثل إنستغرام، وتخضع ممارسات الخصوصية فيها لسياساتها الخاصة.' },
    { h: 'التواصل', p: `يمكن إرسال الأسئلة المتعلقة بهذه السياسة إلى ${e}. يقع مقر نيكسورا في مسقط، سلطنة عُمان.` },
  ],
};

const terms: Record<Lang, Section[]> = {
  en: [
    { h: 'Acceptance', p: 'By using this website you agree to these terms. If you do not agree, please do not use the site.' },
    { h: 'Use of this website', p: 'The content on this website is provided for general information about our services. You may not copy, reproduce or redistribute it for commercial purposes without our written permission.' },
    { h: 'Concept projects', p: 'Projects labelled “Concept” are self-initiated design explorations using fictional brands. They are not client work and do not represent any real company.' },
    { h: 'Quotes and services', p: 'Package descriptions and timeframes on this website are indicative. Scope, pricing, deliverables and timelines for any engagement are confirmed in a written proposal or agreement, which takes precedence over this website.' },
    { h: 'Intellectual property', p: 'The NEXORA name, emblem and website design are the property of NEXORA. Ownership of work produced for clients is defined in each project agreement.' },
    { h: 'Limitation of liability', p: 'We aim to keep this website accurate and available, but provide it “as is” without warranties. We are not liable for any loss arising from use of this website.' },
    { h: 'Governing law', p: 'These terms are governed by the laws of the Sultanate of Oman.' },
    { h: 'Contact', p: `Questions about these terms can be sent to ${e}.` },
  ],
  ar: [
    { h: 'القبول', p: 'باستخدامك لهذا الموقع فإنك توافق على هذه الشروط. إذا كنت لا توافق عليها، يُرجى عدم استخدام الموقع.' },
    { h: 'استخدام الموقع', p: 'يُقدَّم محتوى هذا الموقع للتعريف العام بخدماتنا. لا يجوز نسخه أو إعادة إنتاجه أو توزيعه لأغراض تجارية دون إذن كتابي منا.' },
    { h: 'المشاريع المفاهيمية', p: 'المشاريع المعلَّمة بـ«مفهوم» هي استكشافات تصميمية بمبادرة ذاتية تستخدم علامات تجارية خيالية، وليست أعمالاً لعملاء ولا تمثل أي شركة حقيقية.' },
    { h: 'العروض والخدمات', p: 'أوصاف الباقات والمدد الزمنية على هذا الموقع استرشادية. يُؤكَّد نطاق أي تعاقد وتسعيره ومخرجاته وجدوله الزمني في عرض أو اتفاقية مكتوبة، وتكون لها الأسبقية على ما ورد في هذا الموقع.' },
    { h: 'الملكية الفكرية', p: 'اسم نيكسورا وشعارها وتصميم هذا الموقع ملك لنيكسورا. وتُحدَّد ملكية الأعمال المنجزة للعملاء في اتفاقية كل مشروع.' },
    { h: 'حدود المسؤولية', p: 'نحرص على أن يكون هذا الموقع دقيقاً ومتاحاً، لكننا نقدّمه «كما هو» دون أي ضمانات، ولا نتحمل المسؤولية عن أي خسارة تنشأ عن استخدامه.' },
    { h: 'القانون الحاكم', p: 'تخضع هذه الشروط لقوانين سلطنة عُمان.' },
    { h: 'التواصل', p: `يمكن إرسال الأسئلة المتعلقة بهذه الشروط إلى ${e}.` },
  ],
};

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { t, lang } = useLanguage();
  const title = kind === 'privacy' ? t.footer.privacy : t.footer.terms;
  const sections = (kind === 'privacy' ? privacy : terms)[lang];

  return (
    <article className="container max-w-3xl pb-20 pt-36">
      <Button href="/" variant="ghost" size="sm" className="-ms-4">
        <ArrowLeft className="h-4 w-4" /> {t.common.backHome}
      </Button>
      <p className="eyebrow mt-10">{t.legal.eyebrow}</p>
      <h1 className="mt-4 text-display-lg font-semibold">{title}</h1>
      <p className="mt-4 text-sm text-muted">
        {t.legal.updated} {t.legal.date}
      </p>
      <div className="mt-12 space-y-10">
        {sections.map((s, i) => (
          <section key={s.h} className="border-t border-line/[0.08] pt-8">
            <h2 className="flex items-baseline gap-3 text-xl font-semibold">
              <span className="text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
              {s.h}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{s.p}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
