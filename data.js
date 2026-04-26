export const CASE_STUDIES = 
{
  "runa-cx-ops": {
    "tags": [
      "CX Operations",
      "Process Design",
      "Systems Reliability"
    ],
    "headline": "Mapping support operations from scratch to build a system that scales",
    "headlineEm": "from scratch",
    "subhead": "Runa's customer support function was running entirely on tribal knowledge. With 95+ tickets weekly across a complex B2B2C product, the team was one bad hire or one team departure away from serious operational risk. Everything needed to be written down and rebuilt properly.",
    "meta": {
      "role": "Senior CX Analyst (GTM)",
      "company": "B2B Payments Platform",
      "timeline": "Ongoing",
      "stack": "Miro · Notion · Zendesk · Datadog · Slack · Google Workspace · Loom"
    },
    "metrics": [
      {
        "num": "95+",
        "label": "Tickets Handled Weekly at SLA Compliance"
      },
      {
        "num": "1",
        "label": "Single Source of Truth, Built from Nothing"
      },
      {
        "num": "100%",
        "label": "Support Functions Embedded into Systems Reliability"
      }
    ],
    "problem": {
      "heading": "Tribal knowledge is not a support strategy",
      "intro": "Without documented processes, the quality of a customer's experience depended entirely on which team member picked up the ticket. Complex issues including API debugging, Auth0 authentication failures, MFA resets and payment gateway errors were handled differently every time, with no consistency and no audit trail.",
      "cards": [
        {
          "num": "01",
          "title": "No process documentation",
          "desc": "Support functions ran entirely on institutional knowledge held by individuals. There was no written source of truth, meaning new hires took far longer to reach competency and knowledge walked out the door when people left."
        },
        {
          "num": "02",
          "title": "Inconsistent ticket handling",
          "desc": "Complex issues like API errors, Auth0 authentication failures and payment gateway faults were resolved differently by different team members, creating inconsistent customer experiences and unpredictable resolution times."
        },
        {
          "num": "03",
          "title": "No SLA framework",
          "desc": "Without clear escalation paths and defined resolution standards, SLA compliance was reactive. The team was firefighting rather than operating to a design, and it showed in the inconsistency of outcomes."
        }
      ]
    },
    "bva": {
      "heading": "What the support function looked like, then and now",
      "before": {
        "steps": [
          "Ticket raised, assigned based on availability not expertise",
          "Team member applies own judgment and past experience",
          "Resolution quality varies significantly by individual",
          "No audit trail, learnings stay with individuals",
          "New hires take months to reach full competency"
        ],
        "outcome": "95+ tickets weekly managed by instinct, not by design."
      },
      "after": {
        "steps": [
          "Ticket raised, categorised against documented issue taxonomy",
          "Correct resolution process followed from the documented playbook",
          "Consistent resolution experience regardless of who handles the ticket",
          "SLA compliance tracked and maintained systematically",
          "New hires onboarded against the same documented standard"
        ],
        "outcome": "95+ tickets weekly handled consistently at SLA. Knowledge in the system, not in heads."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "End-to-End Process Mapping",
          "desc": "Mapped all customer support functions end-to-end using Miro and Notion, covering the full ticket lifecycle from intake to resolution for each issue type. API debugging, Auth0 authentication failures, MFA resets and payment gateway errors each received their own documented resolution path, escalation trigger and SLA expectation."
        },
        {
          "num": "02",
          "title": "Documentation and Knowledge Base",
          "desc": "Built a centralised knowledge base in Notion functioning as the single source of truth for the support team. Maintained in Google Workspace with version control and team access via Slack. Loom training videos recorded for key processes to support faster onboarding and independent reference for existing team members."
        },
        {
          "num": "03",
          "title": "Systems Reliability Integration",
          "desc": "Contributed the process documentation directly to Runa's company-wide Systems Reliability project, ensuring CX operations were embedded into the broader infrastructure improvement programme rather than existing as a siloed team artefact. Zendesk and Datadog used throughout for ticket tracking and monitoring alignment."
        }
      ],
      "quote": {
        "text": "Good documentation is not about covering your back. It is about making sure  the team can operate at full capacity  regardless of who is in the room.",
        "em": "the team can operate at full capacity",
        "attr": "Theresa Fadele, Senior CX Analyst (GTM)"
      }
    },
    "results": [
      {
        "num": "95+",
        "label": "Weekly Tickets at SLA Compliance",
        "desc": "Support volume maintained at 95+ tickets weekly with consistent SLA compliance, managed systematically rather than reactively."
      },
      {
        "num": "1",
        "label": "Single Source of Truth, Built from Nothing",
        "desc": "A centralised Notion knowledge base now covers the full support function. Every resolution path, escalation trigger and SLA standard is documented and accessible to all team members."
      },
      {
        "num": "100%",
        "label": "CX Processes in Systems Reliability",
        "desc": "CX operations documentation integrated directly into Runa's company-wide Systems Reliability project, ensuring support processes are treated as infrastructure, not afterthoughts."
      },
      {
        "num": "↓",
        "label": "New Hire Ramp Time Reduced",
        "desc": "Structured documentation and Loom training videos significantly reduced time for new support team members to reach full competency, removing dependence on shadowing and word of mouth."
      }
    ]
  },
  "runa-incident": {
    "tags": [
      "Incident Management",
      "Fraud Frameworks",
      "Escalation Design"
    ],
    "headline": "Building the framework that stopped fraud incidents becoming crises",
    "headlineEm": "becoming crises",
    "subhead": "With 50+ critical product incidents monthly and no shared playbook, Engineering, FinOps and Security were responding reactively, each team operating in isolation. The fix was not more people. It was a clearer system.",
    "meta": {
      "role": "Senior CX Analyst (GTM)",
      "company": "B2B Payments Platform",
      "timeline": "Ongoing",
      "stack": "Notion · Miro · Zendesk · Datadog · Slack"
    },
    "metrics": [
      {
        "num": "50+",
        "label": "Critical Incidents Monthly, Now Resolved with Clear Ownership"
      },
      {
        "num": "3",
        "label": "Teams Aligned: Engineering, FinOps and Security"
      },
      {
        "num": "100%",
        "label": "Global RX Team Enabled to Resolve Independently"
      }
    ],
    "problem": {
      "heading": "Incidents were being managed by instinct, not by design",
      "intro": "When a fraud or security incident hit, no one was quite sure whose job it was to lead. Engineering, FinOps and Security were each responding based on their own judgment, with no shared triage protocol, no escalation path, and no documented process for managing customer communications during outages.",
      "cards": [
        {
          "num": "01",
          "title": "No shared escalation framework",
          "desc": "When incidents escalated, teams defaulted to ad-hoc Slack messages to whoever seemed most relevant. Decision ownership was unclear, which meant critical time was lost in the first minutes of every incident."
        },
        {
          "num": "02",
          "title": "50+ critical incidents monthly",
          "desc": "High volume of product incidents spanning fraud alerts, payment gateway failures and authentication errors, with no documented triage process. Each incident was being solved from scratch rather than from a repeatable playbook."
        },
        {
          "num": "03",
          "title": "Uncoordinated customer communications",
          "desc": "During outages, customer-facing teams had no protocol for what to communicate or when. Updates were inconsistent, sometimes contradictory, and reactive, which increased customer anxiety rather than managing it."
        }
      ]
    },
    "bva": {
      "heading": "From reactive to designed",
      "before": {
        "steps": [
          "Incident detected, Slack ping sent to multiple teams simultaneously",
          "Teams respond in parallel with no clear lead assigned",
          "Ownership debated mid-incident, wasting critical response time",
          "Resolution delayed, customer communications inconsistent",
          "No post-incident documentation or learnings captured"
        ],
        "outcome": "Every incident felt like the first one. No institutional memory, no speed."
      },
      "after": {
        "steps": [
          "Incident flagged, type identified against runbook taxonomy",
          "Runbook activated, designated lead assigned immediately",
          "Clear decision ownership across Engineering, FinOps and Security",
          "Coordinated resolution with proactive customer communications protocol",
          "Post-incident review captured in Notion for team learning"
        ],
        "outcome": "Faster resolution, clearer ownership, better customer experience at every severity level."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Incident Runbook Development",
          "desc": "Built a library of incident runbooks for the Fraud and Security Taskforce covering the most frequent incident types: fraud alerts, payment gateway failures, Auth0 authentication errors and MFA-related issues. Each runbook includes triage steps, severity classification, resolution actions and escalation triggers, documented in Notion with Datadog used for monitoring and alerting."
        },
        {
          "num": "02",
          "title": "Escalation Framework Design",
          "desc": "Defined decision ownership explicitly across Engineering, FinOps and Security, mapping each incident type to a designated lead team. Removed the ambiguity that was slowing response at the critical first-minute window. Frameworks mapped in Miro and embedded into Slack channel structures for fast access during live incidents."
        },
        {
          "num": "03",
          "title": "Team Enablement",
          "desc": "Developed Incident Management Tool training documentation and delivered enablement sessions for the Global RX team. The goal was for every team member to be able to independently identify, triage and begin resolving product issues without needing to escalate to a senior for the first steps."
        }
      ],
      "quote": {
        "text": "An incident framework only works when everyone knows exactly what to do  before the incident happens . The goal was to make the right response automatic.",
        "em": "before the incident happens",
        "attr": "Theresa Fadele, Senior CX Analyst (GTM)"
      }
    },
    "results": [
      {
        "num": "50+",
        "label": "Critical Incidents Monthly Resolved with Clarity",
        "desc": "Every critical incident now has a designated lead, a documented resolution path and a clear ownership structure from the moment it is flagged, regardless of type or severity."
      },
      {
        "num": "3",
        "label": "Teams Aligned Under One Framework",
        "desc": "Engineering, FinOps and Security now operate from the same escalation framework, with no overlap and no ownership gaps during high-pressure incidents."
      },
      {
        "num": "100%",
        "label": "Global RX Team Enabled",
        "desc": "Following training and documentation rollout, the full Global RX team can independently track and resolve product issues without senior escalation for standard incident types."
      },
      {
        "num": "<1hr",
        "label": "Customer Outage Response Time, down from 5 hours",
        "desc": "A 5-hour customer outage that had gone unresolved due to unclear escalation paths was reduced to under 1 hour once the formal SLA framework (Urgent 1hr, High 24hr, Normal 48hr) and escalation protocols were applied, demonstrating the direct commercial value of fast CX triage."
      }
    ]
  },
  "zealpay-gtm": {
    "tags": [
      "GTM Strategy",
      "Market Research",
      "Revenue Operations"
    ],
    "headline": "How structured GTM research helped close a Series A in 4 months",
    "headlineEm": "Series A in 4 months",
    "subhead": "ZealPay had a strong product and an ambitious UK expansion plan. What it did not have was validated market research, a defined ICP, or a repeatable outbound motion. That is where I came in.",
    "meta": {
      "role": "Go-To-Market Strategy Lead",
      "company": "Fintech Startup, Payments and Loyalty",
      "timeline": "4 months",
      "stack": "HubSpot · Microsoft Word · Excel"
    },
    "metrics": [
      {
        "num": "85%",
        "label": "SME Conversion and Onboarding Rate"
      },
      {
        "num": "60+",
        "label": "SMEs Onboarded onto the Platform"
      },
      {
        "num": "$4M",
        "label": "Series A Secured, January 2024"
      }
    ],
    "problem": {
      "heading": "A strong product with no market proof behind it",
      "intro": "ZealPay had been recognised by Visa and the World Bank for its technology, but UK expansion was still largely hypothesis-led. Without field research, validated product-market fit, or a structured commercial narrative, the path to a Series A was genuinely unclear.",
      "cards": [
        {
          "num": "01",
          "title": "No validated UK market fit",
          "desc": "The team had a compelling product vision but no field evidence that UK SMEs in beauty, wellness and service sectors would pay for it. Expansion decisions were being made without primary data."
        },
        {
          "num": "02",
          "title": "No scalable outbound process",
          "desc": "New business relied on organic interest and word of mouth. There was no structured outreach motion, no conversion tracking, and no way to identify which SME segments were most likely to adopt the product."
        },
        {
          "num": "03",
          "title": "Gaps in the investor narrative",
          "desc": "Without market sizing data, competitor positioning, or real conversion figures, the Series A story lacked the commercial proof investors would need. The research had to come before the funding conversation."
        }
      ]
    },
    "bva": {
      "heading": "From hypothesis to a validated market entry",
      "before": {
        "steps": [
          "Product pitched without any field validation",
          "No ICP definition or segment prioritisation",
          "Ad-hoc outreach with no tracking or conversion logic",
          "No TAM/SAM/SOM sizing for investor conversations",
          "Onboarding delivered inconsistently across SMEs"
        ],
        "outcome": "Expansion moving too slowly with no clear commercial proof point."
      },
      "after": {
        "steps": [
          "+ primary field interviews conducted across UK SMEs",
          "ICP defined: beauty, wellness and service-sector businesses",
          "Structured outbound to 100+ SMEs with conversion tracking",
          "Full TAM/SAM/SOM analysis and competitive map delivered",
          "Product demos and full onboarding delivered to 60+ businesses"
        ],
        "outcome": "85% conversion rate. $4M Series A secured. Market validated."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Market Research and ICP Validation",
          "desc": "Conducted 60+ primary field interviews with UK SMEs across beauty, wellness and personal services. Mapped core pain points: fragmented loyalty tools, no offline data visibility, and expensive SaaS subscriptions. Produced a full competitive analysis against Booksy, Fresha, Treatwell and Acuity, positioning ZealPay as the only platform combining offline payments, loyalty and analytics at an accessible price point."
        },
        {
          "num": "02",
          "title": "TAM/SAM/SOM Market Sizing",
          "desc": "Built out full market sizing covering the global loyalty management market, valued at $10.67 billion in 2022 and projected to exceed $20 billion by 2030. Quantified the UK-specific addressable opportunity across 48,000+ hair and beauty businesses to anchor the Series A narrative with credible, primary-research-backed data."
        },
        {
          "num": "03",
          "title": "Outbound Motion and Onboarding",
          "desc": "Ran structured outbound calls and email campaigns to 100+ UK SMEs, tailoring the pitch to each segment's specific pain points from the field research. Delivered product demos and technical onboarding to 60+ businesses, guiding owners through payment terminal setup, platform integration and loyalty configuration."
        }
      ],
      "quote": {
        "text": "The research did not just validate the market. It gave the founders  the data they needed  to walk into a Series A conversation with confidence and the numbers to back it up.",
        "em": "the data they needed",
        "attr": "Theresa Fadele, Go-To-Market Strategy Lead"
      }
    },
    "results": [
      {
        "num": "85%",
        "label": "SME Conversion and Onboarding Rate",
        "desc": "Across 100+ outbound-contacted UK SMEs, 85% converted and successfully onboarded onto the ZealPay platform, validating both the product and the outreach approach."
      },
      {
        "num": "$4M",
        "label": "Series A Secured",
        "desc": "ZealPay closed its Series A in January 2024. The field research, market sizing and conversion data produced during this engagement were central to the investor narrative."
      },
      {
        "num": "60+",
        "label": "SMEs Successfully Onboarded",
        "desc": "Over 60 UK businesses guided through full platform onboarding including payment terminal setup, loyalty configuration and post-onboarding support."
      },
      {
        "num": "3rd",
        "label": "In Total Funding Among 18 Active Competitors",
        "desc": "ZealPay now ranks 9th by market presence among 18 active competitors and 3rd in total funding raised, built on the commercial foundation laid during this expansion phase."
      }
    ]
  },
  "runa-automation": {
    "tags": [
      "Workflow Automation",
      "Revenue Operations",
      "Process Design"
    ],
    "headline": "From 2-hour bottleneck to 30-minute turnaround",
    "headlineEm": "30-minute turnaround",
    "subhead": "Two separate manual processes were quietly eating Runa's operational capacity every single day. Internal approvals were taking up to 2 hours. Demo requests were being routed by hand. Both were fixable with the right system behind them.",
    "meta": {
      "role": "Senior CX Analyst (GTM)",
      "company": "B2B Payments Platform",
      "timeline": "Ongoing",
      "stack": "Slack Workflow Builder · HubSpot · Salesforce · Zendesk · ChatGPT"
    },
    "metrics": [
      {
        "num": "30 min",
        "label": "Systems Approval TAT, down from 2 hours"
      },
      {
        "num": "60",
        "label": "SQLs Processed Monthly, Zero Manual Routing"
      },
      {
        "num": "0",
        "label": "Manual Lead Routing Steps Remaining"
      }
    ],
    "problem": {
      "heading": "Manual processes quietly eating operational capacity",
      "intro": "Two bottlenecks were slowing the team down every day. Internal access approvals required manual back-and-forth across Slack with no routing logic, while demo request qualification relied entirely on the sales team manually reviewing and assigning every lead. Neither process had been designed intentionally. They had simply accumulated.",
      "cards": [
        {
          "num": "01",
          "title": "2-hour systems approval TAT",
          "desc": "Account access requests, Prod-Eng escalations and product onboarding approvals all required manual coordination with no structured routing. Requests sat in Slack threads waiting for the right person to pick them up."
        },
        {
          "num": "02",
          "title": "100% manual lead routing",
          "desc": "Every incoming demo request had to be manually reviewed, assessed for qualification, and assigned to the right rep. With up to 60 SQLs monthly, this was consuming hours of sales capacity that should have been spent on conversations."
        },
        {
          "num": "03",
          "title": "No qualification logic",
          "desc": "Without automated scoring, unqualified leads were landing in the same queue as high-intent prospects. The team had no way to prioritise without reviewing every single request manually first."
        }
      ]
    },
    "bva": {
      "heading": "What the process looked like, then and now",
      "before": {
        "steps": [
          "Access request submitted via ad-hoc Slack message",
          "Team member manually identifies the right approver",
          "Back-and-forth to confirm context and access level",
          "Approval granted, average turnaround 2 hours",
          "No audit trail, no tracking"
        ],
        "outcome": "2-hour delays on routine internal operations, every single day."
      },
      "after": {
        "steps": [
          "Request submitted via structured Slack Workflow form",
          "Auto-routing based on request type to the correct approver",
          "Approver receives structured context, no back-and-forth needed",
          "Approval granted, average turnaround 30 minutes",
          "Full audit trail maintained automatically"
        ],
        "outcome": "75% reduction in TAT. Zero manual triage. Full traceability."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Slack Workflow Builder Automations",
          "desc": "Built automated Slack workflows covering account access requests, Prod-Eng escalations and product onboarding approvals. Each request type routes automatically to the correct team based on structured form inputs, with no manual triage and no Slack ping hunting required."
        },
        {
          "num": "02",
          "title": "Demo Qualification Automation",
          "desc": "Integrated HubSpot, Salesforce and ChatGPT to automate the demo request qualification workflow. Incoming requests are now scored against qualification criteria automatically. Qualified leads are booked directly into the sales calendar. Unqualified leads are filtered into a nurture path, with no manual review required at any point."
        },
        {
          "num": "03",
          "title": "Process Documentation",
          "desc": "Mapped the full automation logic in Miro and Notion so the system could be maintained, updated and scaled by any team member without needing to reverse-engineer it. Documentation covers edge cases, escalation paths and version history throughout."
        }
      ],
      "quote": {
        "text": "Automation only works if the process underneath it is clean.  I fixed the process first , then built the automation on top, not the other way around.",
        "em": "I fixed the process first",
        "attr": "Theresa Fadele, Senior CX Analyst (GTM)"
      }
    },
    "results": [
      {
        "num": "30 min",
        "label": "Systems Approval Turnaround",
        "desc": "Down from 2 hours. Account access, Prod-Eng escalations and product onboarding approvals now complete in under half an hour with no manual coordination required."
      },
      {
        "num": "60",
        "label": "SQLs Processed Monthly",
        "desc": "Up to 60 Sales Qualified Leads now processed and booked monthly through the automated qualification workflow, with zero manual routing by the sales team."
      },
      {
        "num": "0",
        "label": "Manual Lead Routing Steps",
        "desc": "Manual lead review and assignment fully eliminated. The sales team now spends that capacity on qualified conversations rather than inbox triage."
      },
      {
        "num": "100%",
        "label": "Documentation Coverage",
        "desc": "Full process documentation delivered in Miro and Notion, ensuring the automation can be maintained and extended by any team member independently."
      }
    ]
  },
  "runa-credit": {
    "tags": [
      "Workflow Automation",
      "CX Operations",
      "Finance-CX Integration"
    ],
    "headline": "Replacing manual credit tracking with an end-to-end automated request pipeline",
    "headlineEm": "end-to-end automated request pipeline",
    "subhead": "Credit requests at Runa were being raised informally across Slack, tracked inconsistently in spreadsheets, and had no reliable way to surface when something had been sitting unresolved for too long. Finance and CX Ops were spending significant time chasing status updates that a well-built system could handle automatically.",
    "meta": {
      "role": "Senior CX Analyst (GTM)",
      "company": "B2B Payments Platform",
      "timeline": "Ongoing",
      "stack": "Slack Workflow Builder · Google Apps Script · n8n · Zendesk · Claude AI · Python · Loom"
    },
    "metrics": [
      {
        "num": "0",
        "label": "Manual Follow-ups Required After Deployment"
      },
      {
        "num": "5 days",
        "label": "Automatic Escalation Trigger for Pending Requests"
      },
      {
        "num": "100%",
        "label": "Audit Trail Coverage Across All Credit Requests"
      }
    ],
    "problem": {
      "heading": "A process held together by memory and manual chasing",
      "intro": "The credit request process at Runa had no infrastructure behind it. Requests came in through informal Slack messages, were manually logged in spreadsheets by whoever picked them up first, and had no escalation logic when something went quiet. Finance and CX Ops had no shared visibility, and the team was spending real time every week on follow-ups that should have been automatic.",
      "cards": [
        {
          "num": "01",
          "title": "No structured intake process",
          "desc": "Credit requests arrived informally across different Slack channels with no standard format, no required fields, and no guarantee the right person would see them. Inconsistent information meant manual back-and-forth before anything could be actioned."
        },
        {
          "num": "02",
          "title": "No audit trail or central log",
          "desc": "Requests were tracked in spreadsheets maintained inconsistently across the team. There was no single source of truth for Finance or CX Ops, no status tracking, and no way to know at a glance what was open, resolved or overdue."
        },
        {
          "num": "03",
          "title": "Manual chasing, no escalation logic",
          "desc": "When a request went quiet, someone had to remember to follow up. There was no automated reminder system and no escalation trigger, which meant requests could sit unresolved for days without anyone being alerted. Unresolved requests were directly impacting CX CSAT scores and SLA compliance across the team."
        }
      ]
    },
    "bva": {
      "heading": "What the credit request journey looked like, then and now",
      "before": {
        "steps": [
          "Request raised informally via Slack message",
          "Manually logged in a spreadsheet by whoever saw it first",
          "No unique ID, no timestamp, no status field",
          "Someone manually follows up when it goes quiet",
          "No audit trail and no Finance-CX shared visibility"
        ],
        "outcome": "Requests falling through the gaps. Hours spent on manual chasing every week."
      },
      "after": {
        "steps": [
          "Request submitted via structured Slack Workflow form with required fields",
          "Automatically logged to a central Google Sheet with a unique ID and timestamp",
          "Status tracked in real time, visible to both Finance and CX Ops",
          "Daily trigger checks for requests pending 5 or more days and fires automatic reminder",
          "Full audit trail maintained automatically, no manual input required"
        ],
        "outcome": "Fully self-managing process. No manual chasing. Complete visibility for both teams."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Structured Intake via Slack Workflow Builder",
          "desc": "Built a structured form in Slack Workflow Builder that standardised how credit requests are submitted. Required fields (order ID, customer ID, refund amount, currency, breakage %) ensure Finance has everything needed to action immediately. A cn_submitted tag is applied in Zendesk on submission to prevent duplicate requests firing regardless of how many times the ticket is updated afterward. Full UAT was run in a dedicated test channel before live rollout."
        },
        {
          "num": "02",
          "title": "Automated Logging and Escalation via Google Apps Script",
          "desc": "Built a Google Apps Script that automatically logs every submission to a central Google Sheet with a unique request ID, timestamp and status field. A daily trigger runs every morning to check for any request pending five or more days and fires an automatic reminder to the relevant Slack channel, removing the need for any manual follow-up."
        },
        {
          "num": "03",
          "title": "Training and Adoption via Loom",
          "desc": "Prepared Loom training videos walking Finance and CX Ops through the new process end-to-end, covering how to submit requests, how to read the central log, and what the escalation reminders look like in practice. Used Claude AI throughout the build process to support scripting and documentation. Python used for data validation logic within the pipeline."
        }
      ],
      "quote": {
        "text": "The best operational systems are the ones  nobody has to think about . They just work, the audit trail exists, and everyone has the visibility they need without asking for it.",
        "em": "nobody has to think about",
        "attr": "Theresa Fadele, Senior CX Analyst (GTM)"
      }
    },
    "results": [
      {
        "num": "0",
        "label": "Manual Follow-ups Required",
        "desc": "The daily trigger and automatic reminder system fully eliminated the need for anyone to manually chase the status of a pending credit request after deployment."
      },
      {
        "num": "5 days",
        "label": "Automatic Escalation Trigger",
        "desc": "Any request pending for five or more days now automatically surfaces in the relevant Slack channel, ensuring nothing goes quiet without being flagged."
      },
      {
        "num": "100%",
        "label": "Audit Trail Coverage",
        "desc": "Every credit request submitted through the pipeline is automatically logged with a unique ID, timestamp and status, giving Finance and CX Ops a shared, reliable source of truth for the first time."
      },
      {
        "num": "36 hrs",
        "label": "Ticket Resolution Time Against a 72-Hour Target",
        "desc": "The automation halved resolution time, bringing the team to 36 hours against a 72-hour SLA target and directly improving CX CSAT scores that had been impacted by unresolved manual requests."
      },
      {
        "num": "1",
        "label": "Fully Self-Managing System with Confirmed Adoption",
        "desc": "The end-to-end pipeline runs without manual intervention. Rollout communicated to both RX and Finance teams with full documentation. The AR team confirmed positive reception and requested a follow-up feedback session post-deployment."
      }
    ]
  },
  "rodd-gunn": {
    "tags": [
      "CS Operations",
      "Team Development",
      "Performance Reporting"
    ],
    "headline": "Lifting CSAT from 65% to 91% by rebuilding the team's operational foundation",
    "headlineEm": "rebuilding the team's operational foundation",
    "subhead": "Managing 15 corporate accounts across five markets while simultaneously rebuilding how the team operated, measured performance and trained new hires. The 97% renewals rate and the CSAT jump were not accidents. They came from having a system underneath them.",
    "meta": {
      "role": "Customer Success Lead",
      "company": "Global Retail and Corporate Accounts",
      "timeline": "2 years",
      "stack": "Adyen · Salesforce · Zendesk · Viare · Excel"
    },
    "metrics": [
      {
        "num": "91%",
        "label": "CSAT, up from 65%"
      },
      {
        "num": "97%",
        "label": "Contract Renewals Rate Across Portfolio"
      },
      {
        "num": "100%",
        "label": "Probation Pass Rate for All Managed Hires"
      }
    ],
    "problem": {
      "heading": "A portfolio generating real revenue with no operational infrastructure beneath it",
      "intro": "Rodd and Gunn's corporate account function was managing 15 accounts across five markets with no shared playbooks, no consistent training standard for new hires, and no structured approach to measuring team performance. CSAT sat at 65%. Without a systematic change to how the team operated, neither customer satisfaction nor retention could improve reliably.",
      "cards": [
        {
          "num": "01",
          "title": "CSAT at 65%, no improvement path",
          "desc": "Customer satisfaction was below an acceptable threshold, but without performance data being tracked systematically, there was no clear line of sight to what was causing it or how to address it consistently across five markets."
        },
        {
          "num": "02",
          "title": "No structured training for new hires",
          "desc": "New team members were onboarded informally through observation and word of mouth. There was no standard training programme, no documented process for client management, and no way to benchmark whether a new hire was on track."
        },
        {
          "num": "03",
          "title": "No shared performance visibility",
          "desc": "KPIs including CSAT, SLA adherence, renewal rates per CSM and eNPS were not being tracked or reported consistently. Without reliable data, it was impossible to identify service gaps or make evidence-based decisions about how to improve."
        }
      ]
    },
    "bva": {
      "heading": "What the team's operational model looked like, then and now",
      "before": {
        "steps": [
          "New hires onboarded informally through shadowing and observation",
          "Client management handled inconsistently across markets",
          "No shared playbooks or escalation guides for the team",
          "KPIs tracked sporadically with no regular reporting cadence",
          "eNPS and CSAT measured infrequently with no action plan"
        ],
        "outcome": "CSAT at 65%. No shared operational standard. Renewals at risk."
      },
      "after": {
        "steps": [
          "New hires trained through structured documentation and work shadowing",
          "Consistent client management process applied across all five markets",
          "Internal knowledge base with retention playbooks and escalation guides built and adopted",
          "Monthly performance reporting on CSAT, SLA, renewal rates and eNPS to senior stakeholders",
          "eNPS improved from 65 to 72 within 6 months of structured reporting"
        ],
        "outcome": "CSAT at 91%. 97% renewals. 100% probation pass rate. Team operating to a consistent standard."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Internal Knowledge Base and Playbooks",
          "desc": "Built an internal knowledge base of client retention playbooks and escalation guides covering the most common account management scenarios across all five markets. Designed to be used by any team member, not just senior CSMs, which reduced repetitive inbound queries and gave the team a consistent operational reference for the first time."
        },
        {
          "num": "02",
          "title": "Structured Training Programme",
          "desc": "Designed and delivered a structured training programme for new hires combining documentation-led learning with work shadowing. Delivered monthly workshops and process training to Customer Success Executives across North America, EMEA and APAC. Training covered client management processes, account handling standards, and escalation protocols, raising eNPS from 65 to 72 within six months and achieving a 100% probation pass rate across all managed hires."
        },
        {
          "num": "03",
          "title": "KPI Tracking and Performance-Led Improvement",
          "desc": "Tracked and reported team KPIs including CSAT, first response time, SLA compliance, renewal rates per CSM and account health scores to senior stakeholders monthly. Used performance data to identify service delivery gaps and translate findings into actionable process improvements, directly lifting CSAT from 65% to 91% and sustaining a 97% contract renewals rate across the portfolio."
        }
      ],
      "quote": {
        "text": "Retention is not a metric you optimise for directly. It is the outcome you get  when the team has the right training, the right tools and the right data  to do the job properly.",
        "em": "when the team has the right training, the right tools and the right data",
        "attr": "Theresa Fadele, Customer Success Lead"
      }
    },
    "results": [
      {
        "num": "91%",
        "label": "CSAT, up from 65%",
        "desc": "Customer satisfaction improved by 26 percentage points across a 15-account portfolio spanning five markets, driven by consistent client management processes and structured performance reporting."
      },
      {
        "num": "97%",
        "label": "Contract Renewals Rate",
        "desc": "97% contract renewals rate maintained across the full portfolio, supported by monthly KPI reporting, account health tracking and proactive escalation management."
      },
      {
        "num": "72",
        "label": "eNPS, up from 65 in 6 months",
        "desc": "Employee Net Promoter Score improved from 65 to 72 within six months of the structured monthly workshop and process training programme launching across NA, EMEA and APAC."
      },
      {
        "num": "100%",
        "label": "Probation Pass Rate",
        "desc": "Every new hire trained through the structured documentation and shadowing programme achieved a 100% probation pass rate, confirming the training model was fit for purpose across all markets."
      }
    ]
  },
  "afex-onboarding": {
    "tags": [
      "Customer Onboarding",
      "Enterprise Retention",
      "QBR and Commercial Strategy"
    ],
    "headline": "$500M in renewals, driven by onboarding built to retain",
    "headlineEm": "onboarding built to retain",
    "subhead": "Managing 30+ enterprise accounts including Cadbury, Diageo and StoneX on a complex regulated trading platform. The commercial outcome was always going to follow the onboarding experience. Getting clients live quickly and keeping them genuinely engaged was the entire strategy.",
    "meta": {
      "role": "Commodities Operations Lead",
      "company": "Regulated Commodities Exchange",
      "timeline": "2+ years",
      "stack": "ComX · Workbench · Bloomberg Terminal · Excel"
    },
    "metrics": [
      {
        "num": "$500M",
        "label": "In Contract Renewals Secured"
      },
      {
        "num": "4 weeks",
        "label": "Average Time to Activation, down from 65 days"
      },
      {
        "num": "90+",
        "label": "NPS Sustained Across the Full Portfolio"
      }
    ],
    "problem": {
      "heading": "Slow onboarding onto a complex platform was creating early churn risk",
      "intro": "AFEX's enterprise clients, major FMCG companies, commodity traders and institutional accounts, were onboarding onto a sophisticated trading platform without a structured experience. KYB/KYC requirements added regulatory friction, and without post-onboarding engagement, accounts were going quiet before they had a chance to embed properly. Time to activation averaged 65 days from contract signing.",
      "cards": [
        {
          "num": "01",
          "title": "65-day time to activation",
          "desc": "Without a structured onboarding journey, enterprise clients navigated KYB/KYC requirements and platform configuration largely alone. Activation timelines stretched unnecessarily, delaying revenue and increasing early dissatisfaction risk across a high-value portfolio."
        },
        {
          "num": "02",
          "title": "No post-onboarding engagement cadence",
          "desc": "Once accounts went live, structured follow-up was inconsistent. Without a defined engagement cadence, the team had no early-warning signal for accounts that were underutilising the platform or quietly considering alternatives."
        },
        {
          "num": "03",
          "title": "Renewal conversations happening too late",
          "desc": "Without regular QBRs anchored to commercial outcomes, renewal discussions were reactive. By the time a contract review was initiated, the window to influence the client's decision had often already closed."
        }
      ]
    },
    "bva": {
      "heading": "What the client journey looked like, then and now",
      "before": {
        "steps": [
          "Account signed, KYB/KYC initiated manually with limited guidance",
          "Basic platform walkthrough delivered inconsistently",
          "Account left largely to self-serve post go-live",
          "No structured engagement cadence to track adoption or flag risk",
          "Renewal conversation initiated reactively, often too late"
        ],
        "outcome": "65-day average time to activation. High early churn risk across a high-value portfolio."
      },
      "after": {
        "steps": [
          "Account signed, structured KYB/KYC process initiated with a clear timeline",
          "Full platform training on ComX and Workbench delivered end-to-end",
          "Post-onboarding follow-up cadence activated to drive adoption",
          "Quarterly business reviews including on-site visits to client head offices",
          "Renewal conversations anchored to trading performance data and surfaced early"
        ],
        "outcome": "4-week average activation. 90+ NPS. $500M in renewals. $200M annual trading revenue. Retention by design."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Structured Onboarding Programme",
          "desc": "Built and delivered end-to-end client onboarding onto ComX and Workbench covering KYB/KYC checks, account configuration, platform training and structured post-onboarding follow-ups. Each stage was designed to reduce friction and move clients from signed to actively trading in an average of 4 weeks, down from 65 days."
        },
        {
          "num": "02",
          "title": "QBR and Retention Framework",
          "desc": "Established a quarterly business review cadence including on-site visits to client head offices at Cadbury, Diageo and StoneX. Reviews covered trading performance, contract terms and growth opportunities, creating the commercial relationships that make renewals a natural conversation rather than a late negotiation."
        },
        {
          "num": "03",
          "title": "Training and Platform Adoption",
          "desc": "Designed and delivered training programmes and webinars for brokers, investors and promoters on the ComX platform, improving trading literacy across the partner base and driving stronger adoption from both clients and their internal stakeholders from the earliest stage of the relationship."
        }
      ],
      "quote": {
        "text": "Retention is not a conversation you have at renewal.  It starts the moment a client goes live  on the platform, and every interaction between then and the contract date either strengthens or weakens it.",
        "em": "It starts the moment a client goes live",
        "attr": "Theresa Fadele, Commodities Operations Lead"
      }
    },
    "results": [
      {
        "num": "$500M",
        "label": "In Contract Renewals Secured",
        "desc": "Up to $500M in commodity trading contract renewals secured through structured QBRs and proactive commercial engagement across the full enterprise portfolio."
      },
      {
        "num": "4 wks",
        "label": "Average Time to Activation, from 65 days",
        "desc": "Structured KYB/KYC process and end-to-end platform training reduced average time from contract signing to active trading from 65 days to a 4-week average, significantly reducing early churn risk."
      },
      {
        "num": "$200M",
        "label": "Annual Trading Revenue Generated",
        "desc": "30+ enterprise accounts generating approximately $200M in annual trading revenue, sustained through consistent onboarding, platform adoption support and commercial relationship management."
      },
      {
        "num": "90+",
        "label": "NPS Across the Full Portfolio",
        "desc": "90+ NPS maintained across the enterprise portfolio, including accounts the size and complexity of Cadbury, Diageo and StoneX, throughout the full tenure of the role."
      }
    ]
  },
  "afex-compliance": {
    "tags": [
      "Fraud and Compliance",
      "KYB / AML",
      "Regulatory Frameworks"
    ],
    "headline": "KYB screening for a $175M regulated fundraise, zero compliance gaps",
    "headlineEm": "$175M regulated fundraise",
    "subhead": "AFEX's Asset-Backed Commercial Paper programme was a historic first for Nigeria's commodities market. What stood between a successful close and a regulatory failure was the quality of the KYB/AML screening and the documentation behind it. That was my responsibility.",
    "meta": {
      "role": "Commodities Operations Lead",
      "company": "Regulated Commodities Exchange",
      "context": "$175M ABCP Fundraising Programme",
      "stack": "ComX · KYC/AML Tooling · SEC Compliance Frameworks · Excel"
    },
    "metrics": [
      {
        "num": "$175M",
        "label": "ABCP Fundraise Closed with Full SEC Compliance"
      },
      {
        "num": "1st",
        "label": "Commodity-Backed ABCP Listed on a Nigerian Commodities Exchange"
      },
      {
        "num": "0",
        "label": "Compliance Gaps Identified Across the Fundraise Process"
      }
    ],
    "problem": {
      "heading": "A high-stakes fundraise with no documented compliance backbone",
      "intro": "AFEX's $175M Asset-Backed Commercial Paper programme was the first commodity-backed ABCP to be listed on a commodities exchange in Nigeria, a landmark transaction under close regulatory scrutiny. But the compliance infrastructure behind it, KYB screening, AML checks, PEP identification and trade lifecycle documentation, had never been formalised into a repeatable, audit-ready process.",
      "cards": [
        {
          "num": "01",
          "title": "No centralised compliance documentation",
          "desc": "KYB and KYC processes existed but were undocumented and held in individuals' heads. For a transaction requiring SEC exchange admission compliance, this created significant audit risk. Any gap could delay or derail the close."
        },
        {
          "num": "02",
          "title": "Manual AML and PEP screening",
          "desc": "Investor screening relied on individual expertise rather than a documented, repeatable methodology. Without a consistent framework, screening quality varied, and inconsistency in a regulated context is a compliance failure waiting to happen."
        },
        {
          "num": "03",
          "title": "No trade lifecycle documentation",
          "desc": "The full trade process covering clearing, settlement, reconciliation and KYC/AML checks existed only in tribal knowledge. The Trade Execution team had no single source of truth, meaning each trade carried operational and regulatory risk."
        }
      ]
    },
    "bva": {
      "heading": "From undocumented processes to a fully auditable compliance framework",
      "before": {
        "steps": [
          "Investor onboarded, KYB process initiated without a standard template",
          "AML and PEP screening conducted inconsistently by individual reviewers",
          "Screening outcomes documented ad-hoc with no central record",
          "Trade lifecycle handled from institutional memory, no written process",
          "Audit-readiness dependent on individuals, not on systems"
        ],
        "outcome": "High compliance risk on a high-profile, heavily scrutinised transaction."
      },
      "after": {
        "steps": [
          "Investor onboarded, structured KYB framework applied consistently",
          "AML checks and PEP identification conducted against documented methodology",
          "All screening outcomes recorded centrally with full audit trail",
          "End-to-end trade lifecycle documented: clearing, settlement, reconciliation, KYC/AML",
          "Full SEC regulatory compliance achieved ahead of fundraise close"
        ],
        "outcome": "$175M ABCP closed. Zero compliance gaps. First commodity-backed ABCP on a Nigerian exchange."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "KYB Screening for the $175M ABCP",
          "desc": "Led investor KYB screening across the full ABCP investor pool, including AML checks and PEP identification for all participants. Applied SEC exchange admission requirements as the compliance standard, ensuring every investor record was complete, consistent and audit-ready before the fundraise close."
        },
        {
          "num": "02",
          "title": "Trade Lifecycle Documentation",
          "desc": "Created end-to-end process documentation covering the full trade lifecycle: clearing, settlement, trade reconciliation and KYC/AML checks. Built as the single source of truth for the Trade Execution team, removing reliance on institutional knowledge and ensuring any team member could operate to the same standard."
        },
        {
          "num": "03",
          "title": "Ongoing Compliance Oversight",
          "desc": "Maintained strict compliance with SEC regulatory requirements across AFEX's trading operations, overseeing trading records and transaction reconciliation to ensure audit-ready accuracy across all accounts throughout the fundraise period and beyond."
        }
      ],
      "quote": {
        "text": "In a regulated environment, documentation is not admin.  It is the difference between a clean audit and a crisis , and on a transaction this size, there was no margin for the latter.",
        "em": "It is the difference between a clean audit and a crisis",
        "attr": "Theresa Fadele, Commodities Operations Lead"
      }
    },
    "results": [
      {
        "num": "$175M",
        "label": "ABCP Fundraise Closed Successfully",
        "desc": "AFEX's Asset-Backed Commercial Paper programme closed with full SEC regulatory compliance, on time and without any compliance remediation required at any stage of the process."
      },
      {
        "num": "1st",
        "label": "Historic Milestone for Nigerian Capital Markets",
        "desc": "The AFEX ABCP became the first commodity-backed commercial paper to be listed on a commodities exchange in Nigeria, a transaction the compliance framework directly enabled."
      },
      {
        "num": "0",
        "label": "Compliance Gaps Across the Fundraise",
        "desc": "Zero compliance gaps identified across investor KYB screening, AML checks and PEP identification, delivering full audit-ready documentation ahead of the close."
      },
      {
        "num": "1",
        "label": "Single Source of Truth for Trade Execution",
        "desc": "End-to-end trade lifecycle documentation delivered and adopted as the definitive operational reference for the Trade Execution team, replacing ad-hoc processes with a repeatable, documented standard."
      }
    ]
  },
  "afex-operations": {
    "tags": [
      "Operations Leadership",
      "Process Improvement",
      "Revenue Reporting"
    ],
    "headline": "Building the operational infrastructure that powered $200M in annual trading volume",
    "headlineEm": "$200M in annual trading volume",
    "subhead": "AFEX had the accounts, the clients and the ambition. What it lacked was the internal operational structure to support them consistently. Standardising processes, cutting trade processing time in half, building the reporting that went to C-Suite every month, and managing the team of analysts delivering it all   that was the brief.",
    "meta": {
      "role": "Commodities Operations Lead",
      "company": "Regulated Commodities Exchange",
      "timeline": "2+ years",
      "stack": "ComX · Workbench · Bloomberg Terminal · Excel · SeamlessHR"
    },
    "metrics": [
      {
        "num": "2 hrs",
        "label": "Trade Processing Time, down from 5 hours"
      },
      {
        "num": "7",
        "label": "Operations Analysts Managed with OKRs"
      },
      {
        "num": "91%",
        "label": "Average Team Performance Against Targets"
      }
    ],
    "problem": {
      "heading": "A high-value trading operation running without a consistent operational foundation",
      "intro": "AFEX was managing significant commodity trading volume across a portfolio of enterprise clients, but the internal operations behind it were inconsistent. There were no standardised QBR formats, no documented trade lifecycle process, no structured team management framework, and no regular commercial reporting to C-Suite that connected operational performance to retention and revenue strategy.",
      "cards": [
        {
          "num": "01",
          "title": "No standardised processes across account management",
          "desc": "QBR formats, reporting templates and client onboarding workflows varied by individual Key Account Manager. Without a shared standard, the quality and consistency of client management across the portfolio was unpredictable and difficult to improve systematically."
        },
        {
          "num": "02",
          "title": "5-hour trade processing with no documented lifecycle",
          "desc": "The full trade process from pre-onboarding checks through clearing, settlement and reconciliation existed entirely in institutional knowledge. Without documentation, processing time averaged 5 hours and the team had no single source of truth to train from or audit against."
        },
        {
          "num": "03",
          "title": "No structured C-Suite reporting or team OKRs",
          "desc": "Commercial performance data including trading volumes, customer health rankings and commission revenue was not being reported to C-Suite on a structured cadence. Separately, a team of 7 operations analysts had no defined OKRs or formal review process to track individual performance against portfolio and compliance targets."
        }
      ]
    },
    "bva": {
      "heading": "From inconsistent and undocumented to standardised and reportable",
      "before": {
        "steps": [
          "QBR formats and reporting templates varied by individual KAM",
          "Trade lifecycle undocumented, 5-hour average processing time",
          "No structured commercial reporting to C-Suite",
          "Team of 7 analysts operating without OKRs or formal reviews",
          "No single source of truth for the Trade Execution team"
        ],
        "outcome": "Inconsistent delivery, slow processing, no commercial visibility at leadership level."
      },
      "after": {
        "steps": [
          "Standardised QBR formats, reporting templates and onboarding workflows adopted across all KAMs",
          "Trade lifecycle fully documented, processing time cut from 5 hours to 2 hours",
          "Monthly RevOps reports presented directly to C-Suite on trading volumes, customer health and commission revenue",
          "analysts with defined OKRs, regular performance reviews and 91% average target achievement",
          "Single source of truth built and adopted by the Trade Execution team"
        ],
        "outcome": "Consistent delivery, 2-hour processing, C-Suite reporting informing retention strategy, team operating to a defined standard."
      }
    },
    "execution": {
      "heading": "How it was built, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Process Standardisation Across Account Management",
          "desc": "Led process improvement initiatives across the account management function, standardising QBR formats, reporting templates and client onboarding workflows so every Key Account Manager was operating to the same standard. Eliminated the inconsistency that had made it impossible to benchmark performance or replicate what was working well across the team."
        },
        {
          "num": "02",
          "title": "Trade Lifecycle Documentation",
          "desc": "Documented the full trade lifecycle from pre-onboarding checks through clearing, settlement and reconciliation, building a single source of truth for the Trade Execution team. The documentation reduced average trade processing time from 5 hours to 2 hours by eliminating the ambiguity and rework that came from relying on individual knowledge to navigate each stage of the process."
        },
        {
          "num": "03",
          "title": "C-Suite Reporting and Team Leadership",
          "desc": "Produced and presented monthly RevOps reports directly to C-Suite covering trading volumes, market commission revenue and client health rankings, translating operational data into commercial decisions on retention and strategy. Managed a team of 7 operations analysts using SeamlessHR, setting OKRs aligned to portfolio growth, compliance standards and market integrity, with quarterly reviews tracking individual and team progress. Average team performance across targets: 91%."
        }
      ],
      "quote": {
        "text": "The reports going to C-Suite were only as useful as the processes behind them.  You cannot report accurately on what has not been built consistently.  The documentation and the standardisation came first.",
        "em": "You cannot report accurately on what has not been built consistently.",
        "attr": "Theresa Fadele, Commodities Operations Lead"
      }
    },
    "results": [
      {
        "num": "2 hrs",
        "label": "Trade Processing Time, down from 5 hours",
        "desc": "Full trade lifecycle documentation reduced average processing time from 5 hours to 2 hours, eliminating the ambiguity and rework that came from relying on institutional knowledge at every stage."
      },
      {
        "num": "91%",
        "label": "Average Team Performance Against Targets",
        "desc": "Team of 7 operations analysts operating with defined OKRs aligned to portfolio growth, compliance standards and market integrity, maintaining a 91% average performance rate across targets through regular structured reviews."
      },
      {
        "num": "1",
        "label": "Single Source of Truth for Trade Execution",
        "desc": "A fully documented trade lifecycle from pre-onboarding checks through clearing, settlement and reconciliation, adopted as the definitive operational reference for the Trade Execution team and used for training, auditing and daily operations."
      },
      {
        "num": "↑",
        "label": "C-Suite Commercial Visibility Established",
        "desc": "Monthly RevOps reports presented directly to C-Suite covering trading volumes, commission revenue and client health rankings, giving leadership the commercial data needed to make informed decisions on retention and growth strategy."
      }
    ]
  },
  "runa-fraud": {
    "tags": [
      "Fraud Response",
      "Incident Management",
      "Cross-Functional Coordination"
    ],
    "headline": "Containing a £246K cross-provider gift card fraud incident with no existing playbook",
    "headlineEm": "with no existing playbook",
    "subhead": "An external fraud attack occurred, targeting a major enterprise rewards platform across multiple gift card providers simultaneously. There was no centralised fraud process, no runbook, and no communication protocol. What contained it was fast triage, clear data, and cross-functional coordination built in real time.",
    "meta": {
      "role": "Senior CX Analyst (GTM)",
      "company": "B2B Payments Platform",
      "timeline": "~2 months",
      "stack": "Datadog · Zendesk · Count · Runa Back-Office · Slack Canvas"
    },
    "metrics": [
      {
        "num": "£246K",
        "label": "In Gift Card Links Contained and Reissued"
      },
      {
        "num": "2,915",
        "label": "Runa Links at Stake, Zero Material Liability"
      },
      {
        "num": "98K+",
        "label": "Orders Bulk-Cancelled Across Four Providers"
      }
    ],
    "problem": {
      "heading": "A high-severity fraud attack with no infrastructure to respond to it",
      "intro": "External actors exploited unfulfilled gift card links across multiple providers simultaneously, with the attack targeting one of Runa's largest enterprise customers. The incident was discovered with an estimated £246K in links at risk. Runa had no centralised fraud intake process, no runbook, and no cross-functional communication protocol for an incident of this scope or timing.",
      "cards": [
        {
          "num": "01",
          "title": "No fraud runbook or process",
          "desc": "At the point the incident broke, there was no documented process for how Runa should respond to an external fraud incident spanning multiple gift card providers. The response had to be coordinated from scratch across RX, Engineering, Finance, Legal, and the customer's CFO simultaneously."
        },
        {
          "num": "02",
          "title": "Multi-provider complexity",
          "desc": "The attack spanned four gift card providers, meaning the triage, cancellation, and reactivation work had to be coordinated across multiple external systems at once. Understanding which Runa links were at risk required specific data analysis to separate affected from legitimate fulfilments."
        },
        {
          "num": "03",
          "title": "Overnight timing, no escalation path",
          "desc": "The incident occurred with no out-of-hours escalation protocol in place. The cross-functional team had to self-organise across a public holiday with no pre-agreed communication structure, no severity classification, and no customer communication protocol ready to deploy."
        }
      ]
    },
    "bva": {
      "heading": "From unstructured crisis response to a repeatable BAU protocol",
      "before": {
        "steps": [
          "Fraud incident identified with no runbook to activate",
          "Teams coordinate ad-hoc across Slack with no defined ownership",
          "No structured way to identify which links were fraudulently redeemed vs legitimate",
          "No reactivation protocol for legitimate affected users",
          "No documented customer communication standard for fraud events"
        ],
        "outcome": "£246K in links exposed. No process. No playbook. No protocol."
      },
      "after": {
        "steps": [
          "Triage and data analysis completed to identify affected Runa links and card balances across providers",
          "Phase 1 bulk cancellation executed across four providers",
          "Phase 2 cancellation executed covering 98K+ orders",
          "Structured reactivation protocol built for legitimate affected users",
          "Incident formally closed, protocol established as repeatable BAU"
        ],
        "outcome": "£246K contained. 2,915 links managed. Zero material financial liability to Runa."
      }
    },
    "execution": {
      "heading": "How it was contained, in three moves",
      "steps": [
        {
          "num": "01",
          "title": "Triage and Data Analysis",
          "desc": "Identified the affected card balances and Runa order references within the incident scope, providing the data foundation the cross-functional response needed to understand exactly which links were at risk and which fulfilments were legitimate. This analysis was critical to executing the bulk cancellations accurately across four providers without impacting genuine end users."
        },
        {
          "num": "02",
          "title": "Phased Bulk Cancellation",
          "desc": "Two phases of bulk cancellations executed across four gift card providers, cancelling 98,000+ orders in total. Both phases were coordinated across all affected providers with all actions logged in Slack Canvas for a live audit trail throughout."
        },
        {
          "num": "03",
          "title": "Reactivation Protocol Design",
          "desc": "Established a structured reactivation process for legitimate users whose links had been caught in the cancellations. A customer-facing communication brief was built specifying exactly what the RX team should and should not say to affected users. This protocol was formally adopted as a repeatable BAU process at incident close."
        }
      ],
      "quote": {
        "text": "The incident occurred with no playbook and no protocol. What contained it was  fast triage, clean data, and a team that moved quickly  even without a formal structure yet in place. That incident directly built the structure that now exists.",
        "em": "fast triage, clean data, and a team that moved quickly",
        "attr": "Theresa Fadele, Senior CX Analyst (GTM)"
      }
    },
    "results": [
      {
        "num": "£246K",
        "label": "In Gift Card Links Contained and Reissued",
        "desc": "All £246K in unfulfilled fraudulently-redeemed links were force-expired and reissued to legitimate users through the structured reactivation protocol, with no material financial liability to Runa."
      },
      {
        "num": "2,915",
        "label": "Runa Links Managed to Zero Liability",
        "desc": "2,915 Runa-issued links were at stake across the incident. All were contained through phased bulk cancellations and the structured reactivation process, with no unmanaged exposure remaining at close."
      },
      {
        "num": "98K+",
        "label": "Orders Bulk-Cancelled Across Four Providers",
        "desc": "98,000+ orders cancelled across four gift card providers in two coordinated phases, containing the full cross-provider scope of the attack."
      },
      {
        "num": "1",
        "label": "Fraud and Security Taskforce Directly Triggered",
        "desc": "This incident directly triggered the launch of Runa's company-wide Fraud and Security Taskforce in February 2026, turning an unstructured crisis response into the foundation for a permanent operational framework."
      }
    ]
  }
}
;


