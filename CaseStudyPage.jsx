import { useParams, Link } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from '../components/Nav'
import SiteFooter from '../components/SiteFooter'
import { CASE_STUDIES } from '../data'

function renderWithEm(text, emPhrase) {
  if (!emPhrase || !text.includes(emPhrase)) return text
  const parts = text.split(emPhrase)
  return <>{parts[0]}<em>{emPhrase}</em>{parts[1]}</>
}

export default function CaseStudyPage() {
  const { id } = useParams()
  const cs = CASE_STUDIES[id]

  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (!cs) {
    return (
      <>
        <Nav back />
        <div style={{ padding: '12rem 4rem', color: 'var(--text-muted)' }}>Case study not found.</div>
        <SiteFooter />
      </>
    )
  }

  return (
    <>
      <Nav back />

      {/* HERO */}
      <div className="cs-hero">
        <div className="cs-tags">
          {cs.tags.map(t => <span className="cs-tag" key={t}>{t}</span>)}
        </div>
        <h1 className="cs-headline">
          {renderWithEm(cs.headline, cs.headlineEm)}
        </h1>
        <p className="cs-subhead">{cs.subhead}</p>
        <div className="cs-meta">
          {Object.entries(cs.meta).map(([key, val]) => (
            <div className="cs-meta-item" key={key}>
              <div className="cs-meta-label">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
              <div className="cs-meta-value">{val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* METRICS BAR */}
      <div className="cs-metrics-bar">
        {cs.metrics.map((m, i) => (
          <div className="cs-metric" key={i}>
            <div className="cs-metric-num">{m.num}</div>
            <div className="cs-metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      {/* 01 PROBLEM */}
      {cs.problem && (
        <section className="cs-section">
          <div className="cs-sec-label">01 &middot; The Problem</div>
          <h2 className="cs-sec-heading">{cs.problem.heading}</h2>
          {cs.problem.intro && <p className="cs-intro">{cs.problem.intro}</p>}
          <div className="grid-3">
            {cs.problem.cards.map(c => (
              <div className="pain-card" key={c.num}>
                <div className="pain-num">{c.num}</div>
                <div className="pain-title">{c.title}</div>
                <div className="pain-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 02 BEFORE VS AFTER */}
      {cs.bva && (
        <section className="cs-section">
          <div className="cs-sec-label">02 &middot; Before vs After</div>
          <h2 className="cs-sec-heading">{cs.bva.heading}</h2>
          <div className="grid-2">
            {cs.bva.before && (
              <div className="bva-col before">
                <div className="bva-head">
                  <div className="bva-icon x">&#10005;</div>
                  <div className="bva-title">Before</div>
                </div>
                <ul className="bva-steps">
                  {cs.bva.before.steps.map((s, i) => (
                    <li key={i}>
                      <span className="step-num">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="bva-outcome">{cs.bva.before.outcome}</div>
              </div>
            )}
            {cs.bva.after && (
              <div className="bva-col after">
                <div className="bva-head">
                  <div className="bva-icon ok">&#10003;</div>
                  <div className="bva-title">After</div>
                </div>
                <ul className="bva-steps">
                  {cs.bva.after.steps.map((s, i) => (
                    <li key={i}>
                      <span className="step-num">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="bva-outcome">{cs.bva.after.outcome}</div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 03 EXECUTION */}
      {cs.execution && (
        <section className="cs-section">
          <div className="cs-sec-label">03 &middot; Execution</div>
          <h2 className="cs-sec-heading">{cs.execution.heading}</h2>
          <div className="grid-3">
            {cs.execution.steps.map(s => (
              <div className="exec-card" key={s.num}>
                <div className="exec-num">{s.num}</div>
                <div className="exec-title">{s.title}</div>
                <div className="exec-desc">{s.desc}</div>
              </div>
            ))}
          </div>
          {cs.execution.quote && (
            <div className="quote-block">
              <div className="quote-mark">&ldquo;</div>
              <div className="quote-text">
                {renderWithEm(cs.execution.quote.text, cs.execution.quote.em)}
              </div>
              <div className="quote-attr">{cs.execution.quote.attr}</div>
            </div>
          )}
        </section>
      )}

      {/* 04 RESULTS */}
      {cs.results && (
        <section className="cs-section">
          <div className="cs-sec-label">04 &middot; Results</div>
          <h2 className="cs-sec-heading">What changed</h2>
          <div className="grid-2">
            {cs.results.map((r, i) => (
              <div className="result-card" key={i}>
                <div className="result-num">{r.num}</div>
                <div>
                  <div className="result-label">{r.label}</div>
                  <div className="result-desc">{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER NAV */}
      <div className="cs-footer-nav">
        <Link to="/#work" className="cs-back-link">&#8592; All Case Studies</Link>
        <a href="mailto:theresa.bfadele@gmail.com" className="cs-cta">Get in Touch &#8594;</a>
      </div>

      <SiteFooter />
    </>
  )
}
