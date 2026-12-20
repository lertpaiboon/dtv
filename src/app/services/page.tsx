import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileCheck2,
  Layers,
  MessageCircle,
  Scale,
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
  badge: string;
  title: string;
  description: string;
  recommended: Array<{ label: string; href: string }>;
}

interface CatalogSubService {
  title: string;
  href: string;
  note: string;
}

interface CatalogPillar {
  id: string;
  tag: string;
  title: string;
  href: string;
  priceLabel: string;
  summary: string;
  deliverableHighlights: string[];
  icon: typeof Calculator;
  subServices: CatalogSubService[];
}

interface MatrixRow {
  pillar: string;
  pillarHref: string;
  audience: string;
  scope: string;
  startingFee: string;
}

const HERO_CHIPS = [
  '4 หมวดบริการหลัก',
  '16 บริการย่อยเฉพาะทาง',
  'คืนใบเสร็จภาษีตัวจริงทุกเดือน',
  'ตรวจสอบงบประจำปีโดย CPA',
];

const STAGE_GUIDES: StageGuideItem[] = [
  {
    badge: 'ระยะเริ่มต้น',
    title: 'เพิ่งเริ่มต้น / กำลังจดตั้งบริษัท',
    description:
      'เหมาะสำหรับผู้ประกอบการที่กำลังเปลี่ยนจากบุคคลธรรมดาเป็นนิติบุคคล หรือเปิดกิจการใหม่ ต้องการวางฐานทุนจดทะเบียน เอกสารตั้งบริษัท และระบบบัญชีให้ถูกต้องตั้งแต่วันแรก',
    recommended: [
      { label: 'รับจดทะเบียนบริษัท', href: '/services/company-registration' },
      { label: 'รับทำบัญชีรายเดือน', href: '/services/monthly-accounting' },
      { label: 'รับจดทะเบียน VAT', href: '/services/vat-registration' },
    ],
  },
  {
    badge: 'ระยะดำเนินงาน',
    title: 'บริษัทและ หจก. ที่ดำเนินกิจการอยู่แล้ว',
    description:
      'เหมาะสำหรับนิติบุคคลที่มีเอกสารซื้อ–ขายและค่าใช้จ่ายทุกเดือน ต้องการทีมงานช่วยยื่นภาษีให้ตรงรอบ ปิดงบปลายปีส่งกรมพัฒนาธุรกิจการค้า และมีผู้สอบบัญชีรับอนุญาตตรวจรับรองงบ',
    recommended: [
      { label: 'รับทำบัญชีรายเดือน', href: '/services/monthly-accounting' },
      { label: 'บริการยื่นภาษี', href: '/services/tax-filing' },
      { label: 'จัดทำงบการเงินประจำปี', href: '/services/annual-financial-statements' },
      { label: 'ตรวจสอบบัญชีโดย CPA', href: '/services/audit' },
    ],
  },
  {
    badge: 'ระยะเติบโต',
    title: 'ร้านค้าออนไลน์และฟรีแลนซ์ที่รายได้เติบโต',
    description:
      'เหมาะสำหรับผู้ขายบนแพลตฟอร์มออนไลน์และฟรีแลนซ์ที่ยอดขายใกล้แตะเกณฑ์ 1.8 ล้านบาทต่อปี ต้องการประเมินความคุ้มค่าในการจัดตั้งบริษัท เข้าสู่ระบบภาษีมูลค่าเพิ่ม และวางแผนภาษีอย่างถูกต้อง',
    recommended: [
      { label: 'ที่ปรึกษาและวางแผนภาษี', href: '/services/tax-consulting' },
      { label: 'รับจดทะเบียนบริษัท', href: '/services/company-registration' },
      { label: 'รับจดทะเบียน VAT', href: '/services/vat-registration' },
      { label: 'รับทำบัญชีรายเดือน', href: '/services/monthly-accounting' },
    ],
  },
  {
    badge: 'ระยะขยายทีม',
    title: 'ธุรกิจที่ต้องการย้ายสำนักงานบัญชีหรือขยายทีม',
    description:
      'เหมาะสำหรับกิจการที่ต้องการเปลี่ยนผู้ดูแลบัญชีระหว่างปี ปรับโครงสร้างกรรมการ/ทุนจดทะเบียน หรือเริ่มจ้างพนักงานประจำเพิ่มและต้องการวางระบบเงินเดือนกับประกันสังคมที่เป็นมาตรฐาน',
    recommended: [
      { label: 'ทำบัญชีและภาษีครบวงจร', href: '/services/accounting-tax' },
      { label: 'แก้ไขข้อมูลบริษัท', href: '/services/company-amendment' },
      { label: 'รับทำเงินเดือน (Payroll)', href: '/services/payroll-outsourcing' },
      { label: 'วางระบบงานบุคคล', href: '/services/hr-system' },
    ],
  },
];