export const CARDS = [
  {
    "id": "runa-cx-ops",
    "num": "01",
    "title": "CX Operations & Process Design",
    "desc": "End-to-end process mapping, runbooks and documentation that removed tribal knowledge and built the operational infrastructure for scale at Runa."
  },
  {
    "id": "runa-incident",
    "num": "02",
    "title": "Incident & Escalation Management",
    "desc": "Built the escalation frameworks and runbooks that gave 50+ monthly critical incidents a clear owner, a documented path, and a faster resolution."
  },
  {
    "id": "zealpay-gtm",
    "num": "03",
    "title": "GTM & Revenue Operations",
    "desc": "Structured market research, TAM sizing and outbound motion that contributed directly to ZealPay closing a $4M Series A with an 85% SME conversion rate."
  },
  {
    "id": "runa-automation",
    "num": "04",
    "title": "Workflow Automation",
    "desc": "Automated manual processes across HubSpot, Salesforce and Slack, cutting systems approval TAT from 2 hours to 30 minutes and routing 60 SQLs monthly without a single manual step."
  },
  {
    "id": "runa-credit",
    "num": "05",
    "title": "Credit Request Pipeline Automation",
    "desc": "Replaced informal Slack-based credit tracking with an end-to-end automated pipeline using Google Apps Script, n8n and Slack Workflow Builder."
  },
  {
    "id": "rodd-gunn",
    "num": "06",
    "title": "CS Operations & Team Development",
    "desc": "Rebuilt the operational foundation of a 5-market CS team through training, playbooks and KPI reporting, lifting CSAT from 65% to 91% and sustaining a 97% renewals rate."
  },
  {
    "id": "afex-onboarding",
    "num": "07",
    "title": "Customer Onboarding & Retention",
    "desc": "Structured onboarding and QBR frameworks that cut time to activation from 65 days to 4 weeks, sustained 90+ NPS and secured $500M in contract renewals."
  },
  {
    "id": "afex-compliance",
    "num": "08",
    "title": "Fraud & Compliance Frameworks",
    "desc": "Led KYB/AML screening for AFEX's $175M ABCP fundraise and built the trade lifecycle documentation that made it the first commodity-backed ABCP listed on a Nigerian exchange."
  },
  {
    "id": "runa-fraud",
    "num": "09",
    "title": "Enterprise SEV-1 Fraud Incident Response",
    "desc": "Contained a \u00a3246K cross-provider gift card fraud attack, managing 2,915 links across four providers with zero material liability and no existing playbook to work from."
  },
  {
    "id": "afex-operations",
    "num": "10",
    "title": "Operations Leadership & Process Design",
    "desc": "Standardised AFEX's account management processes, cut trade processing time from 5 hours to 2 hours, built C-Suite RevOps reporting, and led a team of 7 operations analysts to 91% average performance."
  }
];