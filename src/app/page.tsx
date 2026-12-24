import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import type { Metadata } from 'next'
import { MarketingNav } from '@/components/marketing-nav'
import { SUBSCRIPTION_PLANS } from '@/lib/stripe/client'

export const metadata: Metadata = {
  title: 'Vendor Invoice & Purchase Order Capture for QuickBooks',
  description:
    'Forward vendor invoices and POs by email. Purchasomatic reads every line item, matches jobs and GL accounts, and posts to QuickBooks Online or Desktop.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Purchasomatic — Vendor Invoice & Purchase Order Capture for QuickBooks',
    description:
      'Forward vendor invoices and POs. Purchasomatic reads every line item, matches jobs and GL accounts, and pushes bills to QuickBooks. 25 free trial credits, no card.',
    url: '/',
    type: 'website',
    siteName: 'Purchasomatic',
    images: [{ url: '/logo-512.png', width: 512, height: 512, alt: 'Purchasomatic' }],
  },
  twitter: {
    card: 'summary',
    title: 'Purchasomatic — Vendor Invoice & Purchase Order Capture for QuickBooks',
    description: 'Forward vendor invoices and POs. Purchasomatic reads every line item, matches jobs and GL accounts, and pushes bills to QuickBooks. 25 free trial credits, no card.',
    images: ['/logo-512.png'],
  },
}

const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Purchasomatic',
  url: 'https://www.purchasomatic.com',
  logo: 'https://www.purchasomatic.com/logo-512.png',
  email: 'support@purchasomatic.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: 'support@purchasomatic.com',
    availableLanguage: 'English',
  },
}

const WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Purchasomatic',
  url: 'https://www.purchasomatic.com',
  description: 'Vendor invoice and purchase order capture for QuickBooks Online and QuickBooks Desktop.',
  publisher: { '@type': 'Organization', name: 'Purchasomatic', url: 'https://www.purchasomatic.com' },
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Purchasomatic',
  alternateName: 'Purchaseomatic',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'Automated PDF purchase order and invoice capture with class and job tracking, synced to QuickBooks.',
  url: 'https://www.purchasomatic.com',
  featureList: [
    'Captures vendor invoices and purchase orders by email',
    'Reads every line item from clean and scanned PDFs',
    'Matches bills to QuickBooks jobs, customers and GL accounts',
    'Matches bills to open purchase orders and flags price or quantity mismatches',
    'Catches duplicate invoices',
    'Pushes bills to QuickBooks Online and QuickBooks Desktop with the PDF kept with the bill',
  ],
  offers: [
    {
      '@type': 'Offer',
      name: 'Free trial',
      price: '0',
      priceCurrency: 'USD',
      description: '25 free trial credits, no credit card required',
    },
    { '@type': 'Offer', name: 'Starter', price: '20', priceCurrency: 'USD', description: '50 credits per month, $0.40 per invoice or purchase order' },
    { '@type': 'Offer', name: 'Basic', price: '40', priceCurrency: 'USD', description: '100 credits per month, $0.40 per invoice or purchase order' },
    { '@type': 'Offer', name: 'Professional', price: '76', priceCurrency: 'USD', description: '200 credits per month, $0.38 per invoice or purchase order' },
    { '@type': 'Offer', name: 'Business', price: '180', priceCurrency: 'USD', description: '500 credits per month, $0.36 per invoice or purchase order' },
  ],
  audience: {
    '@type': 'BusinessAudience',
    audienceType: 'Trade and service businesses (HVAC, plumbing, electrical, contractors and more) and bookkeepers who enter vendor bills in QuickBooks',
  },
}

const SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Purchasomatic done-for-you setup',
  serviceType: 'Vendor invoice and purchase order automation setup for QuickBooks',
  provider: { '@type': 'Organization', name: 'Purchasomatic', url: 'https://www.purchasomatic.com' },
  description: 'Setup plus human review of every bill until accuracy is proven, then automatic posting to QuickBooks vendor by vendor.',
  url: 'https://www.purchasomatic.com',
}