const SERVICE_CATALOG: CatalogPillar[] = [
  {
    id: 'catalog-accounting-tax',
    tag: 'หมวดที่ 1 · Accounting & Tax',
    title: 'ทำบัญชีและภาษีครบวงจร',
    href: '/services/accounting-tax',
    priceLabel: 'เริ่มต้น 1,500 บาท/เดือน',
    summary:
      'ดูแลวงจรบัญชีและภาษีตั้งแต่วันที่รับเอกสารรายเดือน กระทบยอดรายการธนาคาร จัดทำแบบแสดงรายการภาษีประจำเดือนและประจำปี ไปจนถึงการวางโครงสร้างภาษีสำหรับผู้บริหารและธุรกิจครอบครัว',
    deliverableHighlights: [
      'สมุดรายวัน แยกประเภท งบทดลองตามมาตรฐาน TFRS for NPAEs',
      'ยื่น ภ.พ.30, ภ.ง.ด.1/3/53/50/51 ครบกำหนดพร้อมคืนใบเสร็จจริง',
      'ให้คำปรึกษาเรื่องรายจ่ายและเอกสารภาษีตลอดสัญญา',
    ],
    icon: Calculator,
    subServices: [
      {
        title: 'รับทำบัญชีรายเดือน',
        href: '/services/monthly-accounting',
        note: 'คัดแยกเอกสาร บันทึกบัญชีรายเดือน และยื่นภาษีตามรอบสำหรับ SME และร้านค้าออนไลน์',
      },
      {
        title: 'จัดทำงบการเงินประจำปี',
        href: '/services/annual-financial-statements',
        note: 'ปิดบัญชีสิ้นปี จัดทำงบฐานะการเงิน งบกำไรขาดทุน และนำส่ง DBD e-Filing คู่ ภ.ง.ด.50',
      },
      {
        title: 'บริการยื่นภาษี',
        href: '/services/tax-filing',
        note: 'คำนวณและยื่นแบบภาษีมูลค่าเพิ่ม หัก ณ ที่จ่าย และภาษีเงินได้ พร้อมใบเสร็จสรรพากรตัวจริง',
      },
      {
        title: 'ที่ปรึกษาภาษี / วางแผนภาษี',
        href: '/services/tax-consulting',
        note: 'ตรวจเช็กความเสี่ยงภาษีย้อนหลัง วางแผนรายจ่ายและสิทธิประโยชน์ทางภาษีตามกฎหมาย',
      },
      {
        title: 'วางแผนมรดกและส่งต่อความมั่งคั่ง',
        href: '/services/wealth-transfer',
        note: 'ออกแบบโครงสร้างส่งต่อทรัพย์สินและธุรกิจครอบครัวให้ทายาทอย่างราบรื่นและประหยัดภาษี',
      },
    ],
  },
  {
    id: 'catalog-audit',
    tag: 'หมวดที่ 2 · Audit & Financial Reporting',
    title: 'ตรวจสอบบัญชีและรับรองงบการเงินโดย CPA',
    href: '/services/audit',
    priceLabel: 'ประเมินตามขนาดกิจการ',
    summary:
      'บริการตรวจรับรองงบการเงินประจำปีโดยผู้สอบบัญชีรับอนุญาต (CPA) ภายใต้มาตรฐานการสอบบัญชี (TSA) รองรับทั้งบริษัทจำกัดและห้างหุ้นส่วนนิติบุคคลที่ต้องการความน่าเชื่อถือสูงสำหรับยื่น DBD ธนาคาร และนักลงทุน',
    deliverableHighlights: [
      'รายงานผู้สอบบัญชีรับอนุญาต (CPA) สำหรับยื่น DBD และสรรพากร',
      'สอบทานระบบควบคุมภายในและชี้จุดเสี่ยงทางบัญชีที่ควรปรับปรุง',
      'ประสานงานกับผู้ทำบัญชีโดยตรงเพื่อลดเวลาแก้ไขเอกสารปลายปี',
    ],
    icon: FileCheck2,
    subServices: [],
  },
  {
    id: 'catalog-registration',
    tag: 'หมวดที่ 3 · Business Registration',
    title: 'จดทะเบียนธุรกิจและนิติบุคคล',
    href: '/services/business-registration',
    priceLabel: 'เริ่มต้น 1,500 บาท (ไม่รวมค่าธรรมเนียมราชการ)',
    summary:
      'ดำเนินงานด้านทะเบียนธุรกิจกับกรมพัฒนาธุรกิจการค้า (DBD) และกรมสรรพากร ตั้งแต่การจองชื่อตั้งบริษัทใหม่ผ่าน DBD Biz Regist การเข้าสู่ระบบ VAT การจดแก้ไขเปลี่ยนแปลงข้อมูล ไปจนถึงการคุ้มครองเครื่องหมายการค้า',
    deliverableHighlights: [
      'ร่างคำขอและรายงานการประชุมถูกต้องตามประมวลกฎหมายแพ่งและพาณิชย์',
      'ตรวจทานหนังสือรับรองบริษัท บอจ.5 และ ภ.พ.20 ก่อนส่งมอบ',
      'แนะนำหน้าที่บัญชี–ภาษีที่ต้องเริ่มทันทีหลังจดทะเบียนเสร็จ',
    ],
    icon: Building2,
    subServices: [
      {
        title: 'รับจดทะเบียนบริษัทและ หจก.',
        href: '/services/company-registration',
        note: 'จองชื่อ วางโครงสร้างทุนและผู้ถือหุ้น ยื่นผ่านระบบ DBD Biz Regist จนได้หนังสือรับรอง',
      },
      {
        title: 'รับจดทะเบียนภาษีมูลค่าเพิ่ม (VAT)',
        href: '/services/vat-registration',
        note: 'เตรียมคำขอ ภ.พ.01 ตรวจความพร้อมสถานที่ตั้ง และแนะนำการออกใบกำกับภาษีที่ถูกต้อง',
      },
      {
        title: 'แก้ไขเปลี่ยนแปลงข้อมูลบริษัท',
        href: '/services/company-amendment',
        note: 'เปลี่ยนกรรมการ ย้ายที่ตั้ง เพิ่ม–ลดทุน เปลี่ยนชื่อหรือวัตถุประสงค์ พร้อมแจ้ง ภ.พ.09',
      },
      {
        title: 'จดทะเบียนเครื่องหมายการค้า',
        href: '/services/trademark-registration',
        note: 'ตรวจค้นความเหมือนคล้าย จัดหมวดหมู่สินค้า/บริการ และยื่นคำขอกับกรมทรัพย์สินทางปัญญา',
      },
    ],
  },
  {
    id: 'catalog-hr-payroll',
    tag: 'หมวดที่ 4 · HR & Payroll',
    title: 'งานบุคคล เงินเดือน และสวัสดิการองค์กร',
    href: '/services/hr-payroll',
    priceLabel: 'ประเมินตามจำนวนพนักงาน',
    summary:
      'ช่วยแบ่งเบาภาระงานหลังบ้านด้านทรัพยากรบุคคลสำหรับองค์กรที่มีพนักงานประจำหรือทีมงานต่างชาติ ตั้งแต่คำนวณเงินเดือน ภาษีหัก ณ ที่จ่าย ประกันสังคม ไปจนถึงการวางระบบ HR และแผนสวัสดิการเพื่อรักษาบุคลากรสำคัญ',
    deliverableHighlights: [
      'สรุปเงินเดือน สลิปเงินเดือน และไฟล์นำส่งธนาคารตรงรอบทุกเดือน',
      'ดูแลแบบ ภ.ง.ด.1 ประกันสังคม (สปส.1-10) และ 50 ทวิ ประจำปี',
      'ออกแบบสวัสดิการพนักงานและสิทธิประโยชน์ทางภาษีให้องค์กร',
    ],
    icon: UsersRound,
    subServices: [
      {
        title: 'รับทำเงินเดือนและประกันสังคม',
        href: '/services/payroll-outsourcing',
        note: 'คำนวณเงินเดือน OT ขาด–ลา–มาสาย หัก ณ ที่จ่าย ภ.ง.ด.1 และนำส่งประกันสังคมรายเดือน',
      },
      {
        title: 'วางระบบงานบุคคล (HR System)',
        href: '/services/hr-system',
        note: 'จัดทำข้อบังคับการทำงาน สัญญาจ้าง โครงสร้างเงินเดือน และนโยบายสวัสดิการให้สอดคล้องกฎหมาย',
      },
      {
        title: 'Visa & Work Permit',
        href: '/services/visa-work-permit',
        note: 'ดำเนินเอกสารขอและต่ออายุวีซ่า Non-B และใบอนุญาตทำงานสำหรับผู้บริหารและพนักงานต่างชาติ',
      },
      {
        title: 'สรรหาบุคลากร (Recruitment)',
        href: '/services/recruitment',
        note: 'คัดกรองและจัดหาผู้สมัครที่ตรงกับคุณสมบัติของตำแหน่งงานสายบัญชี การเงิน และสำนักงาน',
      },
      {
        title: 'กองทุนสำรองเลี้ยงชีพ (PVD)',
        href: '/services/provident-fund',
        note: 'ให้คำปรึกษาการเข้าร่วมและบริหารสวัสดิการกองทุนสำรองเลี้ยงชีพเพื่อสร้างแรงจูงใจพนักงาน',
      },
      {
        title: 'ประกันกลุ่มพนักงาน',
        href: '/services/group-insurance',
        note: 'เปรียบเทียบแผนประกันสุขภาพและอุบัติเหตุกลุ่มให้เหมาะกับงบประมาณและโครงสร้างอายุทีมงาน',
      },
      {
        title: 'ประกัน Keyman องค์กร',
        href: '/services/keyman-insurance',
        note: 'วางแผนคุ้มครองผู้บริหารหลักของกิจการควบคู่กับการบริหารสิทธิประโยชน์ทางภาษีนิติบุคคล',
      },
    ],
  },
];

