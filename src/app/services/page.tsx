import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  Check,
  ChevronRight,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  UsersRound,
} from 'lucide-react';
import FAQ, { type FaqItem } from '@/components/FAQ';
import ContactForm from '@/components/ContactForm';
import { buildPublicPageMetadata } from '@/lib/seo/page-metadata';
import { buildServicesHubJsonLd, serializeJsonLd } from '@/lib/seo/service-schema';

export const metadata: Metadata = buildPublicPageMetadata({
  path: '/services',
  title: 'บริการของดีถาวรการบัญชี | รับทำบัญชี ยื่นภาษี ตรวจสอบบัญชี CPA จดบริษัท และเงินเดือน',
  description:
    'รวมบริการของบริษัท ดีถาวรการบัญชี จำกัด ครบทั้ง 4 หมวดหลักและ 16 บริการย่อย: ทำบัญชีและยื่นภาษี ตรวจสอบบัญชีโดย CPA จดทะเบียนธุรกิจ และงานบุคคลกับเงินเดือน เริ่มต้น 1,500 บาท/เดือน',
});

interface StageGuideItem {
  title: string;
  description: string;
  icon: typeof Building2;
  links: Array<{ label: string; href: string }>;
}

interface PillarCardItem {
  id: string;
  tag: string;
  icon: typeof Calculator;
  title: string;
  description: string;
  price: string;
  tone: 'feature' | 'light' | 'soft';
  href: string;
  twoColumnSubLinks?: boolean;
  subLinks?: Array<{ label: string; href: string }>;
  points?: string[];
}

interface ScopeMatrixRow {
  pillar: string;
  pillarHref: string;
  summary: string;
  fee: string;
}

const STAGE_GUIDES: StageGuideItem[] = [
  {
    title: 'กำลังเปิดบริษัทใหม่',
    description:
      'วางโครงสร้างทุนจดทะเบียนและผู้ถือหุ้น จดตั้งนิติบุคคลผ่าน DBD Biz Regist และเตรียมระบบบัญชีก่อนเริ่มมีรายได้',
    icon: Building2,
    links: [
      { label: 'รับจดทะเบียนบริษัท', href: '/services/company-registration' },
      { label: 'รับทำบัญชีรายเดือน', href: '/services/monthly-accounting' },
      { label: 'รับจดทะเบียน VAT', href: '/services/vat-registration' },
    ],
  },
  {
    title: 'บริษัทและ หจก. ที่เปิดอยู่แล้ว',
    description:
      'มีเอกสารซื้อขายและค่าใช้จ่ายทุกเดือน ต้องการทีมงานยื่นภาษีตรงรอบ ปิดงบประจำปี และตรวจรับรองงบโดย CPA',
    icon: Calculator,
    links: [
      { label: 'รับทำบัญชีรายเดือน', href: '/services/monthly-accounting' },
      { label: 'บริการยื่นภาษี', href: '/services/tax-filing' },
      { label: 'จัดทำงบประจำปี', href: '/services/annual-financial-statements' },
      { label: 'ตรวจสอบบัญชีโดย CPA', href: '/services/audit' },
    ],
  },
  {
    title: 'ร้านค้าออนไลน์และฟรีแลนซ์',
    description:
      'ยอดขายเติบโตใกล้เกณฑ์ 1.8 ล้านบาทต่อปี อยากเทียบความคุ้มค่าระหว่างบุคคลธรรมดากับนิติบุคคลและวางแผนภาษีให้ถูกต้อง',
    icon: TrendingUp,
    links: [
      { label: 'ที่ปรึกษาภาษีธุรกิจ', href: '/services/tax-consulting' },
      { label: 'รับจดทะเบียนบริษัท', href: '/services/company-registration' },
      { label: 'รับจดทะเบียน VAT', href: '/services/vat-registration' },
    ],
  },
  {
    title: 'ย้ายสำนักงานบัญชีหรือขยายทีม',
    description:
      'ต้องการเปลี่ยนผู้ดูแลบัญชีระหว่างปี อัปเดตข้อมูลทะเบียนบริษัท หรือเริ่มวางระบบเงินเดือนและประกันสังคมให้พนักงานประจำ',
    icon: UsersRound,
    links: [
      { label: 'ทำบัญชีและภาษีครบวงจร', href: '/services/accounting-tax' },
      { label: 'แก้ไขข้อมูลบริษัท', href: '/services/company-amendment' },
      { label: 'รับทำเงินเดือน', href: '/services/payroll-outsourcing' },
      { label: 'วางระบบงานบุคคล', href: '/services/hr-system' },
    ],
  },
];

