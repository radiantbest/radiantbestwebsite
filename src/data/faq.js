// Leadership coaching FAQs shown on /faq (src/pages/Faq.jsx), grouped by topic.
// Each answer: q (question as people search it), short (the direct answer search engines quote),
// body (paragraphs, { bullets: [...] } or { table: { head, rows } }), help (how Radiant Best helps).
// viz names an animated diagram from src/components/FaqVisuals.jsx shown inside the answer.
// Edit the text freely; the page, its search and its structured data all read from here.
export const FAQ_CATEGORIES = [
  {
    "id": "coaching-essentials",
    "label": "Coaching essentials",
    "icon": "Compass",
    "intro": "What leadership coaching is, what a coach actually does, and how coaching differs from mentoring, training and therapy.",
    "title": "Leadership coaching essentials",
    "items": [
      {
        "id": "what-is-leadership-coaching",
        "q": "What is leadership coaching?",
        "short": "Leadership coaching is a one-to-one partnership in which a trained coach helps a manager, executive or founder build self-awareness, make better decisions and lead people more effectively. Rather than handing over a formula, the coach uses sharp questions and honest feedback so the leader works out their own way forward and puts it into practice at work.",
        "body": [
          "Unlike a training programme, leadership coaching has no fixed curriculum. The agenda comes from the leader’s real challenges: a difficult stakeholder, a new role, a team that is not delivering, or the next step up.",
          "Leaders typically use coaching to work on:",
          {
            "bullets": [
              "Making better decisions under pressure",
              "Handling difficult conversations and conflict",
              "Delegating and building a team that delivers",
              "Communicating with clarity and influence",
              "Leading through change",
              "Preparing for a bigger role and building executive presence",
              "Balancing performance with wellbeing"
            ]
          },
          "Progress is measured against goals agreed at the start, so coaching shows up in how a leader runs the next meeting, not just in how they feel about it."
        ],
        "help": "At Radiant Best, ICF Professional Certified Coach Rohini Basangar partners with managers, CXOs and founders in Mumbai and online to turn insight into visible change in how they lead. Every engagement begins with clear goals and ends with measurable progress."
      },
      {
        "id": "what-does-a-leadership-coach-do",
        "q": "What does a leadership coach do?",
        "short": "A leadership coach listens closely, asks powerful questions and gives objective feedback so a leader can see blind spots, choose better options and follow through. A coach does not hand over ready-made answers. Instead, they create a confidential space for reflection and hold the leader accountable for the actions they commit to.",
        "body": [
          "In a typical engagement, a leadership coach will:",
          {
            "bullets": [
              "Agree goals and success measures with the leader and, in corporate engagements, with the sponsor",
              "Gather evidence, such as 360-degree feedback or stakeholder conversations",
              "Use questions and reflection to surface assumptions and blind spots",
              "Help design small, practical experiments to try at work between sessions",
              "Review progress regularly and adjust the focus as the leader grows"
            ]
          },
          "Think of a coach as a thinking partner who also holds up a mirror: they challenge your reasoning and show you the strengths and patterns that are hard to see in yourself."
        ],
        "help": "Rohini brings two decades of corporate HR and business leadership to every conversation, so she understands the pressures leaders face from the inside. Her Awareness–Action–Acceptance approach turns each session into change you can see at work."
      },
      {
        "id": "what-is-the-difference-between-coaching-and-executive-coaching",
        "q": "What is the difference between coaching and executive coaching?",
        "short": "Executive coaching is leadership coaching for senior leaders, such as functional heads, CXOs and founders. The coaching process is the same, but executive coaching focuses on enterprise-level issues: strategy, stakeholder influence, culture, succession and executive presence. It usually involves the organisation as a sponsor, with goals and confidentiality agreed in writing.",
        "body": [
          {
            "bullets": [
              "Personal or life coaching focuses on an individual’s personal goals.",
              "Leadership coaching helps managers at any level lead people and results more effectively.",
              "Executive coaching works with senior leaders on their organisation-wide impact, often through a three-way agreement between the leader, the sponsor and the coach."
            ]
          },
          "A strong executive coach combines professional coaching skill with a real understanding of business, boards and organisational politics."
        ],
        "help": "Radiant Best offers Executive Leadership Coaching for senior managers and functional heads, and CXO Leadership Coaching for leaders at the very top. Both begin with three-way goals and strict confidentiality agreed in writing."
      },
      {
        "id": "what-is-the-difference-between-coaching-mentoring-consulting-and-training",
        "q": "What is the difference between coaching, mentoring, consulting and training?",
        "short": "A coach helps you find your own answers; a mentor shares advice from their own experience; a consultant diagnoses a problem and prescribes the solution; and training teaches a defined skill, usually to a group. None is better in every case. Coaching works best when a leader needs to change how they think and act in their own context.",
        "body": [
          "The International Coaching Federation draws these distinctions:",
          {
            "bullets": [
              "Mentoring: a senior practitioner passes on what their own career has taught them, through advice, introductions and encouragement over time.",
              "Consulting: a specialist assesses the situation and recommends the fix, and is sometimes hired to deliver it too.",
              "Coaching: the coach works through questions rather than advice, so the leader builds their own insight, goals and plan, and owns the result long after the engagement ends."
            ]
          },
          "Training adds structured knowledge and skills. Many organisations combine all four: training builds knowledge, mentoring passes on experience, and coaching makes new behaviour stick."
        ],
        "help": "Radiant Best’s coaching is question-led and built around each leader’s goals, with no standard curriculum. For organisations, we design coaching to strengthen your existing training and mentoring programmes, not replace them.",
        "viz": "compare"
      },
      {
        "id": "is-coaching-the-same-as-therapy",
        "q": "Is coaching the same as therapy?",
        "short": "No. Therapy is a clinical space for healing, often working through past experiences, emotional distress or mental-health concerns. Leadership coaching starts from where you are today and looks ahead, to performance, decisions and growth at work. A professional coach knows where that line sits and will suggest other support when it is needed.",
        "body": [
          "Keeping these roles separate is part of a coach’s professional ethics: a coach should be clear about what coaching can and cannot do, and point a client towards a counsellor, therapist or other specialist when that would help more.",
          "The two can sit side by side. A leader may see a therapist for personal matters while working with a coach on leadership goals, and a good coach will pause the coaching if therapy needs to come first."
        ],
        "help": "Rohini follows the ICF Code of Ethics, so coaching with Radiant Best always stays within its proper boundaries. If another kind of support would serve you better, she will tell you.",
        "viz": "why-how"
      },
      {
        "id": "what-are-the-benefits-of-leadership-coaching",
        "q": "What are the benefits of leadership coaching?",
        "short": "For leaders, coaching builds self-awareness, confidence, better decision-making and stronger working relationships. For organisations, it prepares people for bigger roles faster, strengthens engagement and retention of key talent, and makes leadership development stick, because learning is applied to real work rather than left in a classroom.",
        "body": [
          {
            "bullets": [
              "For the leader: clarity on goals and priorities, greater self-awareness, more confident communication, better handling of conflict and pressure, and a healthier balance between work and life.",
              "For the team: clearer direction, better delegation, more useful feedback and a leader who develops people rather than doing everything themselves.",
              "For the organisation: a stronger leadership pipeline, smoother transitions into critical roles, and leaders whose behaviour supports the strategy and culture."
            ]
          },
          "When coaching becomes part of how an organisation develops its leaders, the benefits spread from individuals to teams and to the wider culture."
        ],
        "help": "Radiant Best links every engagement to business goals agreed with the leader and, where relevant, the sponsor. Midpoint and closing reviews make the benefits visible to both."
      },
      {
        "id": "when-does-leadership-coaching-not-work",
        "q": "When does leadership coaching not work?",
        "short": "Coaching rarely works when the leader does not want to change, when it is used as a last-chance fix for a performance problem, when goals are unclear, or when the organisation does not support new behaviour. It is also not a substitute for therapy, technical training or a clear business decision that needs to be made.",
        "body": [
          "Coaching works best when these conditions are in place:",
          {
            "bullets": [
              "The leader chooses to take part and is ready to reflect and experiment",
              "Goals and success measures are agreed at the start",
              "There is trust and good chemistry between the leader and the coach",
              "The sponsor or line manager supports the changes the leader is making",
              "Progress is reviewed, not assumed"
            ]
          }
        ],
        "help": "Every Radiant Best engagement starts with a chemistry conversation and a clear agreement, so we only begin when coaching is the right tool. If it is not, we will say so honestly."
      }
    ]
  },
  {
    "id": "choosing-a-coach",
    "label": "Choosing a coach",
    "icon": "UserCheck",
    "intro": "How to choose the right coach, what coaching costs, how long it takes and how confidentiality works.",
    "title": "Choosing and investing in a coach",
    "items": [
      {
        "id": "how-do-i-choose-a-leadership-coach",
        "q": "How do I choose a leadership coach?",
        "short": "Choose a coach with recognised training and credentials (such as an ICF ACC, PCC or MCC), relevant leadership experience, a clear process and strong chemistry with you. Speak to two or three coaches before deciding, and ask to talk to leaders they have coached.",
        "body": [
          "Questions worth asking every coach you meet:",
          {
            "bullets": [
              "What coach training and ICF credential do you hold?",
              "What experience do you have with leaders in roles like mine?",
              "How do we agree goals, and how will we measure progress?",
              "How is confidentiality handled, and what is reported to my organisation?",
              "Which code of ethics do you follow?",
              "How often will we meet, and can sessions be in person or online?"
            ]
          },
          "Then trust your instincts from that first conversation. Did you feel listened to? Did the coach challenge you without judging you? Would you be comfortable telling this person what is really going on at work?"
        ],
        "help": "Book a free discovery session with Rohini Basangar to experience her coaching style before you commit. You will leave with a clear sense of fit, focus and next steps."
      },
      {
        "id": "how-much-does-executive-coaching-cost-in-india",
        "q": "How much does executive coaching cost in India?",
        "short": "Executive coaching fees in India vary with the coach’s credentials and experience, the seniority of the leader, the length of the engagement and whether assessments such as 360-degree feedback are included. Coaches usually charge either per session or a package fee for a defined engagement over several months.",
        "body": [
          "There is no standard rate. Fees depend on the coach’s experience, credentials and specialism, and coaches either bill session by session or agree one fee for a defined engagement. The main cost factors are:",
          {
            "bullets": [
              "The coach’s ICF credential level and leadership background",
              "The seniority of the leader and the complexity of the brief",
              "The number and length of sessions, and the overall duration",
              "Assessments, 360-degree feedback and stakeholder interviews",
              "Whether it is individual coaching or a programme for several leaders"
            ]
          },
          "Compare value, not just price. The cost of a leader who derails, or a high-potential who leaves, is usually far higher than the cost of coaching."
        ],
        "help": "Radiant Best tailors each engagement to the leader’s goals and your budget, with clear packages for individuals and organisations. Book a free discovery session to receive a proposal."
      },
      {
        "id": "is-an-executive-coach-worth-it",
        "q": "Is an executive coach worth it?",
        "short": "Yes, when the leader is committed and goals are clear. Coaching is one of the few development investments built entirely around one leader’s real challenges, so its impact shows up directly at work. Its value is clearest when success measures are agreed at the start and reviewed at the end.",
        "body": [
          "Coaching tends to deliver the strongest return when a leader is:",
          {
            "bullets": [
              "Stepping into a bigger or new role",
              "Leading major change or a turnaround",
              "Showing early signs of derailing despite strong technical ability",
              "Being prepared as a successor for a critical position",
              "Founding or scaling a business and becoming the bottleneck"
            ]
          },
          "Judge the value by agreed measures: behaviour change reported by stakeholders, team engagement and retention, and delivery against business goals."
        ],
        "help": "Radiant Best agrees success measures at the start and reviews them at midpoint and close, so you can judge the return for yourself."
      },
      {
        "id": "how-long-does-leadership-coaching-take",
        "q": "How long does leadership coaching take?",
        "short": "A typical leadership coaching engagement runs for around four to six months, with a one- to two-hour session every two to four weeks. Senior executive engagements can extend to a year. The gaps between sessions matter: they give the leader time to try new behaviour at work and bring back real results.",
        "body": [
          "The right length depends on the goal. A transition into a new role may need a focused 90-day plan, while developing a CXO or building a team’s ways of working usually benefits from a longer partnership. Much of the progress happens between sessions, as the leader applies what was discussed and notices what changes."
        ],
        "help": "Radiant Best sets the length and rhythm of each engagement around your goals, from focused 90-day transitions to longer CXO partnerships.",
        "viz": "timeline"
      },
      {
        "id": "is-online-leadership-coaching-as-effective-as-in-person-coaching",
        "q": "Is online leadership coaching as effective as in-person coaching?",
        "short": "Yes. Coaching depends on trust, presence and the quality of the conversation, and all of these carry well over secure video. Online coaching also makes it easier to keep a steady rhythm across travel and time zones. In-person sessions remain valuable for some leaders, particularly for longer reflection sessions.",
        "body": [
          "Many leaders use a blend: an in-person start to build the relationship, then video sessions that fit around a demanding diary."
        ],
        "help": "Rohini coaches in person across Mumbai and the MMR, and by video on Zoom, Google Meet or Microsoft Teams for leaders anywhere in the world."
      },
      {
        "id": "is-leadership-coaching-confidential-what-does-hr-get-to-see",
        "q": "Is leadership coaching confidential? What does HR get to see?",
        "short": "Yes. Confidentiality is a core rule of professional coaching ethics: what a leader shares stays private unless they agree in writing, the law requires disclosure, or someone’s safety is at risk. In sponsored coaching, what HR sees is agreed in writing at the start: usually goals, attendance and progress themes, never session content.",
        "body": [
          "A clear three-way agreement between the leader, the sponsor (often HR or the line manager) and the coach sets out the goals, each person’s role and exactly what will be reported. This protects the trust that makes coaching work, while giving the organisation the evidence it needs."
        ],
        "help": "Radiant Best uses clear three-way agreements and reports aggregate themes and progress to HR, never confidential conversations.",
        "viz": "agreement"
      }
    ]
  },
  {
    "id": "icf-credentials",
    "label": "ICF credentials",
    "icon": "BadgeCheck",
    "intro": "ACC, PCC and MCC explained, and what a coaching credential tells you about the person you hire.",
    "title": "ICF credentials explained",
    "items": [
      {
        "id": "what-does-icf-certified-coach-mean",
        "q": "What does “ICF certified coach” mean?",
        "short": "An ICF-credentialed coach holds a credential from the International Coaching Federation, the leading global professional body for coaches. It shows the coach has completed ICF-accredited coach education, logged the required coaching hours, received mentor coaching, passed a performance evaluation and an ICF exam, and committed to the ICF Code of Ethics.",
        "body": [
          "ICF awards three credential levels: Associate Certified Coach (ACC), Professional Certified Coach (PCC) and Master Certified Coach (MCC). Credentials must be renewed, which keeps coaches engaged in ongoing professional development.",
          "For clients, the credential is an independent check that a coach has been trained, assessed against the ICF Core Competencies and bound by a code of ethics."
        ],
        "help": "Rohini Basangar holds the ICF Professional Certified Coach (PCC) credential, awarded in 2022, having first earned her ACC in 2018. Every Radiant Best engagement follows the ICF Code of Ethics and Core Competencies."
      },
      {
        "id": "what-is-the-difference-between-acc-pcc-and-mcc",
        "q": "What is the difference between ACC, PCC and MCC?",
        "short": "ACC, PCC and MCC are the three ICF credential levels. An Associate Certified Coach (ACC) needs 60+ hours of coach education and 100+ hours of coaching experience. A Professional Certified Coach (PCC) needs 125+ hours of education and 500+ hours of experience. A Master Certified Coach (MCC) needs a PCC, 200+ hours of education and 2,500+ hours of experience.",
        "body": [
          {
            "table": {
              "head": [
                "Credential",
                "Coach education",
                "Coaching experience",
                "Also required"
              ],
              "rows": [
                [
                  "ACC: Associate Certified Coach",
                  "60+ hours",
                  "100+ hours",
                  "Mentor coaching, performance evaluation, ICF ACC Exam"
                ],
                [
                  "PCC: Professional Certified Coach",
                  "125+ hours",
                  "500+ hours",
                  "Mentor coaching, performance evaluation, ICF PCC-MCC Exam"
                ],
                [
                  "MCC: Master Certified Coach",
                  "200+ hours",
                  "2,500+ hours",
                  "A PCC credential, mentor coaching, performance evaluation, ICF PCC-MCC Exam"
                ]
              ]
            }
          },
          "At every level, the performance evaluation assesses real coaching against ICF standards, and the bar rises with each credential."
        ],
        "help": "As a PCC, Rohini has met ICF’s professional standard of 500+ coaching hours and a rigorous performance evaluation. HR teams can place her on their coaching panel with confidence.",
        "viz": "credentials"
      },
      {
        "id": "what-is-an-icf-pcc-coach",
        "q": "What is an ICF PCC coach?",
        "short": "A PCC (Professional Certified Coach) is a coach credentialed by the International Coaching Federation at its professional level. PCC coaches have completed at least 125 hours of coach education and 500 hours of coaching experience, plus mentor coaching, a performance evaluation of their recorded coaching and the ICF PCC-MCC exam.",
        "body": [
          "At PCC level, ICF assessors look for observable coaching behaviours, known as PCC Markers, that show the Core Competencies in action. Holding a PCC tells clients the coach has substantial experience and has demonstrated professional-level skill."
        ],
        "help": "Radiant Best’s lead coach, Rohini Basangar, is an ICF PCC who combines professional coaching standards with two decades of HR leadership. Leaders and HR teams get both coaching depth and business sense."
      },
      {
        "id": "which-coaching-certification-is-the-most-respected",
        "q": "Which coaching certification is the most respected?",
        "short": "Credentials from the International Coaching Federation (ACC, PCC and MCC) are among the most widely recognised coaching credentials worldwide. They combine accredited education, logged coaching hours, mentor coaching, a performance evaluation, an exam and a binding code of ethics. For clients, they are an independent sign of quality.",
        "body": [
          "Other respected professional bodies include the European Mentoring and Coaching Council (EMCC) and the Association for Coaching. Whichever body is involved, look for independent assessment of real coaching, required practice hours and a published code of ethics."
        ],
        "help": "Rohini’s ICF PCC credential gives you independent assurance of her training, experience and ethics. She was also named one of SiliconIndia’s Top 10 Prominent Business Coaches of 2024."
      },
      {
        "id": "why-should-we-hire-an-icf-credentialed-coach",
        "q": "Why should we hire an ICF-credentialed coach?",
        "short": "An ICF credential is an independent check that a coach has been trained, assessed and bound by a code of ethics, which lowers the risk of hiring an unqualified coach. It also gives clients and HR teams a shared standard to judge coaches by.",
        "body": [
          "For HR and L&D teams, credentialed coaches also bring consistency: shared standards for agreements, confidentiality and ethical practice across every engagement on your coaching panel."
        ],
        "help": "Radiant Best works to ICF standards on every engagement, with clear agreements, confidentiality and ethics. Rohini’s PCC is your assurance of quality."
      },
      {
        "id": "what-are-the-icf-core-competencies",
        "q": "What are the ICF Core Competencies?",
        "short": "The ICF Core Competencies are the eight skills and behaviours that define professional coaching, updated in 2025. They sit in four domains: Foundation (ethical practice, coaching mindset), Co-creating the relationship (agreements, trust and safety, presence), Communicating effectively (active listening, evoking awareness) and Cultivating learning and growth (facilitating client growth).",
        "body": [
          "The eight ICF Core Competencies are:",
          {
            "bullets": [
              "Demonstrates Ethical Practice",
              "Embodies a Coaching Mindset",
              "Establishes and Maintains Agreements",
              "Cultivates Trust and Safety",
              "Maintains Presence",
              "Listens Actively",
              "Evokes Awareness",
              "Facilitates Client Growth"
            ]
          },
          "The current framework, introduced in 2025, was shaped by research with around 3,000 coaches worldwide. The eight competencies stayed the same; the update sharpened their wording and added several new sub-competencies."
        ],
        "help": "Each Radiant Best service is mapped to specific ICF competencies, from Establishing and Maintaining Agreements in corporate engagements to Evoking Awareness in executive coaching.",
        "viz": "competencies"
      }
    ]
  },
  {
    "id": "hr-and-l-and-d",
    "label": "For HR and L&D",
    "icon": "Building2",
    "intro": "Measuring impact, building a coaching culture and developing leaders at every level of the organisation.",
    "title": "For HR and L&D leaders",
    "items": [
      {
        "id": "how-do-you-measure-the-effectiveness-and-roi-of-coaching",
        "q": "How do you measure the effectiveness and ROI of coaching?",
        "short": "Measure coaching at four levels: the leader’s reaction to the coaching, the insight they gain, observable behaviour change (tracked through stakeholder or 360-degree feedback) and business results such as engagement, retention, promotion readiness or delivery against goals. Agree the measures before coaching starts, so progress can be compared with a clear baseline.",
        "body": [
          "These four levels follow the Kirkpatrick model, widely used in Learning and Development. In practice:",
          {
            "bullets": [
              "Set two or three specific goals with the leader and sponsor at the start",
              "Capture a baseline through 360-degree feedback or stakeholder conversations",
              "Review progress at the midpoint and at the close",
              "Track business indicators relevant to the goals, such as team engagement or retention",
              "Report themes and outcomes without breaching confidentiality"
            ]
          }
        ],
        "help": "Radiant Best agrees success measures with the leader and sponsor up front and reports progress at midpoint and close, without breaching confidentiality. HR gets the evidence it needs to show the impact of coaching.",
        "viz": "levels"
      },
      {
        "id": "what-is-the-70-20-10-rule-for-leadership-development",
        "q": "What is the 70-20-10 rule for leadership development?",
        "short": "The 70-20-10 model, which grew out of research at the Center for Creative Leadership, suggests leaders learn roughly 70% from challenging experiences, 20% from relationships such as feedback, mentoring and coaching, and 10% from formal training. Coaching sits in the 20% and helps leaders turn on-the-job experience into deliberate learning.",
        "body": [
          "The percentages are a guide, not a formula. The real lesson for L&D teams is that classroom learning alone rarely changes behaviour; it needs stretch experiences and supportive relationships around it. Coaching connects the three by helping leaders reflect on their experiences and apply what they learn in training."
        ],
        "help": "Radiant Best designs coaching that works in the flow of work, alongside your stretch assignments and training programmes. Leaders get more learning from the experiences you are already giving them.",
        "viz": "donut"
      },
      {
        "id": "what-should-a-leadership-development-programme-include",
        "q": "What should a leadership development programme include?",
        "short": "An effective leadership development programme combines clear business-linked objectives, assessment such as 360-degree feedback, stretch experiences, learning content, one-to-one or group coaching, manager involvement and measurement of behaviour change. The best programmes run over months rather than days, so new skills are practised and reinforced at work.",
        "body": [
          {
            "bullets": [
              "Objectives linked to strategy, succession and the leadership capabilities the business needs",
              "Assessment to give each participant a clear starting point",
              "Stretch assignments and real projects to apply learning",
              "Workshops or learning content for shared frameworks",
              "Coaching to personalise development and sustain behaviour change",
              "Line-manager involvement so growth turns into opportunity",
              "Measurement of outcomes, not just attendance"
            ]
          }
        ],
        "help": "Radiant Best works with HR and L&D teams as an empanelled coach, adding one-to-one, group and team coaching to your programmes so learning becomes lasting behaviour."
      },
      {
        "id": "what-is-a-coaching-culture-and-how-do-you-build-one",
        "q": "What is a coaching culture, and how do you build one?",
        "short": "A coaching culture is one where leaders and employees routinely use coaching conversations (asking questions, listening, giving useful feedback and supporting each other’s growth) in everyday work. Organisations usually bring coaching in three ways: external professional coaches, trained internal coaches, and managers and leaders who use coaching skills with their teams.",
        "body": [
          "Steps to build a coaching culture:",
          {
            "bullets": [
              "Secure visible sponsorship from the senior team",
              "Coach senior leaders first, so they model the behaviour",
              "Develop coaching skills in managers at every level",
              "Build coaching into performance, talent and succession processes",
              "Measure engagement and leadership behaviour over time"
            ]
          }
        ],
        "help": "Radiant Best coaches senior leaders and helps emerging managers learn to coach their own teams, building a coaching culture from the top and the middle at the same time."
      },
      {
        "id": "what-is-360-degree-feedback-and-how-is-it-used-in-coaching",
        "q": "What is 360-degree feedback, and how is it used in coaching?",
        "short": "360-degree feedback gathers confidential input on a leader’s behaviour from their manager, peers, direct reports and sometimes clients, alongside their own self-assessment. In coaching, it closes the gap between how leaders see themselves and how others experience them, and gives coaching goals an evidence-based starting point.",
        "body": [
          "To make 360-degree feedback work well:",
          {
            "bullets": [
              "Use it for development, not appraisal or pay decisions",
              "Protect the anonymity of the people giving feedback",
              "Debrief the results with a qualified coach, not by email",
              "Turn the insights into two or three focused coaching goals",
              "Repeat a short pulse check later to show progress"
            ]
          }
        ],
        "help": "Radiant Best’s executive coaching begins with 360-degree feedback and stakeholder conversations, followed by a confidential debrief with Rohini. Blind spots surface safely and become the focus for growth.",
        "viz": "radial"
      },
      {
        "id": "what-support-do-first-time-managers-need",
        "q": "What support do first-time managers need?",
        "short": "First-time managers need help with the shift from doing the work to leading others through it: role clarity, delegation, giving feedback, handling difficult conversations and building trust, often with former peers. Coaching works especially well at this stage because new skills are practised on real situations during the first 90 days.",
        "body": [
          "Without support, many strong individual contributors keep doing the work themselves, avoid hard conversations and burn out. A structured 90-day plan, a coach to reflect with and a manager who stays involved make the transition faster and more confident."
        ],
        "help": "Radiant Best’s Emergent Leadership Coaching helps first-time managers and high-potentials grow from great individual contributors into confident leaders, with a clear 90-day plan."
      },
      {
        "id": "what-is-team-coaching",
        "q": "What is team coaching?",
        "short": "Team coaching treats the whole team as the client. A team coach helps the team reflect on its own dynamics (trust, roles, conflict and decision-making) and agree how it will work together towards a shared purpose. It is a specialist discipline with its own professional competencies.",
        "body": [
          "Team coaching is different from team-building or training. Rather than delivering content to the team, the coach helps the team find its own answers and test new ways of working in real time."
        ],
        "help": "Radiant Best’s Team Coaching helps leadership and project teams align on purpose, trust and how decisions get made, guided by the ICF Team Coaching Competencies."
      },
      {
        "id": "why-are-organisations-investing-in-executive-coaching",
        "q": "Why are organisations investing in executive coaching?",
        "short": "Organisations invest in coaching because leadership roles are growing more complex, change is constant and the cost of a leader derailing is high. Coaching offers personalised, confidential development that fits around demanding schedules and focuses directly on the behaviours the business needs, which is why it is increasingly part of succession and high-potential programmes.",
        "body": [
          "Coaching is often used for successors to critical roles, newly promoted leaders, high-potential talent, women leaders in the pipeline and senior teams leading transformation."
        ],
        "help": "Rohini spent two decades in HR leadership, including designing development for successors to critical roles. She builds coaching that serves your talent strategy as well as the individual leader."
      }
    ]
  },
  {
    "id": "founders-and-ceos",
    "label": "Founders and CEOs",
    "icon": "Rocket",
    "intro": "Why founders and leaders at the top work with a coach, and what changes when they do.",
    "title": "For founders, entrepreneurs and CEOs",
    "items": [
      {
        "id": "do-entrepreneurs-need-a-business-coach-or-a-leadership-coach",
        "q": "Do entrepreneurs need a business coach or a leadership coach?",
        "short": "A business coach usually focuses on the company: strategy, sales and operations. A leadership coach focuses on the founder: decision-making, delegation, building a team and leading under pressure. As a business grows, the founder’s own leadership often becomes the limiting factor, and that is where leadership coaching adds the most value.",
        "body": [
          "Many founders benefit from both. If your challenges are mostly about people, priorities, energy and decisions, a leadership coach is the better starting point."
        ],
        "help": "Radiant Best’s Holistic Entrepreneur Coaching grows the business by growing the founder, linking your personal leadership to what your venture needs next."
      },
      {
        "id": "why-do-ceos-and-founders-work-with-an-executive-coach",
        "q": "Why do CEOs and founders work with an executive coach?",
        "short": "Leaders at the top rarely receive honest, independent feedback and have few people they can think aloud with safely. An executive coach acts as a confidential thinking partner, helping CEOs test decisions, challenge their own assumptions, manage board and stakeholder dynamics, and lead culture and succession deliberately.",
        "body": [
          "CXO coaching also creates time to step back from the quarter and consider the legacy a leader wants to build."
        ],
        "help": "Radiant Best’s CXO Leadership Coaching gives leaders at the very top a private space to think, with strict confidentiality and a focus on the leader they want to be remembered as."
      },
      {
        "id": "how-can-coaching-help-a-founder-grow-from-doer-to-leader",
        "q": "How can coaching help a founder grow from doer to leader?",
        "short": "Coaching helps founders stop doing everything themselves. It clarifies where their time creates the most value, builds the confidence to delegate, and supports hiring and developing a leadership team, aligning co-founders and making decisions under uncertainty. The founder becomes the builder of the business rather than its bottleneck.",
        "body": [
          {
            "bullets": [
              "Delegation and building a team that runs without you at the centre",
              "Hiring and developing your first leaders",
              "Co-founder alignment",
              "A sounding board for pricing, funding, pivots and priorities",
              "Protecting your energy and wellbeing as the business grows"
            ]
          }
        ],
        "help": "With Radiant Best, founders are both client and sponsor, so goals, pace and session rhythm fit the business. You grow as fast as your company does."
      }
    ]
  },
  {
    "id": "ideas-and-models",
    "label": "Ideas and models",
    "icon": "Lightbulb",
    "intro": "Popular coaching rules and leadership models, explained simply.",
    "title": "Leadership and coaching ideas explained",
    "items": [
      {
        "id": "what-is-the-70-30-rule-in-coaching",
        "q": "What is the 70/30 rule in coaching?",
        "short": "The 70/30 rule is a widely used rule of thumb that in a good coaching conversation the client does about 70% of the talking and the coach about 30%. It reflects a core principle of professional coaching: insight comes from the client’s own thinking, drawn out through active listening and powerful questions, not from the coach’s advice.",
        "body": [
          "Some coaches aim for an even stricter 80/20 balance. The exact ratio matters less than the outcome: the leader leaves owning the answer. Listening actively and evoking awareness, two core coaching skills, describe exactly this."
        ],
        "help": "In Rohini’s sessions you do most of the thinking and talking, guided by focused questions that help you see your situation differently. That is how answers become yours, and why they last.",
        "viz": "split"
      },
      {
        "id": "what-are-the-4-cs-of-coaching",
        "q": "What are the 4 C’s of coaching?",
        "short": "One widely cited model, from coaching-effectiveness research by Jean Côté and Wade Gilbert, describes four outcomes of effective coaching: Competence, Confidence, Connection and Character. Applied to leadership, it means a leader grows in skill, in belief in themselves, in the quality of their relationships and in the integrity with which they lead.",
        "body": [
          "Other “4 C” frameworks exist, but they share the same idea: good coaching develops the whole person, not just a single skill."
        ],
        "help": "Radiant Best’s coaching builds all four: practical leadership skill, steady confidence, stronger relationships and values-led leadership. That is what becoming your Radiant Best means.",
        "viz": "four-cs"
      },
      {
        "id": "what-is-the-30-60-90-rule-in-leadership",
        "q": "What is the 30-60-90 rule in leadership?",
        "short": "A 30-60-90 day plan breaks a new leadership role into three stages: the first 30 days to listen and learn, the next 30 to shift from doing to leading and secure early wins, and the final 30 to build momentum and set longer-term direction. The approach was popularised by Michael Watkins’s book The First 90 Days.",
        "body": [
          "A good plan agrees expectations with your own manager early, builds relationships with every team member and key stakeholders, and chooses a small number of visible early wins."
        ],
        "help": "Radiant Best helps new and newly promoted leaders build and carry out a personal 90-day plan, with coaching support at every stage.",
        "viz": "phases"
      },
      {
        "id": "what-is-the-coaching-leadership-style",
        "q": "What is the coaching leadership style?",
        "short": "The coaching leadership style is one of six leadership styles identified in Daniel Goleman’s research, published in Harvard Business Review as “Leadership That Gets Results”. Coaching leaders focus on developing people for the future: asking questions, giving feedback, delegating stretching work and linking individual goals to the organisation’s direction.",
        "body": [
          "The style works best with people who want to grow and is less suited to a crisis that needs fast, directive decisions. The most effective leaders switch between styles as situations demand."
        ],
        "help": "Radiant Best helps managers adopt a coaching style with their own teams, so that leaders develop more leaders."
      },
      {
        "id": "what-is-executive-presence-and-can-it-be-coached",
        "q": "What is executive presence, and can it be coached?",
        "short": "Executive presence is the ability to inspire confidence in your judgement, communication and composure, so that others want to follow your lead. Research by Sylvia Ann Hewlett describes it as a combination of gravitas, communication and appearance. Yes, it can be coached, because it rests on behaviours that can be understood, practised and refined.",
        "body": [
          "Coaching for executive presence usually starts with feedback on how a leader currently comes across, then works on composure under pressure, clarity and brevity in communication, and the confidence to take a position in senior forums."
        ],
        "help": "Through Executive and Women Leadership coaching, Rohini helps leaders build presence that is authentic to them, with stakeholder feedback that shows the change.",
        "viz": "pillars"
      }
    ]
  },
  {
    "id": "women-in-leadership",
    "label": "Women in leadership",
    "icon": "Crown",
    "intro": "Coaching that helps women leaders build voice, presence and influence.",
    "title": "Women in leadership",
    "items": [
      {
        "id": "what-is-women-leadership-coaching-and-why-does-it-matter",
        "q": "What is women leadership coaching, and why does it matter?",
        "short": "Women leadership coaching supports women managers and senior leaders in building voice, presence and influence, navigating bias and visibility challenges, and growing their careers without sacrificing wellbeing. The most effective programmes combine one-to-one coaching with peer circles and involve the line manager, so personal growth turns into real opportunity.",
        "body": [
          "For organisations, investing in women leaders strengthens the leadership pipeline and helps retain talent at the stages where many careers stall."
        ],
        "help": "Radiant Best’s Women Leadership Excellence programme combines one-to-one coaching, peer circles and three-way manager check-ins. Lead with presence and make your mark."
      }
    ]
  }
];

export const FAQ_COUNT = FAQ_CATEGORIES.reduce((n, c) => n + c.items.length, 0);
