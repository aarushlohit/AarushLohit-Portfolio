import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldIcon, CheckIcon } from './icons.jsx'

const INCIDENTS = [
  {
    id: 'nic-s3waas',
    shortTitle: '379 NIC / S3WaaS Portals & Kanniyakumari',
    title: '379 NIC / S3WaaS Government Portals & Kanniyakumari District Portal',
    severity: '🚨 Critical (CVSS 9.8)',
    type: 'Unauthenticated Admin Takeover & Citizen Data Exposure',
    status: 'CERTIn-92544326 (Fixed) · CERTIn-63616726',
    summary:
      'Identified a critical authentication bypass (CVSS 9.8) in the S3WaaS WordPress platform affecting all 38 Tamil Nadu district portals (including kanniyakumari.nic.in) and 341 additional nic.in hosts. Chained an unauthenticated CF7DB AJAX endpoint (wp_ajax_nopriv_cfdb-login) with default seeded credentials, alongside a stale cached CAPTCHA bypass and an exposed S3WaaS platform image containing a historical database dump (8,500+ citizen feedback records). Kanniyakumari remediation confirmed via CERT-In (CERTIn-92544326); broader 379-portal case registered under CERTIn-63616726.',
    indicators: [
      '38 Tamil Nadu District Portals + 341 nic.in Hosts',
      'CVSS 9.8 Unauthenticated Admin Takeover',
      '8,500+ Citizen Feedback Records Safeguarded',
      'CERT-In Refs: CERTIn-92544326 (Fixed) & CERTIn-63616726',
    ],
  },
  {
    id: 'ferrari-vdp',
    shortTitle: 'Ferrari VDP (MiCollab & Azure)',
    title: 'Ferrari Responsible Disclosure Programme (MiCollab & Azure Origin)',
    severity: '🚨 Critical (CVSS 10.0)',
    type: 'Exposed MiCollab AWV & Cloud Origin Exposure',
    status: 'Responsible Disclosure',
    summary:
      'Submitted coordinated PoC report to Ferrari Security Team covering an exposed MiCollab AWV component (micollab.ferrari.com, v10.3.8) within the vulnerable range for CVE-2026-133323 (CVSS 10.0 unauthenticated command injection), direct Azure App Service origin reachability bypassing Azure Front Door, and publicly reachable MiCollab portal endpoints.',
    indicators: [
      'CVE-2026-133323 Vulnerable Range (CVSS 10.0)',
      'Direct Azure App Service Origin Exposure',
      'WAF / Edge & Front Door Hardening Recommended',
      'Submitted to Ferrari Security Team (Nov 2026)',
    ],
  },
  {
    id: 'wbr-uk',
    shortTitle: 'World Book of Records UK (Backdoors)',
    title: 'World Book of Records UK (worldbookofrecords.uk): 6 Active Web-Root Backdoors',
    severity: '🚨 Critical Severity',
    type: 'Server Compromise & Credential Exposure',
    status: 'Responsible Disclosure',
    summary:
      'Identified 15 security issues (3 Critical) during unauthenticated, read-only reconnaissance on worldbookofrecords.uk (Ref: WBR-BB-2026-001). Discovered six active unauthenticated backdoor scripts in the web root enabling system command execution and file reading, with two exposing live MySQL credentials and source code.',
    indicators: [
      '15 Security Findings (3 Critical)',
      '6 Active Unauthenticated Web-Root Backdoors',
      'Live MySQL Credentials & Source Code Exposure',
      'Ref: WBR-BB-2026-001 (Read-Only Verification)',
    ],
  },
  {
    id: 'nukepc',
    shortTitle: 'NUKEPC.in Support Platform',
    title: 'NUKEPC.in Support Platform (support.nukepc.in)',
    severity: '🛡️ High / Critical',
    type: 'Authorized Security Assessment',
    status: 'Authorized Disclosure',
    summary:
      'Conducted an authorized security assessment on support.nukepc.in, identifying unauthenticated account takeover, mass PII exposure, privilege escalation, and administrative account creation vectors. Delivered a 27-page remediation report using sanitized test values with zero production data impact.',
    indicators: [
      'Unauthenticated Account & Admin Creation Vectors',
      'Mass PII Exposure & Privilege Escalation',
      '27-Page Confidential PoC & Remediation Report',
      'Authorized Assessment with Sanitized Verification',
    ],
  },
  {
    id: 'news-db',
    shortTitle: 'Digital News Network (17+ Critical)',
    title: 'Major Digital News Media Network: Full DB Takeover & 10,000+ Employee PII Exposure',
    severity: '🚨 Critical Severity',
    type: 'Database Takeover & PII Breach Risk',
    status: 'Responsible Disclosure',
    summary:
      'Identified 17+ critical vulnerabilities exposing the backend database of a major digital news network. Verified exposure of over 10,000 employee personal records, including high-resolution identity photos, precise GPS coordinates, personal phone numbers, and official email addresses. Conducted coordinated responsible disclosure to secure user confidentiality and data integrity.',
    indicators: [
      '17+ Critical Vulnerabilities Chained',
      'Full Database Administration Access Risk',
      '10,000+ Employee Records Protected (Photos, GPS, Contacts)',
      'Direct Confidential Remediation Notification',
    ],
  },
  {
    id: 'cms-takeover',
    shortTitle: 'Broadcast News CMS Takeover',
    title: 'Broadcast News Channel Web Portal: Full Administrative / CMS Takeover',
    severity: '🚨 Critical Severity',
    type: 'Editorial Hijacking & Privilege Escalation',
    status: 'Responsible Disclosure',
    summary:
      'Discovered critical privilege escalation vector on a live broadcast news channel portal. Allowed total takeover of editorial and CMS publishing permissions, granting arbitrary headline manipulation, broadcast dissemination hijack risk, and site-wide administrative commandeering.',
    indicators: [
      'Full Administrative / Editor CMS Access',
      'Arbitrary Content & Headline Publishing Risk',
      'Broadcast Integrity Compromise Prevented',
      'Coordinated Notification & Patch Verification',
    ],
  },
  {
    id: 'nptel',
    shortTitle: 'NPTEL Portal (IIT / MoE)',
    title: 'NPTEL Portal (IIT / Ministry of Education)',
    severity: '🏛️ High Severity',
    type: 'Academic Infrastructure Security',
    status: 'Coordinated Disclosure',
    summary:
      'Conducted independent vulnerability assessment across official NPTEL educational courseware infrastructure operated in conjunction with Indian Institutes of Technology (IIT) and Ministry of Education. Delivered structured vulnerability documentation for systemic hardening.',
    indicators: [
      'Official Academic Courseware Infrastructure',
      'Ministry of Education (MoE) / IIT Ecosystem',
      'Responsible Disclosure Protocol Followed',
    ],
  },
  {
    id: 'certin-cases',
    shortTitle: 'CERT-In State Edu & Health Portals',
    title: 'CERT-In Coordinated State Educational & Health Portals',
    severity: '🛡️ National Coordination',
    type: 'Vulnerability Coordination',
    status: 'CERT-In Coordinated',
    summary:
      'Reported and coordinated remediation of vulnerabilities affecting university and state educational databases through the Indian Computer Emergency Response Team (CERT-In).',
    indicators: [
      'Tamilnadu SSLC Vulnerability — Ref: CERTIn-63432926',
      'KNRUH Medical University Portal — Ref: CERTIn-26441226',
      'BPUT Technological University Portal — Ref: CERTIn-19131826',
    ],
  },
]