const PILLAR_CARDS: PillarCardItem[] = [
  {
    id: 'accounting-tax',
    tag: 'Accounting & Tax',
    icon: Calculator,
    title: 'งานบัญชีและภาษีครบวงจร',
    description:
      'ดูแลเอกสารรายรับ–รายจ่าย กระทบยอดธนาคาร ยื่นแบบภาษีทุกประเภทให้ตรงรอบ ปิดงบส่ง DBD พร้อมวางโครงสร้างภาษีระยะยาวให้กิจการและผู้บริหาร',
    price: 'เริ่มต้น 1,500 บาท/เดือน',
    tone: 'feature',
    href: '/services/accounting-tax',
    twoColumnSubLinks: true,
    subLinks: [
      { label: 'รับทำบัญชีรายเดือน', href: '/services/monthly-accounting' },
      { label: 'จัดทำงบการเงินประจำปี', href: '/services/annual-financial-statements' },
      { label: 'บริการยื่นภาษี', href: '/services/tax-filing' },
      { label: 'ที่ปรึกษาและวางแผนภาษี', href: '/services/tax-consulting' },
      { label: 'วางแผนมรดกและส่งต่อทรัพย์สิน', href: '/services/wealth-transfer' },
    ],
  },
  {
    id: 'audit',
    tag: 'Audit & Assurance',
    icon: FileCheck2,
    title: 'รับตรวจสอบบัญชีโดย CPA',
    description:
      'ออกรายงานผู้สอบบัญชีรับอนุญาต (CPA) ภายใต้มาตรฐานการสอบบัญชี TSA พร้อมสอบทานจุดเสี่ยงเพื่อให้งบการเงินน่าเชื่อถือสำหรับยื่น DBD ธนาคาร และนักลงทุน',
    points: [
      'รับตรวจรับรองงบทั้งบริษัทจำกัดและห้างหุ้นส่วนนิติบุคคล',
      'ทบทวนระบบควบคุมภายในและชี้ข้อสังเกตสำคัญทางบัญชี',
      'ประสานงานผู้ทำบัญชีโดยตรงเพื่อลดงานแก้ไขปลายปี',
    ],
    price: 'ประเมินตามขนาดกิจการ',
    tone: 'light',
    href: '/services/audit',
  },
  {
    id: 'business-registration',
    tag: 'Business Registration',
    icon: Building2,
    title: 'งานทะเบียนธุรกิจและนิติบุคคล',
    description:
      'ยื่นจดจัดตั้งผ่านระบบ DBD Biz Regist เข้าสู่ระบบภาษีมูลค่าเพิ่ม แก้ไขรายการทะเบียนสำคัญ และยื่นคุ้มครองเครื่องหมายการค้าครบทุกขั้นตอน',
    price: 'เริ่มต้น 1,500 บาท',
    tone: 'light',
    href: '/services/business-registration',
    subLinks: [
      { label: 'รับจดทะเบียนบริษัทและ หจก.', href: '/services/company-registration' },
      { label: 'รับจดทะเบียน VAT', href: '/services/vat-registration' },
      { label: 'แก้ไขเปลี่ยนแปลงข้อมูลบริษัท', href: '/services/company-amendment' },
      { label: 'จดทะเบียนเครื่องหมายการค้า', href: '/services/trademark-registration' },
    ],
  },
  {
    id: 'hr-payroll',
    tag: 'HR & Payroll',
    icon: UsersRound,
    title: 'งานเงินเดือนและทรัพยากรบุคคล',
    description:
      'คำนวณเงินเดือน สลิป ภ.ง.ด.1 และประกันสังคมตรงกำหนดทุกเดือน ควบคู่การวางระบบ HR เอกสารชาวต่างชาติ การสรรหา และสวัสดิการพนักงานเพื่อรักษากำลังคนสำคัญ',
    price: 'ประเมินตามจำนวนพนักงาน',
    tone: 'soft',
    href: '/services/hr-payroll',
    twoColumnSubLinks: true,
    subLinks: [
      { label: 'รับทำเงินเดือนและประกันสังคม', href: '/services/payroll-outsourcing' },
      { label: 'วางระบบงานบุคคล (HR System)', href: '/services/hr-system' },
      { label: 'Visa & Work Permit', href: '/services/visa-work-permit' },
      { label: 'สรรหาบุคลากร', href: '/services/recruitment' },
      { label: 'กองทุนสำรองเลี้ยงชีพ (PVD)', href: '/services/provident-fund' },
      { label: 'ประกันกลุ่มพนักงาน', href: '/services/group-insurance' },
      { label: 'ประกัน Keyman องค์กร', href: '/services/keyman-insurance' },
    ],
  },
];