const MATRIX_ROWS: MatrixRow[] = [
  {
    pillar: 'ทำบัญชีและภาษี',
    pillarHref: '/services/accounting-tax',
    audience: 'บริษัทจำกัด หจก. SME ร้านค้าออนไลน์ และฟรีแลนซ์',
    scope: 'ลงบัญชีรายเดือน ยื่น ภ.พ.30 / ภ.ง.ด. ปิดงบปี วางแผนภาษี คืนใบเสร็จสรรพากรตัวจริง',
    startingFee: 'เริ่มต้น 1,500 บาท/เดือน',
  },
  {
    pillar: 'ตรวจสอบบัญชีโดย CPA',
    pillarHref: '/services/audit',
    audience: 'บริษัทจำกัดและห้างหุ้นส่วนนิติบุคคลที่ต้องปิดงบประจำปี',
    scope: 'ตรวจรับรองงบการเงินตามมาตรฐาน TSA ออกรายงานผู้สอบบัญชี CPA และประเมินระบบควบคุมภายใน',
    startingFee: 'ประเมินตามขนาดกิจการ',
  },
  {
    pillar: 'จดทะเบียนธุรกิจ',
    pillarHref: '/services/business-registration',
    audience: 'ผู้ก่อตั้งกิจการใหม่ หรือบริษัทที่ต้องการปรับข้อมูลทางทะเบียน',
    scope: 'จดตั้งบริษัท/หจก. ผ่าน DBD Biz Regist จด VAT แก้ไขข้อมูลบริษัท และเครื่องหมายการค้า',
    startingFee: 'เริ่มต้น 1,500 บาท*',
  },
  {
    pillar: 'งานบุคคลและเงินเดือน',
    pillarHref: '/services/hr-payroll',
    audience: 'องค์กรที่มีพนักงานประจำ พนักงานต่างชาติ หรือเริ่มวางระบบ HR',
    scope: 'Payroll ประกันสังคม วางระบบ HR สรรหาบุคลากร Visa/Work Permit PVD ประกันกลุ่ม และ Keyman',
    startingFee: 'ประเมินตามจำนวนพนักงาน',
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

      {/* 1. Hero Section */}
      <section className="page-hero">
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">หน้าแรก</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">บริการทั้งหมด</span>
          </nav>
          <p className="page-hero__kicker">สารบัญบริการครบวงจร · บริษัท ดีถาวรการบัญชี จำกัด</p>
          <h1>บริการของดีถาวรการบัญชี</h1>
          <p className="page-hero__lead">
            รวมขอบเขตงานทั้ง 4 หมวดหลักและ 16 บริการย่อยเฉพาะทาง ให้คุณเลือกเทียบได้ชัดเจนตั้งแต่การตั้งนิติบุคคล ระบบบัญชีและภาษีรายเดือน การตรวจสอบงบประจำปีโดย CPA ไปจนถึงงานเงินเดือนและทรัพยากรบุคคล พร้อมแจ้งราคาก่อนเริ่มงานทุกเคส
          </p>

          <ul className="services-hub-chips" aria-label="สรุปจุดเด่นบริการ">
            {HERO_CHIPS.map((chip) => (
              <li key={chip}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{chip}</span>
              </li>
            ))}
          </ul>

          <div className="page-hero__actions">
            <Link href="#contact" className="btn btn-primary">
              ขอใบเสนอราคา <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="https://line.me/ti/p/DliAyJfUXd"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              <MessageCircle size={16} aria-hidden="true" /> แอด LINE ปรึกษาก่อน
            </a>
          </div>
        </div>
      </section>

      {/* 2. Stage-based Service Selector Guide */}
      <section className="section services-hub-stages" id="stage-guide">
        <div className="container">
          <div className="services-hub-heading">
            <p className="section-kicker">
              <Compass size={16} aria-hidden="true" /> คู่มือเลือกบริการ
            </p>
            <h2>เลือกบริการให้ตรงกับระยะของธุรกิจคุณ</h2>
            <p>
              หากไม่แน่ใจว่าควรเริ่มจากหมวดไหน สามารถดูรายการบริการที่แนะนำตามสถานการณ์ของกิจการด้านล่าง แล้วคลิกเข้าไปดูรายละเอียดและเอกสารที่ต้องใช้ในแต่ละหน้าได้ทันที
            </p>
          </div>

          <div className="services-hub-stages__grid">
            {STAGE_GUIDES.map((stage) => (
              <article className="services-hub-stage-card" key={stage.title}>
                <span className="services-hub-stage-card__badge">{stage.badge}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <ul className="services-hub-stage-card__links">
                  {stage.recommended.map((item) => (
                    <li key={`${stage.title}-${item.href}`}>
                      <Link href={item.href}>
                        <span>{item.label}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Full Catalog: 4 Pillars + 16 Sub-Services */}
      <section className="section services-hub-catalog" id="catalog">
        <div className="container">
          <div className="services-hub-heading">
            <p className="section-kicker">
              <Layers size={16} aria-hidden="true" /> สารบัญบริการทั้งหมด
            </p>
            <h2>ครอบคลุมทั้ง 4 หมวดหลัก และ 16 บริการย่อย</h2>
            <p>
              เลือกอ่านรายละเอียด ขอบเขตงาน ขั้นตอนดำเนินการ และคำถามเฉพาะทางแยกตามแต่ละบริการ เพื่อให้คุณเปรียบเทียบและวางแผนงบประมาณได้อย่างแม่นยำ
            </p>
          </div>

          <div className="services-hub-catalog__stack">
            {SERVICE_CATALOG.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article className="services-hub-pillar" id={pillar.id} key={pillar.id}>
                  <div className="services-hub-pillar__head">
                    <div className="services-hub-pillar__title-wrap">
                      <span className="services-hub-pillar__icon" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                      <div>
                        <span className="services-hub-pillar__tag">{pillar.tag}</span>
                        <h3>{pillar.title}</h3>
                      </div>
                    </div>
                    <div className="services-hub-pillar__aside">
                      <span className="services-hub-pillar__price">{pillar.priceLabel}</span>
                      <Link href={pillar.href} className="btn btn-secondary">
                        ดูรายละเอียดหมวดนี้ <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <p className="services-hub-pillar__summary">{pillar.summary}</p>

                  <ul className="services-hub-pillar__highlights">
                    {pillar.deliverableHighlights.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {pillar.subServices.length > 0 && (
                    <div className="services-hub-subgrid">
                      {pillar.subServices.map((sub) => (
                        <Link href={sub.href} className="services-hub-subitem" key={sub.href}>
                          <div className="services-hub-subitem__top">
                            <strong>{sub.title}</strong>
                            <ArrowRight size={15} aria-hidden="true" />
                          </div>
                          <span>{sub.note}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Scope & Fee Comparison Matrix */}
      <section className="section services-hub-matrix" id="service-matrix">
        <div className="container">
          <div className="services-hub-heading">
            <p className="section-kicker">
              <Scale size={16} aria-hidden="true" /> ตารางเปรียบเทียบขอบเขตงาน
            </p>
            <h2>เปรียบเทียบ 4 หมวดบริการและกรอบค่าบริการเริ่มต้น</h2>
            <p>
              อัตราจริงจะประเมินจากปริมาณเอกสาร โครงสร้างรายการ หรือจำนวนพนักงานของแต่ละกิจการ โดยแจ้งเป็นตัวเลขชัดเจนในใบเสนอราคาก่อนเริ่มงานเสมอ
            </p>
          </div>

          <div className="services-hub-table-wrap">
            <table className="services-hub-table">
              <thead>
                <tr>
                  <th scope="col">หมวดบริการ</th>
                  <th scope="col">เหมาะกับกิจการแบบไหน</th>
                  <th scope="col">ขอบเขตและเอกสารที่ได้รับ</th>
                  <th scope="col">กรอบค่าบริการเริ่มต้น</th>
                </tr>
              </thead>
              <tbody>
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.pillarHref}>
                    <th scope="row">
                      <Link href={row.pillarHref}>{row.pillar}</Link>
                    </th>
                    <td>{row.audience}</td>
                    <td>{row.scope}</td>
                    <td className="services-hub-table__fee">{row.startingFee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="services-hub-pricing-cta">
            <p>* ค่าบริการจดทะเบียนธุรกิจไม่รวมค่าธรรมเนียมราชการตามทุนจดทะเบียน</p>
            <Link href="/pricing" className="btn btn-primary">
              ดูรายละเอียดค่าบริการและแพ็กเกจทั้งหมด <ArrowRight size={16} aria-hidden="true" />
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