export function DisclosuresDossier() {
  const [selectedIncident, setSelectedIncident] = useState(INCIDENTS[0].id)
  const active = INCIDENTS.find((i) => i.id === selectedIncident) || INCIDENTS[0]

  return (
    <div className="card-storybook p-6 sm:p-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b-2 border-[#eee3cd] pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2 font-display text-sm text-[#b54a24] font-bold tracking-wide uppercase">
            <ShieldIcon className="h-4 w-4" />
            100+ Standalone Security Discoveries
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#352516]">
            Responsible Vulnerability Disclosures
          </h3>
        </div>
        <span className="font-display text-xs font-bold px-3 py-1 rounded-full bg-[#fcedd7] text-[#824419] border border-[#e4cca3]">
          Outside Bug Bounty Programs
        </span>
      </div>

      <p className="font-sans text-sm sm:text-base leading-relaxed text-[#54402e] mb-8">
        Independent security research focused on web application vulnerabilities, data privacy,
        and database security across news organizations and academic institutions.
      </p>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {INCIDENTS.map((inc) => {
          const isSelected = inc.id === selectedIncident
          return (
            <button
              key={inc.id}
              type="button"
              onClick={() => setSelectedIncident(inc.id)}
              className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer font-display ${
                isSelected
                  ? 'sign-wood !shadow-md translate-y-[-2px]'
                  : 'bg-[#faf4e6] border-[#e2d3b5] text-[#4d3622] hover:bg-[#f3ead3]'
              }`}
            >
              <div className="text-xs font-bold mb-1 opacity-90">{inc.severity}</div>
              <div className="text-sm font-semibold leading-snug">
                {inc.shortTitle || inc.title}
              </div>
            </button>
          )
        })}
      </div>

      {/* Selected Incident View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border-2 border-[#e6d8bc] bg-[#fbf7ed] p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-4 mb-4 border-b border-[#ebdcc2]">
            <div>
              <span className="font-display text-xs font-bold text-[#8c5a2c] uppercase">
                {active.type}
              </span>
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#352516] mt-1">
                {active.title}
              </h4>
            </div>
            <span className="shrink-0 font-display text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
              ✓ {active.status}
            </span>
          </div>

          <p className="font-sans text-sm sm:text-base leading-relaxed text-[#54402e] mb-6">
            {active.summary}
          </p>

          <div>
            <h5 className="font-display text-xs uppercase tracking-wider text-[#7a5430] mb-3 font-bold">
              Key Technical Observations:
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {active.indicators.map((ind, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 font-sans text-xs font-medium text-[#422e1b]"
                >
                  <CheckIcon className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{ind}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
