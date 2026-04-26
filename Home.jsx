import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import SiteFooter from '../components/SiteFooter'
import { CARDS } from '../data'

const HOME_METRICS = [
  { num: '$500M', label: 'Renewals driven through CX process design' },
  { num: '£113.7M', label: 'Revenue tracked via ops dashboards built from scratch' },
  { num: '97%', label: 'Contract retention rate across managed portfolio' },
  { num: '30 min', label: 'Systems approval TAT, down from 2 hours via automation' },
]

const EXPERTISE_TAGS = [
  'CX Operations', 'Process Design', 'Incident Management', 'GTM Strategy',
  'Revenue Operations', 'Workflow Automation', 'Customer Onboarding', 'SLA Management',
  'Fraud Frameworks', 'Stakeholder Management', 'Data Analysis', 'B2B SaaS',
]

const TOOLS_TAGS = [
  'Salesforce', 'HubSpot', 'Zendesk', 'Datadog', 'Jira', 'Miro', 'Notion',
  'SQL', 'Python', 'Excel', 'Slack Workflow Builder', 'n8n', 'Google Apps Script',
  'Count', 'Lightdash', 'Intercom', 'Google Workspace', 'Microsoft Office',
]

const SKILLS = [
  {
    title: 'Operations & Strategy',
    items: ['CX Operations Design', 'Process Mapping & Documentation', 'Incident & Escalation Management', 'SLA Management', 'GTM Strategy', 'ICP Segmentation', 'Revenue Operations'],
  },
  {
    title: 'Customer Success',
    items: ['Enterprise Account Management', 'Customer Onboarding', 'Retention Playbook Design', 'QBR & Commercial Negotiation', 'Stakeholder Management', 'B2B Partner Management', 'Technical Troubleshooting'],
  },
  {
    title: 'Data & Automation',
    items: ['SQL', 'Python', 'Excel & Advanced Reporting', 'Salesforce & HubSpot', 'Workflow Automation', 'Dashboard Building (Count, Lightdash)', 'API Debugging'],
  },
  {
    title: 'Compliance & Risk',
    items: ['Fraud Detection Frameworks', 'KYB / KYC / AML Screening', 'PEP Identification', 'SEC Regulatory Compliance', 'Audit-Ready Record Keeping', 'Payment Gateway Operations', 'Auth0 / MFA Management'],
  },
]

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="home-hero">
        <div className="hero-label">CX Operations &amp; Strategy</div>
        <h1 className="hero-title">
          I build the operations that make customer experience <em>actually work.</em>
        </h1>
        <p className="hero-bio">
          Senior CX &amp; Operations professional with 5+ years designing the systems, frameworks and processes that drive retention, reduce friction and connect customer experience directly to revenue.
        </p>
        <div className="hero-ctas">
          <a href="#work" className="btn-primary">View Case Studies</a>
          <a href="#contact" className="btn-secondary">Get in Touch</a>
        </div>
      </section>

      {/* METRICS */}
      <section className="home-metrics">
        {HOME_METRICS.map((m, i) => (
          <div className="home-metric" key={i}>
            <div className="home-metric-num">{m.num}</div>
            <div className="home-metric-label">{m.label}</div>
          </div>
        ))}
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div>
          <div className="about-divider" />
          <h2 className="about-heading">Hi, I&apos;m Theresa <em>&#128075;</em></h2>
          <p className="about-text">
            I specialise in building the operational backbone that turns good customer experience into measurable commercial outcomes. From scaling support infrastructure in regulated fintechs to designing GTM frameworks for early-stage startups, I have always worked at the intersection of CX and commercial impact.
          </p>
          <p className="about-text">
            At the core of how I work is a belief that the best customer experiences are built, not just managed. I combine customer advocacy, proactive problem-solving and process efficiency to create experiences that genuinely work for end-users inside product-led companies.
          </p>
          <p className="about-text">
            My MSc research paper focused on an event study analysis of the FTX collapse, its impact on the rollout of CBDCs, and the need for regulatory safeguards for DeFi activities. It won the prestigious Surrey Business School Best Final Project Award. Separately, my research on Innovation Strategy at Barclays was published and has since reached 320+ readers across 40 countries.
          </p>
          <p className="about-text">
            Outside work, I love to read and crime thrillers are my favourite genre. I got through 30 last year and I&apos;m gunning for 50 this year (6 in so far). I cook, I embark on side quests, and lately that&apos;s meant vibe coding tools that make my work and personal life a bit more functional.
          </p>
        </div>
        <div className="about-right">
          <div>
            <div className="tag-group-label">What I do</div>
            <div className="tag-group">
              {EXPERTISE_TAGS.map(t => <span className="tag" key={t}>{t}</span>)}
            </div>
          </div>
          <div>
            <div className="tag-group-label">Tools &amp; Stack</div>
            <div className="tag-group">
              {TOOLS_TAGS.map(t => <span className="tag" key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="work-section" id="work">
        <div className="section-label">Case Studies</div>
        <h2 className="section-heading">Things I&apos;ve built <em>and the results.</em></h2>
        <div className="work-grid">
          {CARDS.map(card => (
            <Link to={`/case/${card.id}`} className="work-card" key={card.id}>
              <div className="work-card-number">{card.num}</div>
              <div className="work-card-title">{card.title}</div>
              <div className="work-card-desc">{card.desc}</div>
              <div className="work-card-footer">View case study</div>
            </Link>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <div className="section-label">Skills</div>
        <h2 className="section-heading">What I bring <em>to the table.</em></h2>
        <div className="skills-grid">
          {SKILLS.map(group => (
            <div key={group.title}>
              <div className="skill-group-title">{group.title}</div>
              <ul className="skill-list">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="section-label">Contact</div>
          <h2 className="contact-heading">Let&apos;s make operations <em>work.</em></h2>
          <p className="contact-text">
            Open to full-time CX Operations, Strategy and Process Improvement roles within the UK, preferably within London, Birmingham, Nottingham and Manchester.
          </p>
          <p className="contact-text-2">
            If you&apos;re working on something interesting, let&apos;s talk. Reach out on LinkedIn or drop me a message directly.
          </p>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/theresa-fadele/" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-link-icon">in</span>
              <div>
                <div>linkedin.com/in/theresa-fadele</div>
                <div className="contact-link-label">Connect on LinkedIn &#8594;</div>
              </div>
            </a>
            <a href="mailto:theresa.bfadele@gmail.com" className="contact-link">
              <span className="contact-link-icon">&#9993;</span>
              <div>
                <div>theresa.bfadele@gmail.com</div>
                <div className="contact-link-label">Send a message &#8594;</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
