'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Clock3, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';

const serviceCategories = [
  { label: 'ทำบัญชีและภาษี', sub: 'ทำบัญชีรายเดือน ยื่นภาษี ปิดงบ วางแผนภาษี', href: '/services/accounting-tax' },
  { label: 'ตรวจสอบบัญชีโดย CPA', sub: 'จัดทำและรับรองงบการเงินประจำปีโดย CPA', href: '/services/audit' },
  { label: 'จดทะเบียนธุรกิจ', sub: 'จดตั้งบริษัท หจก. จด VAT แก้ไขข้อมูล เครื่องหมายการค้า', href: '/services/business-registration' },
  { label: 'งานบุคคลและเงินเดือน', sub: 'ทำเงินเดือน วางระบบ HR สรรหาบุคลากร ประกันสังคม', href: '/services/hr-payroll' },
];

const navLinks = [
  { label: 'ทำไมต้องดีถาวร', href: '/about' },
  { label: 'ค่าบริการ', href: '/pricing' },
  { label: 'คำถามที่พบบ่อย', href: '/faq' },
  { label: 'คลังความรู้', href: '/knowledge' },
  { label: 'ติดต่อเรา', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <div className="utility-bar__details">
            <span>
              <Clock3 aria-hidden="true" /> จันทร์–ศุกร์ 08:30–17:30 น.
            </span>
            <span>
              <MapPin aria-hidden="true" /> ใกล้ MRT เพชรบุรี ทางออก 1
            </span>
          </div>
          <div className="utility-bar__phones">
            <Phone aria-hidden="true" />
            <a href="tel:0991495656">099-149-5656</a>
            <span aria-hidden="true">/</span>
            <a href="tel:0919415656">091-941-5656</a>
          </div>
        </div>
      </div>

      <div className="main-nav">
        <div className="container main-nav__inner">
          <Link className="brand" href="/" aria-label="ดีถาวรการบัญชี หน้าแรก">
            <span className="brand__mark" aria-hidden="true">
              <Image
                className="brand__logo"
                src="/images/DTV%20LOGO.png"
                alt=""
                width={3508}
                height={2480}
                sizes="58px"
              />
            </span>
            <span className="brand__copy">
              <strong>ดีถาวรการบัญชี</strong>
              <small>Deethavorn Accounting</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="เมนูหลัก">
            <div className="desktop-nav__dropdown">
              <Link href="/services" className="desktop-nav__trigger">
                <span>บริการ</span>
                <ChevronDown aria-hidden="true" />
              </Link>
              <div className="desktop-nav__menu">
                {serviceCategories.map((cat) => (
                  <Link key={cat.href} href={cat.href} className="desktop-nav__menu-item">
                    <strong>{cat.label}</strong>
                    <span>{cat.sub}</span>
                  </Link>
                ))}
                <Link href="/services" className="desktop-nav__menu-all">
                  ดูบริการทั้งหมด →
                </Link>
              </div>
            </div>

            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="main-nav__actions">
            <Link className="btn btn-primary nav-cta" href="/contact">
              ขอใบเสนอราคา
            </Link>
            <button
              className="mobile-toggle-btn"
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`mobile-nav${mobileMenuOpen ? ' mobile-nav--open' : ''}`}
        id="mobile-nav"
        aria-hidden={!mobileMenuOpen}
        hidden={!mobileMenuOpen}
      >
        <nav className="container" aria-label="เมนูบนมือถือ">
          <Link href="/services" onClick={() => setMobileMenuOpen(false)}>
            บริการทั้งหมด
          </Link>
          {serviceCategories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav__sublink"
            >
              — {cat.label}
            </Link>
          ))}
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="mobile-nav__contact" href="/contact" onClick={() => setMobileMenuOpen(false)}>
            ขอใบเสนอราคา / ประเมินราคาฟรี
          </Link>
          <a
            className="mobile-nav__phone mobile-nav__line-link"
            href="https://line.me/ti/p/DliAyJfUXd"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" /> แอด LINE คุยกับเรา
          </a>
          <a className="mobile-nav__phone" href="tel:0991495656">
            <Phone aria-hidden="true" /> โทร 099-149-5656
          </a>
          <a className="mobile-nav__phone" href="tel:0919415656">
            <Phone aria-hidden="true" /> โทร 091-941-5656
          </a>
        </nav>
      </div>
    </header>
  );
}