export default async function LandingPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'var(--font-geist-sans), system-ui, sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(VIDEO_JSON_LD) }} />
      <MarketingNav isLoggedIn={!!user} />
      <Hero />
      <DemoVideo />
      <LogoStrip />
      <HowItWorks />
      <Features />
      <Pricing />
      <Walkthrough />
      <CtaBanner />
      <Footer />
    </div>
  )
}

/* ─── Hero ────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section style={{ background: '#1A3D2B', padding: '88px 24px 100px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: 'rgba(45,184,122,0.18)',
            border: '1px solid rgba(45,184,122,0.35)',
            borderRadius: 20,
            padding: '4px 14px',
            marginBottom: 28,
          }}
        >
          <i className="ti ti-bolt" style={{ fontSize: 12, color: '#2DB87A' }} />
          <span style={{ fontSize: 12, fontWeight: 500, color: '#2DB87A', letterSpacing: '0.02em' }}>
            Powered by AI · QuickBooks Online
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(36px, 5.5vw, 58px)',
            fontWeight: 700,
            color: 'white',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            marginBottom: 22,
          }}
        >
          Vendor invoices in QuickBooks.
          <br />
          <span style={{ color: '#2DB87A' }}>Without the data entry.</span>
        </h1>

        <p
          style={{
            fontSize: 18,
            color: 'rgba(255,255,255,0.72)',
            lineHeight: 1.65,
            maxWidth: 580,
            margin: '0 auto 40px',
          }}
        >
          Forward invoices from any vendor to Purchasomatic. We extract every line item, match it to the right customer or job in QuickBooks, and publish automatically — while you run the business.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link
            href="/signup"
            style={{
              background: '#2DB87A',
              color: 'white',
              fontSize: 15,
              fontWeight: 600,
              padding: '13px 28px',
              borderRadius: 8,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            Start free trial
            <i className="ti ti-arrow-right" style={{ fontSize: 15 }} />
          </Link>
          <Link
            href="/login"
            style={{
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: 15,
              fontWeight: 500,
              padding: '13px 28px',
              borderRadius: 8,
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            Sign in
          </Link>
        </div>

        <p style={{ marginTop: 18, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
          25 free trial credits · No credit card required · Cancel any time
        </p>

        {/* Hero stats */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 48,
            marginTop: 64,
            paddingTop: 48,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            flexWrap: 'wrap',
          }}
        >
          {[
            { value: '1 credit', label: 'per invoice or PO' },
            { value: '< 60 sec', label: 'average processing time' },
            { value: 'QBO', label: 'QuickBooks Online' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#2DB87A', letterSpacing: '-0.02em' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Demo video ──────────────────────────────────────────────────── */

const VIDEO_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Purchasomatic demo: vendor invoices into QuickBooks automatically',
  description: 'A walkthrough of Purchasomatic capturing vendor invoices by email, reading the line items and preparing bills for QuickBooks.',
  thumbnailUrl: 'https://www.purchasomatic.com/logo-512.png',
  uploadDate: '2026-09-30',
  contentUrl: 'https://www.purchasomatic.com/demo.mp4',
}

function DemoVideo() {
  return (
    <section style={{ padding: '0 24px 88px', background: '#1A3D2B' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <video
          controls
          preload="metadata"
          playsInline
          style={{
            width: '100%',
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.12)',
            display: 'block',
            boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
          }}
        >
          <source src="/demo.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  )
}

/* ─── Logo strip ──────────────────────────────────────────────────── */

function LogoStrip() {
  return (
    <div
      style={{
        background: '#F9FAFB',
        borderBottom: '1px solid #E5E7EB',
        padding: '20px 24px',
        textAlign: 'center',
      }}
    >
      <p style={{ fontSize: 14, color: '#6B7280', fontWeight: 500 }}>
        Works with invoices from any vendor — PDF, scanned, or emailed directly from your supplier.
      </p>
    </div>
  )
}

/* ─── How it works ────────────────────────────────────────────────── */

function HowItWorks() {
  const steps = [
    {
      icon: 'ti-mail-forward',
      number: '1',
      optional: false,
      title: 'Invoice arrives from the vendor',
      body: 'Set up a one-time email forwarding rule. Invoices from any vendor arrive in Purchasomatic automatically. Our AI reads the PDF and extracts every line item — vendor, date, amounts, every line — even from scanned documents.',
    },
    {
      icon: 'ti-truck-delivery',
      number: '2',
      optional: true,
      title: 'Forward purchase orders',
      body: 'Forward a purchase order and Purchasomatic creates the PO record in QuickBooks, tracks what was ordered, and matches the invoice to it when it arrives.',
    },
    {
      icon: 'ti-clipboard-check',
      number: '3',
      optional: true,
      title: 'Record receiving',
      body: 'Your team can check what arrived against open POs — what it is, what job or customer it\'s for, and who to notify — without digging through paperwork or calling anyone.',
    },
    {
      icon: 'ti-circle-check',
      number: '',
      optional: false,
      result: true,
      title: 'Everything lands in QuickBooks',
      body: 'Invoices publish as bills — matched to the correct customer or job and GL account. Purchase orders create PO records. Receiving updates them as goods arrive.',
    },
  ]

  return (
    <section style={{ padding: '88px 24px', background: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#2DB87A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
            How it works
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.15 }}>
            Set it up once. Let it run.
          </h2>
          <p style={{ fontSize: 16, color: '#6B7280', marginTop: 14, maxWidth: 520, margin: '14px auto 0' }}>
            Invoice capture is the core. Purchase orders and receiving are optional — but they&apos;re capabilities most invoice software doesn&apos;t offer at all.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
          {steps.map((step, i) => (
            <div key={i}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: (step as {result?: boolean}).result ? '#EBF5EF' : step.optional ? '#F3F4F6' : '#EBF5EF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <i className={`ti ${step.icon}`} style={{ fontSize: 22, color: step.optional ? '#9CA3AF' : '#2DB87A' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                {(step as {result?: boolean}).result ? (
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#2DB87A', letterSpacing: '0.08em' }}>
                    THE RESULT
                  </span>
                ) : (
                  <>
                    <span style={{ fontSize: 11, fontWeight: 700, color: step.optional ? '#9CA3AF' : '#2DB87A', letterSpacing: '0.08em' }}>
                      STEP {step.number}
                    </span>
                    {step.optional && (
                      <span style={{
                        fontSize: 10, fontWeight: 500, color: '#9CA3AF',
                        background: '#F3F4F6', borderRadius: 4,
                        padding: '1px 6px', letterSpacing: '0.04em',
                      }}>
                        OPTIONAL
                      </span>
                    )}
                  </>
                )}
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 10, letterSpacing: '-0.01em' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.65 }}>
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Features ────────────────────────────────────────────────────── */

function Features() {
  const features = [
    {
      icon: 'ti-briefcase',
      title: 'Customer and job matching',
      body: 'Purchasomatic matches each invoice to an existing QuickBooks customer or job and codes every line item to the right GL account. Bills land in QuickBooks already tagged correctly — no manual re-coding after the fact.',
    },
    {
      icon: 'ti-rocket',
      title: 'Auto-publish after 5 invoices',
      body: 'After 5 accurately processed invoices from a vendor, Purchasomatic suggests enabling auto-publish for that vendor. You decide — turn it on and bills go straight to QuickBooks without a review step. You stay in control.',
    },
    {
      icon: 'ti-truck-delivery',
      title: 'Purchase order tracking',
      body: 'Forward purchase orders to Purchasomatic. When the invoice arrives, we match it to the open PO, flag any price or quantity discrepancies, and create the linked bill in QuickBooks.',
    },
    {
      icon: 'ti-clipboard-check',
      title: 'Receiving workflow',
      body: 'Your team can confirm what arrived against open POs — what it is, what customer or job it\'s for, and who to notify — without digging through paperwork or calling anyone.',
    },
    {
      icon: 'ti-plug-connected',
      title: 'QuickBooks Online',
      body: 'Connects in seconds via OAuth. Bills publish directly to your QuickBooks Online company — vendor, amounts, GL coding, and the original PDF attached to each bill record.',
    },
    {
      icon: 'ti-shield-check',
      title: 'Duplicate detection',
      body: 'Purchasomatic catches duplicate invoices before they reach QuickBooks. No charge for rejected duplicates — only successful, unique transactions use credits.',
    },
  ]

  return (
    <section style={{ padding: '88px 24px', background: '#F9FAFB', borderTop: '1px solid #E5E7EB' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#2DB87A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
            Features
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.15 }}>
            Everything you need.
            <br />Nothing you have to enter twice.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                borderRadius: 12,
                border: '1px solid #E5E7EB',
                padding: '28px 28px 32px',
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: '#EBF5EF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <i className={`ti ${f.icon}`} style={{ fontSize: 20, color: '#2DB87A' }} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 8, letterSpacing: '-0.01em' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.65 }}>
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Pricing ─────────────────────────────────────────────────────── */

const PACKAGES = Object.values(SUBSCRIPTION_PLANS)
  .sort((a, b) => a.credits - b.credits)
  .map(plan => ({
    credits: plan.credits,
    price:   plan.monthlyUsd,
    name:    plan.name,
    label:   `${plan.credits} credits / month`,
    rate:    plan.rateNote,
    popular: plan.popular,
  }))

function Pricing() {
  return (
    <section style={{ padding: '88px 24px', background: 'white', borderTop: '1px solid #E5E7EB' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#2DB87A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
            Pricing
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.15, marginBottom: 14 }}>
            Simple monthly plans
          </h2>
          <p style={{ fontSize: 16, color: '#6B7280', maxWidth: 520, margin: '0 auto' }}>
            Start with 25 free trial credits — no credit card required. Subscribe when you&apos;re ready. Credits roll over month to month.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, maxWidth: 1040, margin: '0 auto' }}>
          {PACKAGES.map(pkg => (
            <div
              key={pkg.credits}
              style={{
                borderRadius: 12,
                border: pkg.popular ? '2px solid #2DB87A' : '1px solid #E5E7EB',
                background: pkg.popular ? '#EBF5EF' : 'white',
                padding: '28px 24px 24px',
                position: 'relative',
                textAlign: 'center',
              }}
            >
              {pkg.popular && (
                <div
                  style={{
                    position: 'absolute',
                    top: -12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#2DB87A',
                    color: 'white',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    padding: '3px 12px',
                    borderRadius: 20,
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Most popular
                </div>
              )}

              <div style={{ fontSize: 11, fontWeight: 600, color: '#6B7280', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 10 }}>
                {pkg.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 2, marginBottom: 4 }}>
                <span style={{ fontSize: 32, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', lineHeight: 1 }}>
                  ${pkg.price}
                </span>
                <span style={{ fontSize: 13, color: '#6B7280', marginBottom: 4 }}>/mo</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                {pkg.label}
              </div>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 24 }}>
                {pkg.rate}
              </div>
              <Link
                href="/signup"
                style={{
                  display: 'block',
                  background: pkg.popular ? '#2DB87A' : '#1A3D2B',
                  color: 'white',
                  fontSize: 13,
                  fontWeight: 600,
                  padding: '9px 0',
                  borderRadius: 7,
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                Start free trial
              </Link>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <p style={{ fontSize: 13, color: '#9CA3AF' }}>
            1 credit per invoice or PO · Credits roll over · No charge for duplicates or reprocessing
          </p>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>
            Need more mid-month? Top up with 50 credits for $20 or 100 for $40. Cancel any time.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─── Walkthrough ─────────────────────────────────────────────────── */

function Walkthrough() {
  const steps = [
    {
      number: '1',
      title: 'Invoice arrives',
      body: 'Your vendor emails an invoice. Your forwarding rule sends it to your Purchasomatic address automatically — no new inbox to check, no manual uploads required.',
    },
    {
      number: '2',
      title: 'AI reads every line item',
      body: 'Purchasomatic extracts the vendor name, invoice number, date, due date, and every line item — description, quantity, unit price, and amount. Works on clean PDFs and scanned documents alike.',
    },
    {
      number: '3',
      title: 'Vendor and GL account are matched',
      body: 'The vendor is matched to your QuickBooks record. The default GL account from that vendor is applied to every line item. Stored description-to-GL mappings you\'ve saved are applied first — so recurring line items are always coded correctly without you touching them.',
    },
    {
      number: '4',
      title: 'You review, or it publishes itself',
      body: 'The bill lands in your review queue with a side-by-side view: original PDF on the right, extracted fields on the left. Correct anything, then publish. Or enable auto-publish after 5 accurate invoices from a vendor and skip the review step entirely.',
    },
    {
      number: '5',
      title: 'A coded bill in QuickBooks',
      body: 'Vendor, amounts, GL accounts, customer or job assignment — all set. The original PDF is attached to the bill record. Your accounts payable is current without you entering anything.',
    },
  ]

  return (
    <section style={{ padding: '88px 24px', background: '#F9FAFB', borderTop: '1px solid #E5E7EB' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#2DB87A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
            How it actually works
          </p>
          <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 700, color: '#111827', letterSpacing: '-0.025em', lineHeight: 1.15 }}>
            From invoice received to bill in QuickBooks.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 24,
                paddingBottom: i < steps.length - 1 ? 0 : 0,
              }}
            >
              {/* Left: number + connector line */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: '#1A3D2B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    color: 'white',
                    flexShrink: 0,
                  }}
                >
                  {step.number}
                </div>
                {i < steps.length - 1 && (
                  <div style={{ width: 1, flexGrow: 1, background: '#E5E7EB', margin: '6px 0' }} />
                )}
              </div>

              {/* Right: content */}
              <div style={{ paddingBottom: 36 }}>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: '#111827', marginBottom: 6, marginTop: 6, letterSpacing: '-0.01em' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.65 }}>
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CTA Banner ──────────────────────────────────────────────────── */

function CtaBanner() {
  return (
    <section style={{ padding: '80px 24px', background: '#1A3D2B' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <h2
          style={{
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 700,
            color: 'white',
            letterSpacing: '-0.025em',
            lineHeight: 1.15,
            marginBottom: 18,
          }}
        >
          Stop thinking about invoices.
          <br />
          <span style={{ color: '#2DB87A' }}>Let Purchasomatic handle them.</span>
        </h2>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', marginBottom: 36, lineHeight: 1.65 }}>
          Set up takes less than 10 minutes. Forward your first invoice today and see it in QuickBooks before lunch.
        </p>
        <Link
          href="/signup"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#2DB87A',
            color: 'white',
            fontSize: 15,
            fontWeight: 600,
            padding: '14px 32px',
            borderRadius: 8,
            textDecoration: 'none',
          }}
        >
          Start free trial
          <i className="ti ti-arrow-right" style={{ fontSize: 15 }} />
        </Link>
        <p style={{ marginTop: 14, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
          Questions? Email{' '}
          <a href="mailto:support@purchasomatic.com" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}>
            support@purchasomatic.com
          </a>
        </p>
      </div>
    </section>
  )
}

/* ─── Footer ──────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer style={{ background: '#111827', padding: '40px 24px' }}>
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <img src="/logo-28.png" alt="Purchasomatic" style={{ width: 24, height: 24 }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Purchasomatic</span>
          <span style={{ fontSize: 13, color: '#4B5563', marginLeft: 8 }}>
            &copy; {new Date().getFullYear()} Heather Dillon
          </span>
          <span style={{ fontSize: 11, color: '#374151', marginLeft: 8 }}>
            (also searched as &quot;Purchaseomatic&quot;)
          </span>
        </div>

        <nav style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          {[
            { label: 'Pricing', href: '/pricing' },
            { label: 'Blog', href: '/blog' },
            { label: 'Help', href: '/help' },
            { label: 'Sign in', href: '/login' },
            { label: 'Create account', href: '/signup' },
            { label: 'Privacy Policy', href: '/privacy' },
            { label: 'Terms of Service', href: '/terms' },
            { label: 'support@purchasomatic.com', href: 'mailto:support@purchasomatic.com' },
          ].map(link => (
            <a
              key={link.href}
              href={link.href}
              style={{ fontSize: 13, color: '#6B7280', textDecoration: 'none' }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