const SCOPE_MATRIX_ROWS: ScopeMatrixRow[] = [
  {
    pillar: 'ทำบัญชีและภาษี',
    pillarHref: '/services/accounting-tax',
    summary:
      'สำหรับบริษัท หจก. SME ร้านค้าออนไลน์ และฟรีแลนซ์ — ลงบัญชีตามมาตรฐาน TFRS for NPAEs ยื่น ภ.พ.30 และ ภ.ง.ด. ปิดงบปี พร้อมคืนใบเสร็จสรรพากรตัวจริงทุกเดือน',
    fee: 'เริ่มต้น 1,500 บาท/เดือน',
  },
  {
    pillar: 'ตรวจสอบบัญชีโดย CPA',
    pillarHref: '/services/audit',
    summary:
      'สำหรับนิติบุคคลที่ต้องปิดและนำส่งงบการเงินประจำปี — ตรวจรับรองตามมาตรฐาน TSA ออกรายงานผู้สอบบัญชี CPA และประเมินระบบควบคุมภายใน',
    fee: 'ประเมินตามขนาดกิจการ',
  },
  {
    pillar: 'จดทะเบียนธุรกิจ',
    pillarHref: '/services/business-registration',
    summary:
      'สำหรับผู้ก่อตั้งกิจการใหม่หรือปรับโครงสร้างนิติบุคคล — จดตั้งบริษัท/หจก. ผ่าน DBD Biz Regist จด VAT แก้ไขข้อมูลบริษัท และเครื่องหมายการค้า',
    fee: 'เริ่มต้น 1,500 บาท*',
  },
  {
    pillar: 'งานบุคคลและเงินเดือน',
    pillarHref: '/services/hr-payroll',
    summary:
      'สำหรับองค์กรที่มีพนักงานประจำหรือทีมงานต่างชาติ — Payroll ประกันสังคม วางระบบ HR สรรหา Visa/Work Permit กองทุนสำรองเลี้ยงชีพ ประกันกลุ่ม และ Keyman',
    fee: 'ประเมินตามจำนวนพนักงาน',
  },
];

const SERVICES_HUB_FAQS: FaqItem[] = [
  {
    q: 'สามารถเลือกใช้เฉพาะบางบริการได้หรือไม่ หรือจำเป็นต้องเหมารวมทุกหมวด?',
    a: 'เลือกใช้เฉพาะบริการที่จำเป็นได้เลยครับ เช่น จ้างเฉพาะจดทะเบียนบริษัท จ้างเฉพาะตรวจสอบบัญชีประจำปีโดย CPA หรือจ้างเฉพาะทำเงินเดือนและประกันสังคม หากในอนาคตธุรกิจขยายตัวก็สามารถเพิ่มบริการอื่นเข้ามาให้ทีมเดียวดูแลต่อเนื่องได้ทันที',
  },
  {
    q: 'งานทำบัญชีรายเดือนกับงานตรวจสอบบัญชีโดย CPA ต่างกันอย่างไร?',
    a: 'งานทำบัญชีรายเดือนคือการจัดเตรียมและบันทึกเอกสารรายรับ–รายจ่าย ยื่นภาษีประจำเดือน และปิดร่างงบการเงินตามมาตรฐานบัญชี ส่วนงานตรวจสอบบัญชีคือการตรวจพิสูจน์และรับรองงบการเงินประจำปีโดยผู้สอบบัญชีรับอนุญาต (CPA) ที่มีความเป็นอิสระตามกฎหมายก่อนนำส่ง DBD และกรมสรรพากร',
  },
  {
    q: 'ถ้ายังไม่รู้ว่าธุรกิจตัวเองควรเริ่มจากบริการไหน ปรึกษาได้อย่างไร?',
    a: 'แจ้งข้อมูลสั้นๆ ทางโทรศัพท์ 099-149-5656 / 091-941-5656, LINE หรือแบบฟอร์มด้านล่าง ว่าดำเนินกิจการรูปแบบไหน มีพนักงานกี่คน จด VAT แล้วหรือยัง และมีเอกสารประมาณกี่ใบต่อเดือน ทีมงานจะช่วยคัดบริการที่จำเป็นจริงให้โดยไม่มีค่าปรึกษาเบื้องต้น',
  },
  {
    q: 'ธุรกิจที่เปิดใหม่และยังไม่มีรายได้ ต้องใช้บริการบัญชีและตรวจสอบบัญชีหรือไม่?',
    a: 'ต้องครับ ตราบใดที่นิติบุคคลยังไม่จดทะเบียนเลิกกิจการ กฎหมายกำหนดให้ต้องจัดทำบัญชี ปิดงบการเงินประจำปี ให้ผู้สอบบัญชีรับอนุญาตตรวจสอบ และนำส่งงบการเงินต่อ DBD พร้อมยื่นแบบ ภ.ง.ด.50 ทุกปี โดยสามารถเลือกแพ็กเกจขนาดเล็กสำหรับกิจการที่ไม่มีรายการเคลื่อนไหวหรือเอกสารน้อยได้',
  },
  {
    q: 'ใช้บริการหลายหมวดพร้อมกัน เช่น ทำบัญชีรายเดือน + Payroll + ปิดงบปี มีขั้นตอนประสานงานอย่างไร?',
    a: 'ข้อมูลเงินเดือน ภาษีหัก ณ ที่จ่าย และประกันสังคมจะเชื่อมโยงเข้ากับการบันทึกบัญชีรายเดือนและงบการเงินประจำปีโดยอัตโนมัติ ช่วยลดความคลาดเคลื่อนของตัวเลขระหว่างแบบ ภ.ง.ด.1 กับงบกำไรขาดทุน และลดเวลาที่เจ้าของกิจการต้องส่งเอกสารซ้ำหลายรอบให้กับคนละสำนักงาน',
  },
];

export default function ServicesOverviewPage() {
  const { breadcrumbJsonLd, collectionPageJsonLd } = buildServicesHubJsonLd();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SERVICES_HUB_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      {/* 1. Native Silo Hero */}
      <section className="page-hero">
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">หน้าแรก</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">บริการทั้งหมด</span>
          </nav>

          <div className="silo-hero__grid">
            <div className="silo-hero__copy">
              <p className="page-hero__kicker">บริการครบวงจรสำหรับธุรกิจและฟรีแลนซ์</p>
              <h1>บริการของดีถาวรการบัญชี</h1>
              <p className="page-hero__lead">
                รวมงานหลักทั้ง 4 หมวดและ 16 บริการย่อยเฉพาะทาง ตั้งแต่จดจัดตั้งนิติบุคคล ทำบัญชีและยื่นภาษีรายเดือน ตรวจสอบงบประจำปีโดยผู้สอบบัญชีรับอนุญาต (CPA) ไปจนถึงระบบเงินเดือนและงานบุคคล เลือกใช้เฉพาะงานที่จำเป็นหรือให้ทีมเดียวดูแลต่อเนื่องได้
              </p>

              <div className="page-hero__actions">
                <Link href="#contact" className="btn btn-primary btn-large">
                  ขอใบเสนอราคา <ArrowRight aria-hidden="true" />
                </Link>
                <a
                  href="https://line.me/ti/p/DliAyJfUXd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light btn-large"
                >
                  <MessageCircle aria-hidden="true" /> แอด LINE ปรึกษาก่อน
                </a>
              </div>
            </div>

            <div className="silo-hero__card">
              <span className="silo-hero__card-label">อัตราค่าบริการเริ่มต้น</span>
              <div className="silo-hero__price">
                <strong>1,500</strong>
                <span>บาท / เดือน</span>
              </div>
              <p className="silo-hero__card-note">
                เลือกใช้เฉพาะงานที่จำเป็นหรือให้ดูแลครบทั้ง 4 หมวด ประเมินจากปริมาณเอกสารจริงและแจ้งเป็นตัวเลขก่อนเริ่มงานทุกครั้ง
              </p>
              <div className="silo-hero__trust">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>คืนใบเสร็จตัวจริงจากกรมสรรพากรทุกเดือน</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hairline Stage Guide (.ma-for native pattern) */}
      <section className="section ma-for" id="stage-guide">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">เริ่มจากตรงไหนดี</p>
              <h2>เลือกบริการให้ตรงกับระยะของธุรกิจ</h2>
            </div>
            <p className="silo-subservices__lead">
              แต่ละช่วงวัยของกิจการมีหน้าที่ทางบัญชีและภาษีต่างกัน ดูรายการบริการที่แนะนำตามสถานการณ์ปัจจุบันแล้วกดเข้าอ่านรายละเอียดได้ทันที
            </p>
          </div>

          <div className="ma-for__grid">
            {STAGE_GUIDES.map((stage) => {
              const Icon = stage.icon;
              return (
                <article className="ma-for__item" key={stage.title}>
                  <span className="ma-for__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                  <ul className="svc-hub-links">
                    {stage.links.map((item) => (
                      <li key={`${stage.title}-${item.href}`}>
                        <Link href={item.href}>
                          <span>{item.label}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Native 7+5 / 5+7 Bento Service Showcase (.services__grid) */}
      <section className="section services" id="catalog">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">4 หมวดหลัก · 16 บริการย่อย</p>
              <h2>ขอบเขตบริการทั้งหมดของดีถาวร</h2>
            </div>
            <div className="services__heading-copy">
              <p>
                คลิกเลือกแต่ละหมวดหรือบริการย่อยเพื่อตรวจดูขอบเขตงาน เอกสารที่ต้องเตรียม และคำถามเฉพาะทางก่อนตัดสินใจ{' '}
                <Link href="/pricing" className="services__inline-link">
                  ดูรายละเอียดอัตราค่าบริการ
                </Link>
              </p>
            </div>
          </div>

          <div className="services__grid">
            {PILLAR_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article className={`service-card service-card--${card.tone}`} key={card.id}>
                  <div className="service-card__top">
                    <span className="service-card__icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <div className="service-card__meta">
                      <span className="service-card__tag">{card.tag}</span>
                      <span className="service-card__price">{card.price}</span>
                    </div>
                  </div>

                  <h3>{card.title}</h3>
                  <p className="service-card__description">{card.description}</p>

                  {card.subLinks && card.subLinks.length > 0 && (
                    <ul
                      className={`service-card__sublinks${
                        card.twoColumnSubLinks ? ' service-card__sublinks--cols' : ''
                      }`}
                      aria-label={`บริการย่อยในหมวด${card.title}`}
                    >
                      {card.subLinks.map((sub) => (
                        <li key={sub.href}>
                          <Link href={sub.href} className="service-card__sublink">
                            <span>{sub.label}</span>
                            <ArrowRight aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}

                  {card.points && card.points.length > 0 && (
                    <ul className="service-card__points">
                      {card.points.map((point) => (
                        <li key={point}>
                          <Check aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link href={card.href} className="service-card__cta">
                    ดูรายละเอียดหมวดนี้ <ArrowRight aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Deep Navy Hairline Scope & Fee Overview (.ma-why native pattern) */}
      <section className="section ma-why svc-hub-why" id="service-matrix">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">ภาพรวมและงบประมาณ</p>
              <h2>เปรียบเทียบขอบเขตงานทั้ง 4 หมวด</h2>
            </div>
            <p className="ma-why__lead">
              ค่าบริการจริงประเมินจากปริมาณเอกสาร โครงสร้างรายการ หรือจำนวนพนักงานของแต่ละกิจการ โดยแจ้งเป็นตัวเลขในใบเสนอราคาก่อนเริ่มงานเสมอ
            </p>
          </div>

          <div className="svc-hub-matrix">
            <div className="svc-hub-matrix__head">
              <span>หมวดบริการ</span>
              <span>เหมาะกับใครและสิ่งที่ได้รับ</span>
              <span>กรอบค่าบริการ</span>
            </div>

            {SCOPE_MATRIX_ROWS.map((row) => (
              <div className="svc-hub-matrix__row" key={row.pillarHref}>
                <div className="svc-hub-matrix__pillar">
                  <Link href={row.pillarHref}>
                    <span>{row.pillar}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
                <p className="svc-hub-matrix__scope">{row.summary}</p>
                <div className="svc-hub-matrix__fee">{row.fee}</div>
              </div>
            ))}
          </div>

          <div className="svc-hub-matrix__foot">
            <p>* งานจดทะเบียนธุรกิจไม่รวมค่าธรรมเนียมราชการตามทุนจดทะเบียน</p>
            <Link href="/pricing" className="btn btn-light">
              ดูรายละเอียดค่าบริการทั้งหมด <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Services-Specific FAQs */}
      <FAQ items={SERVICES_HUB_FAQS} />

      {/* 6. Quote Request Form */}
      <ContactForm />
    </>
  );
}
