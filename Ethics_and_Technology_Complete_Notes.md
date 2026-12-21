# Ethics and Technology — Complete Study Notes

Course notes compiled from `Ethics_and_Technology_CSDA.docx`, Lectures 1–25, and the Lecture 10 fairness metrics worked example. Slide numbers, repeated headers/footers, and presentation template metadata have been removed without omitting any lecture content.

## Table of Contents

- [Course Syllabus — Ethics and Technology (CSDA)](#course-syllabus--ethics-and-technology-csda)
- [Lecture 1 — Foundations of Ethics and Technology: Why Ethics Belongs in the Engineering Room](#lecture-1-foundations-of-ethics-and-technology-why-ethics-belongs-in-the-engineering-room)
- [Lecture 2 — Consequentialism: Utilitarianism and Its Discontents](#lecture-2-consequentialism-utilitarianism-and-its-discontents)
- [Lecture 3 — Deontology, Rights and Justice](#lecture-3-deontology-rights-and-justice)
- [Lecture 4 — Virtue Ethics, Care Ethics and Professional Codes](#lecture-4-virtue-ethics-care-ethics-and-professional-codes)
- [Lecture 5 — Privacy: Concepts and Contextual Integrity](#lecture-5-privacy-concepts-and-contextual-integrity)
- [Lecture 6 — Consent, Notice and the Design of Choice](#lecture-6-consent-notice-and-the-design-of-choice)
- [Lecture 7 — Privacy and Data Ethics: The Regulatory Landscape (GDPR, CCPA/CPRA, India DPDP Act 2023)](#lecture-7-privacy-and-data-ethics-the-regulatory-landscape-gdpr-ccpa-cpra-india-dpdp-act-2023)
- [Lecture 8 — Ownership, Anonymisation and Surveillance Capitalism](#lecture-8-ownership-anonymisation-and-surveillance-capitalism)
- [Lecture 9 — Algorithmic Bias and Fairness: Where Bias Comes From](#lecture-9-algorithmic-bias-and-fairness-where-bias-comes-from)
- [Lecture 10 — Formalising Fairness: Metrics and Impossibility](#lecture-10-formalising-fairness-metrics-and-impossibility)
  - [Lecture 10 (Worked Example) — Fairness Metrics: Step-by-Step Calculations](#lecture-10-worked-example-fairness-metrics-step-by-step-calculations)
- [Lectures 11–12 — Transparency, Explainability and Auditing](#lectures-11-12-transparency-explainability-and-auditing)
- [Lecture 13 — Intellectual Property and Digital Rights: Copyright, Patents and Trade Secrets in Software](#lecture-13-intellectual-property-and-digital-rights-copyright-patents-and-trade-secrets-in-software)
- [Lecture 14 — Software Licensing and the Open-Source Commons](#lecture-14-software-licensing-and-the-open-source-commons)
- [Lecture 15 — Piracy, DRM and IP in the Age of Generative AI](#lecture-15-piracy-drm-and-ip-in-the-age-of-generative-ai)
- [Lecture 16 — Cybersecurity: Security as a Professional Duty](#lecture-16-cybersecurity-security-as-a-professional-duty)
- [Lecture 17 — Ethical Hacking: Authorisation, Scope and Disclosure](#lecture-17-ethical-hacking-authorisation-scope-and-disclosure)
- [Lecture 18 — Cybersecurity: Breaches and Cyber Law (Equifax, Aadhaar, Uber)](#lecture-18-cybersecurity-breaches-and-cyber-law-equifax-aadhaar-uber)
- [Lecture 19 — Attention, Amplification and Platform Design](#lecture-19-attention-amplification-and-platform-design)
- [Lecture 20 — Misinformation, Moderation and Censorship](#lecture-20-misinformation-moderation-and-censorship)
- [Lecture 21 — Mental Health, Minors and Duty of Care](#lecture-21-mental-health-minors-and-duty-of-care)
- [Lecture 22 — Machine Ethics: AI Agents and Moral Responsibility](#lecture-22-machine-ethics-ai-agents-and-moral-responsibility)
- [Lecture 23 — Autonomous Vehicles and Robotics](#lecture-23-autonomous-vehicles-and-robotics)
- [Lecture 24 — Gene Editing and the Bio–Data Frontier](#lecture-24-gene-editing-and-the-bio-data-frontier)
- [Lecture 25 — Automation, Labour and Technological Unemployment](#lecture-25-automation-labour-and-technological-unemployment)

---

# Course Syllabus — Ethics and Technology (CSDA)

**Computer Science and Data Analytics (CSDA)**

| Field | Value |
| --- | --- |
| Course Name | Ethics and Technology |
| Course Number | BO CDA 401 |
| Course Credit | 3-0-0-3 |

Foundations of Ethics and Technology: Ethical frameworks: Utilitarianism, deontology, and virtue ethics, Impact of technology on society, Privacy and Data Ethics: Data privacy, consent, and global regulations (GDPR, CCPA), Data ownership and ethical use of personal data, Algorithmic Bias and Fairness: Recognizing biases in AI algorithms, Techniques for building fair and transparent systems, Intellectual Property and Digital Rights: Copyright, patents, and software licensing, Challenges in piracy and open-source software, Cybersecurity and Ethical Hacking: Security responsibilities and ethical hacking practices, Case studies on data breaches and cyber laws, Social Media and Its Challenges: Misinformation, censorship, and mental health concerns, Ethical issues in social media algorithms, Ethics of Emerging Technologies: AI, robotics, autonomous vehicles, and gene editing, Debates on automation and technological unemployment, Case Studies and Debates: Ethical dilemmas in surveillance and privacy, Group discussions and role-play exercises.

**Suggested Readings:**

1. Luciano Floridi, The Ethics of Information, Oxford University Press, 2013.
2. Deborah G. Johnson, Computer Ethics, Pearson, 2018.

---

# Lecture 1 — Foundations of Ethics and Technology: Why Ethics Belongs in the Engineering Room

## Learning Outcomes

- Distinguish descriptive, normative, and applied/professional ethics.
- Explain why “it is legal” and “it is technically possible” do not settle an ethical question.
- Identify stakeholders affected by a computing system.
- Recognize value tensions such as safety vs autonomy and accuracy vs privacy.
- Apply a six-step ethical case-analysis method.

## Why Ethics Belongs in Engineering

- Engineering is not only about whether something can be built.
- Technology increasingly makes decisions that directly affect people.
- Examples: loans, employment, recommendations, medical decisions, identification, privacy and safety.
- Central questions:
- Can we build it?
- Should we build it?
- How should we build it responsibly?

## Opening Case — Volkswagen Defeat Device

- Approximately 11 million diesel vehicles were involved.
- Software detected conditions associated with emissions testing.
- During testing, the engine entered a low-emission mode.
- On-road NOx emissions were reported as up to 40 times the legal limit.
- The ethical issue extends beyond software correctness to responsibility and harm.

## Questions Raised by the Volkswagen Case

- What should an engineer do when technical work may contribute to harm?
- Who is the victim when harm is diffuse and statistical?
- Who is the engineer responsible to: employer, regulator, customer, or society?
- Does “everyone in the industry does it” justify the practice?
- Ethical problems often arise through deadlines, hierarchy and incremental decisions.

## Three Levels of Ethics

- Descriptive ethics — What do people or societies actually believe or do?
- Normative ethics — What ought one to do, and why?
- Applied/professional ethics — What follows for practice in a particular domain?
- Example: “68% of users care about privacy” is descriptive.
- Example: “Is targeted advertising to minors permissible?” is normative.
- Example: “Should an SDK collect device identifiers by default?” is applied ethics.

## The Is–Ought Mistake

- Common error: “Most companies do this, so it is fine.”
- Describing common practice does not ethically justify that practice.
- A descriptive claim answers what IS.
- A normative claim answers what OUGHT to be.
- Ethical justification requires an additional principle and reasoning.

## Ethics Is Not the Same as Law

- Law establishes formal requirements, but legality is not the whole of ethics.
- Law can lag behind technology or fail to address new situations.
- Some ethical duties may not be legal duties.
- Therefore: “It is legal” is not a complete answer to “Is it ethical?”
- Engineers should consider both legal requirements and broader responsibilities.

## Ethics vs Compliance vs Feelings

- Compliance asks: “Can we be punished?”
- Ethics asks: “Should we do it?”
- Moral intuition is a useful starting point, not a final conclusion.
- Ethical claims should be supported by reasons that others can evaluate.
- Relativism (“who’s to say?”) does not remove the need for normative reasoning.

## Structure of Moral Reasoning

**An ethical claim requires three elements:**
1. Principle — a general moral commitment.
2. Facts — an accurate account of what is happening.
3. Inference — a valid connection between principle and facts.
- Many technology disagreements are actually disagreements about facts.

## Why Computing Creates Distinctive Ethical Problems

1. Scale — small error rates can affect millions.
2. Speed and irreversibility — deployment and copying can be rapid; leaked data cannot simply be recalled.
3. Opacity — complex systems may be difficult to explain.
4. Distance — affected people may be invisible to developers.
5. Policy vacuums — technology can arrive before rules and concepts are settled.
6. Many hands — responsibility can diffuse across large teams.

## 1. Scale

- Software decisions can execute millions or billions of times.
- A small percentage error can become a major social problem.
- Example from the lecture: 0.4% false positives in a national ID deduplication system could affect millions.
- Ethical intuition must account for population-level effects.

## 2. Speed and Irreversibility

- Software can move rapidly from development to deployment.
- Digital information can be copied and redistributed almost instantly.
- A leaked dataset cannot simply be recalled.
- Before deployment, engineers should consider reversibility and potential long-term consequences.

## 3. Opacity

- Users may not understand how a system reached a decision.
- Developers may also struggle to explain complex models.
- Important questions include:
- Why was this decision made?
- Who is responsible?
- Can the decision be challenged or corrected?
- Accountability is closely connected with explicability.

## 4. Distance

- The person affected may never meet the developer.
- A rejected loan applicant may not even know a system was involved.
- Distance can make harm less visible to the people designing the system.
- Ethical analysis must deliberately include indirect and non-user stakeholders.

## 5. Policy Vacuums

- Technology may advance faster than laws, regulations and social norms.
- James Moor (1985) describes this as a policy-vacuum problem.
- Questions may arise before society has settled the underlying concepts.
- Examples from the lecture:
- Is a training corpus a “copy”?
- Is location history “personal data”?
- Is a bot “speech”?

## 6. The Many Hands Problem

- Modern systems are built by many contributors.
- Developers, designers, managers, testers and executives may each control only part of the system.
- When responsibility is not deliberately assigned, it can diffuse.
- Ethical engineering therefore requires clear ownership and accountability.

## Technological Determinism

- Mistake: “The technology was coming anyway; ethics is irrelevant.”
- The shape of technology depends on human choices.
- Examples of choices:
- Encryption by default or not?
- Privacy-protective defaults or not?
- How long should data be retained?
- Technology is not independent of design decisions.

## The Neutrality Thesis

- The claim that technology is neutral can hide important design choices.
- Technological artefacts can embody values and priorities.
- Defaults influence the behavior of users who never change them.
- If deletion requires eight steps but consent requires one, the interface has taken a position.

## Value-Sensitive Design

- Values should be treated as design parameters, not afterthoughts.
- Relevant values may include privacy, fairness, autonomy, safety, accessibility and accountability.
**Three investigations:**
- Conceptual — What values matter, and whose values?
- Empirical — How do stakeholders actually experience the system?
- Technical — What mechanisms support or undermine those values?

## Six-Step Ethical Case Method

1. Facts — What is true? What remains unknown?
2. Stakeholders — Who is affected, including non-users and excluded groups?
3. Values in tension — Identify at least two genuinely conflicting values.
4. Options — Generate at least three alternatives, including redesign.
5. Ethical frameworks — Test options using consequences, duties/rights, and professional character.
6. Decision — State the preferred option and what evidence could change your mind.

## Step 1 — Facts

- Separate established facts from assumptions.
- Ask what is known and what is uncertain.
- Avoid treating interpretations as facts.
- Example: “The system rejected 15% of applicants” is different from “the system intentionally discriminates.”

## Step 2 — Stakeholders

- Identify everyone affected by the system.
- Include direct users and indirect stakeholders.
- Consider:
- Users and customers
- Non-users and future users
- People excluded by the system
- Developers, managers, regulators and communities

## Step 3 — Values in Tension

- Ethical problems often involve conflicts between legitimate values.
- Examples:
- Safety vs autonomy
- Accuracy vs privacy
- Speed vs due process
- The goal is to identify the actual trade-off rather than simply labeling one side “good” and the other “bad.”

## Step 4 — Generate Options

- Avoid reducing the problem to “build” versus “do not build.”
- Generate at least three options.
- Consider redesign, limited deployment, human review, additional consent, auditing or pilot testing.
- Ethical engineering frequently means changing the design rather than abandoning the technology.

## Step 5 — Evaluate Ethical Options

- Consequences: What benefits and harms are likely?
- Duties and rights: What obligations and rights are involved?
- Character/professional norms: What would a responsible professional do?
- Use at least two frameworks so that the analysis is not overly narrow.

## Step 6 — Decide and Remain Revisable

- State the preferred option and justify it.
- Identify remaining uncertainties.
- State what evidence could change the conclusion.
- A position that cannot be revised by evidence is not a strong reasoned position.

## Worked Example — Automated CV Ranking

- Case: A campus placement portal wants to automatically rank student CVs.
- Facts: What data and algorithm are used? How accurate is it? Is there human review?
- Stakeholders: students, recruiters, placement officers, developers and excluded students.
- Values: efficiency vs fairness; speed vs transparency; automation vs human judgment.
- Options: full automation, no automation, or automated ranking with human review and appeal.
- Key ethical question: How can efficiency be achieved without sacrificing fairness and accountability?
- Decision: A human-reviewed system with transparency and an appeal mechanism may provide a better balance than completely automated ranking.

## Discussion Questions

1. Is “everyone in the industry optimises for the test cycle” a defence, an excuse, or neither?
2. Give one computing example where law is clearly behind ethics.
3. Give one example where law may arguably be ahead of ethics.
4. Is a default setting persuasion, manipulation, or neither?
5. What evidence would change your ethical judgment in a technology case?

## Key Takeaways

- Ethics asks what we ought to do, not merely what is legal or technically possible.
- Computing creates distinctive ethical challenges because of scale, speed, opacity, distance, policy vacuums and many hands.
- Design choices and defaults can embody values.
- Ethical responsibility should be considered throughout the engineering lifecycle.
- Use the six-step method: Facts → Stakeholders → Values → Options → Frameworks → Decision.

## Suggested Reading

- Johnson, Computer Ethics, Chapter 1.
- James Moor, “What Is Computer Ethics?” (1985).
- ACM Code of Ethics.
- (The ACM Code will be revisited in Lecture 4.)

---

# Lecture 2 — Consequentialism: Utilitarianism and Its Discontents

## Learning Outcomes

- State the utilitarian principle precisely.
- Distinguish act utilitarianism from rule utilitarianism.
- Apply expected-value reasoning to system-design choices.
- Explain the major objections to utilitarianism.

## 1. Consequentialism

- The moral quality of an action is determined by its outcomes.
- Central question: What will happen if we do this?
- Compare benefits, harms, probabilities, scale and time horizon.
- The preferred action is the one with the better overall consequences.

## 2. Utilitarianism

- The dominant form of consequentialism in this lecture.
- Right action = greatest aggregate wellbeing.
- Each person's interests count equally.
- The analysis asks both how much benefit occurs and who receives it.

## 3. Bentham and the Felicific Calculus

- Jeremy Bentham (1789) proposed systematic evaluation of pleasure and pain.
- Factors: intensity, duration, certainty, propinquity, fecundity, purity and extent.
- Extent asks how many people are affected.
- The approach treats each person's interests as morally relevant.

## 4. John Stuart Mill

- Mill (1863) distinguished higher and lower pleasures.
- Higher pleasures include intellectual, moral and cultural development.
- Mill also developed a strong liberty principle.
- Power over an individual is generally justified to prevent harm to others.

## 5. Forms of Utilitarianism

- Hedonistic: maximize pleasure and minimize suffering.
- Preference: maximize satisfaction of preferences or interests.
- Negative: prioritize reducing suffering.
- Act: evaluate individual actions.
- Rule: adopt rules whose general observance maximizes utility.

## 6. Act vs Rule Utilitarianism

- Act utilitarianism asks which particular action produces the greatest utility.
- Rule utilitarianism asks which general rule produces the greatest utility when widely followed.
- A one-time exception may help in a particular case.
- A general rule permitting the same exception may create larger long-term harms.

## 7. Why the Distinction Matters in Software

- Software converts decisions into repeatable rules.
- A one-off exception can become institutionalized in code.
- A rule may execute thousands or millions of times.
- Engineers must consider both immediate outcomes and consequences of making a behavior systematic.

## 8. Consequentialism in Technology

- A/B testing compares outcomes.
- Metric optimization selects alternatives using measured consequences.
- Cost-benefit analysis compares expected gains and losses.
- Risk assessment commonly uses probability × severity.
- Medical triage and safety engineering often require outcome comparison.

## 9. A/B Testing — Whose Utility?

- A higher conversion rate may benefit a platform or advertiser.
- Engagement time may not capture user regret or wellbeing.
- Ask whose interests are represented by the metric.
- Also ask whose interests are missing from the objective.

## 10. Expected-Value Reasoning

- Expected harm = probability × severity.
- This is common in engineering risk assessment.
- Numerical analysis requires decisions about what counts as a benefit or harm.
- Not every ethically important value is easy to quantify.

## 11. Case: Surge Pricing During a Flood

- A ride-hailing app can enable surge pricing during a citywide flood.
- For: higher prices may attract more drivers and increase total rides.
- Against: willingness to pay may track wealth rather than urgency.
- Long-term reputation and regulatory consequences must also be considered.

## 12. The Aggregation Question

- Who is included in the calculation?
- How many people are affected?
- How severe are the benefits and harms?
- Over what time horizon?
- Compared with which alternative?
- The ethical work lies in defining these assumptions, not merely doing arithmetic.

## 13. Objection 1 — Aggregation and Justice

- Utilitarianism can permit severe harm to a minority for diffuse gains to a majority.
- Total utility may hide the distribution of harms.
- The key question is what the harmed minority is owed.
- Le Guin'sOmelas is a canonical illustration of this problem.

## 14. Computing Example — Fraud Detection

- Imagine a fraud model with a 0.1% false-positive rate.
- Suppose 50,000 innocent people have accounts frozen while 5 million transact more cheaply.
- Aggregate utility may appear positive.
- But concentrated harms to the 50,000 require separate ethical attention.

## 15. Objection 2 — Measurement

- Interpersonal utility is difficult to measure and compare.
- Consequences can extend far into the future.
- Technology often substitutes measurable proxies for values that are difficult to measure.
- A metric may become misleading when it becomes the optimization target.

## 16. Goodhart's Law

- When a measure becomes a target, it can cease to be a good measure.
- Watch-time may initially approximate satisfaction.
- Optimizing watch-time can create autoplay loops or provocative content.
- The metric can improve while the underlying value declines.

## 17. Engagement ≠ Value

- Engagement may result from usefulness, entertainment or manipulation.
- Outrage can outperform accuracy on engagement metrics.
- Long sessions do not necessarily mean greater wellbeing.
- Ethical design requires careful selection of objectives and proxies.

## 18. Objection 3 — Demandingness and Integrity

- Bernard Williams argues that strict consequentialism can make individuals mere conduits for the best outcome.
- It may leave insufficient room for personal projects, loyalties and professional integrity.
- An engineer may reasonably say: I will not write that code.
- Question: does maximizing welfare always override integrity?

## 19. Objection 4 — Rights

- Under strict utilitarianism, rights may be protected when doing so maximizes utility.
- This conflicts with views treating rights as boundaries or constraints.
- Privacy may seem wrong to violate even when doing so creates additional benefits.
- Question: are some rights non-negotiable?

## 20. What Survives?

- Consequentialism forces us to ask who is affected and by how much.
- It encourages the counterfactual question: compared to what?
- It underwrites impact assessment and risk analysis.
- The failure is not caring about outcomes; it is aggregating carelessly or measuring the wrong thing.

## 21. Recommender-System Exercise

- Naive objective: maximize video watch-time.
- Ask what should actually enter the utility calculation.
- Possible considerations: wellbeing, long-term satisfaction, content quality and misinformation risk.
- Ask over what time horizon the objective should be optimized.

## 22. A/B Testing Without User Knowledge

- Can undisclosed A/B testing be justified on utilitarian grounds?
- Compare a minor 2% UI change with an emotional-contagion experiment.
- Consider magnitude, probability, consent, reversibility and harm.
- The consequentialist answer may differ substantially between the two cases.

## 23. Revealed vs Reflective Preferences

- Revealed preference: what users appear to choose.
- Reflective preference: what users would prefer after considering consequences.
- A recommender may optimize repeated viewing even when users later regret it.
- Should systems satisfy immediate behavior or considered interests?

## 24. Practical Engineering Guidance

- Make the objective function explicit.
- Identify all affected stakeholders.
- Question whether the metric represents the real value.
- Examine distribution as well as total benefit.
- Include long-term and indirect consequences.
- Compare against realistic alternatives.

## 25. Key Takeaways

- Consequentialism evaluates actions by outcomes.
- Utilitarianism seeks maximum aggregate wellbeing with equal consideration of interests.
- Act and rule utilitarianism differ in the unit of evaluation.
- Technology already uses consequentialist reasoning through optimization and risk assessment.
- Major objections concern justice, measurement, integrity and rights.
- Use outcome-based reasoning carefully and transparently.

## Suggested Reading

- Mill, Utilitarianism, Chapter 2 (extract).
- Johnson, Computer Ethics, Chapter 2.
- Optional: Bernard Williams, A Critique of Utilitarianism.

---

# Lecture 3 — Deontology, Rights and Justice

## Learning Outcomes

- Apply both formulations of Kant’s Categorical Imperative to technology cases
- Distinguish perfect and imperfect duties
- Explain negative and positive rights
- Use Rawls’s framework to evaluate systems distributing benefits and burdens

## 1. What Is Deontology?

- Deontology is duty-based ethics
- Moral worth depends on the act and the will behind it, not simply the outcome
- Kant: the only thing good without qualification is a good will
- Acting from duty differs from merely acting in accordance with duty

## Good Will and Moral Worth

- A correct action can have different moral worth depending on motivation
- Example: a shopkeeper may be honest because honesty is morally right—or because dishonesty loses business
- Kant gives moral significance to acting from duty
- Technology lesson: technical success does not automatically imply moral success

> [Image 1: Portrait of Immanuel Kant]
> [Image 2: Book cover — Kant: Groundwork of the Metaphysics of Morals, Edited by Mary Gregor, Introduction by Christine M. Korsgaard, Cambridge Texts in the History of Philosophy]

## 2. Categorical Imperative

- A categorical imperative expresses a moral requirement independent of personal goals
- It differs from a hypothetical imperative such as: “If you want X, do Y”
**Two formulations especially relevant to technology:**
1. Universalisability
2. Humanity as an End

> [Image: Categorical Imperative. — "A moral law that is unconditional or absolute ... the validity or claim of which does not depend on any ulterior motive or end. If the action is good of itself, independent of its outcome it is categorical. For example, Thou shalt not steal, is categorical whereas If you want a good business reputation, then don't shortchange your customers is an hypothetical imperative. If you want x, do y — its means end reason. Formulation of Categorical imperative by Kant: 1. Universalize your Maxim – Universalize your law. & 2. Treat a Person as Ends – not as means."]

## Formulation 1 — Universalisability

- Act only on a maxim that you can at the same time will to become a universal law
- A maxim is the principle underlying an action
- The test is about contradiction—not simply predicting what would happen if everyone acted similarly
- False promises illustrate a self-defeating maxim

## Universalisability in Computing

- Example: scraping a website while ignoring robots.txt because “my crawler is small”
- Ask: could the principle behind this action be accepted as a universal rule?
- If everyone ignored such restrictions, the conditions enabling an open web could be undermined
- Ethical lesson: individual smallness does not automatically justify a questionable principle

## Formulation 2 — Humanity as an End

- Treat humanity, in yourself and others, always as an end and never merely as a means
- Using people as means is not automatically wrong; ordinary cooperation involves this
- The problem is bypassing people’s rational agency and treating them merely as instruments
- Respect autonomy, informed choice and human dignity

## Humanity as an End in Technology

- Applications: informed consent, deceptive UX, dark patterns, undisclosed experiments
- Manipulative design can bypass the user’s capacity to make an informed decision
- A good outcome does not automatically justify deception or manipulation
- Hidden nudging is an ethical red flag

## 3. Perfect and Imperfect Duties

- Perfect duties: strict and universal obligations
- Examples: do not deceive; do not coerce
- Technology example: do not deliberately build a backdoor into encryption
- Imperfect duties: obligations with latitude in how and when they are fulfilled
- Technology example: contributing to open-source security

## Objections to Deontology

- Rigidity: what happens when duties conflict?
- Murderer-at-the-door problem raises the question of absolute duties
- W.D. Ross: prima facie duties can be overridden by stronger duties
- Formalism: the description/generalisation of a maxim can affect the analysis
- Trade-offs: engineering routinely involves competing values

## 4. Rights — The Practical Language of Deontology

- Rights are central to law and technology policy
- Negative right: a right against interference
- Positive right: a right to provision
- Legal right: conferred by a legal system
- Moral/human right: held by virtue of personhood

## Negative vs Positive Rights

- Negative rights: freedom from surveillance; freedom of expression
- Positive rights: right to internet access; right to explanation
- Key question: what action or restraint does the right require?
- Every right implies a corresponding duty-bearer

## Rights Conflicts

- Rights can conflict with other rights
- Example: right to be forgotten vs others’ right to receive information
- Technology law often requires adjudication of competing claims
- Useful principles: proportionality, necessity and least-restrictive means

## Privacy and the Indian Constitutional Context

- Article 21 of the Indian Constitution is central to privacy analysis
- K.S. Puttaswamy v. Union of India (2017): privacy recognised as a fundamental right
- Lecture framework: legality, legitimate aim, proportionality, procedural safeguards
- Relevant to surveillance, biometric systems, digital identity and data governance

## 5. Justice and Distribution

- Justice asks how benefits and burdens should be distributed
- Critical for systems operating at scale: credit, admissions, policing, welfare
- Aristotle: treat like cases alike and unlike cases differently according to relevant differences
- The difficult question is: which differences are morally relevant?

## 6. Rawls — A Theory of Justice

- Rawls asks us to imagine choosing principles behind a veil of ignorance
- We do not know our eventual social position
**Two central ideas in the lecture:**
- Equal basic liberties
- Difference principle, together with fair equality of opportunity

## Veil of Ignorance — Technology Application

- Imagine designing a system without knowing whether you will be advantaged or disadvantaged by it
- Example: credit-scoring threshold
- Would you accept the false-rejection rate if you might be a thin-file rejectee?
- Design implication: consider systems from the perspective of every affected group

> [Image Diagram: Original position -> Veil of Ignorance -> diverse group of people (varying ages, genders, wealth, and disabilities)]

## Difference Principle

- Inequalities may be permissible only if they benefit the least advantaged
- Ask who gains and who bears the burden
- A system can be unequal without automatically being unjust
- The ethical question is whether the inequality improves the position of those least advantaged

> [Image Box: The difference principle — All inequalities must benefit the worst off: is Rawls right that we would choose this principle? Consider the table below: | (empty) | Richer | Poorer | Average | ; A: 50, 40, 45 ; B: 150, 30, 90. Should we 'maximise the minimum' (A) or 'maximise the average' (B)?]

## 7. Nozick — Entitlement Theory

- Justice is historical rather than based on a desired distribution pattern
- Holdings are just when justly acquired and justly transferred
- Technology connection: data ownership and the claim that users agreed to terms
- Raises questions about legitimate acquisition, transfer and consent

## 8. Sen and Nussbaum — Capability Approach

- Ask not only what resources people have, but what they are actually able to do and be
- Useful for digital inclusion
- A service delivered only through a smartphone app may exclude people without access, connectivity or digital capability
- Focus: real opportunities and meaningful participation

## Justice Theories — Quick Comparison

| Thinker | Central Question | Key Idea | Technology Application |
| --- | --- | --- | --- |
| Aristotle | How should people be treated? | Like cases alike; unlike cases differently according to relevant differences | Algorithmic fairness |
| Rawls | What rules would rational people choose fairly? | Veil of ignorance; difference principle | AI allocation, admissions, credit |
| Nozick | Were holdings acquired and transferred justly? | Historical entitlement | Data ownership and consent |
| Sen/Nussbaum | What can people actually do and be? | Capabilities | Digital inclusion and accessibility |

## Case Study — Automated Welfare Eligibility

- Manual verification is replaced by an automated eligibility engine
- Overall errors decrease
- Residual errors concentrate among applicants with irregular documentation
- Question: can greater overall accuracy still produce an unjust outcome?

## Case Analysis — Three Ethical Lenses

- Utilitarianism: does overall welfare improve?
- Kant / Humanity: are affected applicants treated as persons with agency?
- Rawls: does the system improve or worsen the position of the least advantaged?
- The theories may disagree because they ask different moral questions

## Technology Ethics — Practical Framework

1. Identify the action and underlying maxim
2. Test universalisation
3. Check respect for human agency
4. Identify duties and rights
5. Identify duty-bearers
6. Examine distribution of benefits and burdens
7. Apply Rawls and capability perspectives

## Discussion Questions

- Can a company treat users merely as means while giving them a great product for free?
- Does a right to explanation make sense if a model is genuinely uninterpretable?
- Who bears the duty to provide an explanation?
- Is Rawls’s veil of ignorance a usable design heuristic for software teams?

## Key Takeaways

- Deontology → duty, principle and moral will
- Categorical Imperative → universal principles and respect for humanity
- Perfect duties → strict obligations; imperfect duties → latitude
- Rights → claims that imply duty-bearers
- Justice → distribution of benefits and burdens
- Rawls → fairness from behind the veil of ignorance
- Nozick → historical entitlement
- Sen/Nussbaum → real capabilities
- Ethical technology requires more than technical efficiency

## Suggested Reading

- Kant, Groundwork, Section II (extract)
- Rawls, A Theory of Justice, §§3–4 and §11 (extracts)
- K.S. Puttaswamy — summary of the four-part test
- Use the lecture’s concepts to analyse contemporary technology cases

---

# Lecture 4 — Virtue Ethics, Care Ethics and Professional Codes

> **Overview:** From “What should I do?” to “What kind of person and professional should I be?”

## Learning Outcomes

- Characterise virtue ethics and explain its relevance to professional practice
- Explain care ethics and its critique of impartialist theories
- Understand Floridi’s Information Ethics
- Navigate the ACM and IEEE professional codes
- Integrate all four perspectives using a practical ethical framework

## 1. Virtue Ethics — The Central Question

- Virtue ethics shifts the focus from individual actions to moral character
- Central question: What kind of person should I become?
- For professionals: What kind of engineer, researcher or technology professional should I be?
- Ethical behaviour involves developing stable dispositions to act well

## Aristotle — Four Key Concepts

- Eudaimonia → human flourishing; a life well lived
- Aretē → virtue or excellence developed through habituation
- Doctrine of the Mean → virtue between deficiency and excess
- Phronesis → practical wisdom and judgement in particular situations

## Eudaimonia — Human Flourishing

- Not simply pleasure or temporary happiness
- Represents a life lived well and meaningfully
- Professional flourishing includes competence, integrity, contribution and sound judgement
- Salary, promotion and status are external goods, not the whole meaning of professional excellence

## Aretē — Virtue and Habituation

- Virtue is a stable, trained disposition to feel and act well
- Virtues develop through repeated practice rather than memorising rules
- Examples: repeatedly reporting errors honestly builds professional integrity
- Ethical education should therefore include practice, reflection and judgement

## Doctrine of the Mean

- Virtue generally lies between deficiency and excess
- Courage: between cowardice and recklessness
- Generosity: between meanness and prodigality
- The mean is not a mathematical average—it is the appropriate response for the situation

## Phronesis — Practical Wisdom

- Practical wisdom determines what a particular situation requires
- Rules cannot specify every possible application
- Engineers often face incomplete specifications, uncertainty and competing responsibilities
- Good judgement is therefore a core professional virtue

## Virtue Ethics and Engineering

- Engineering can be understood as a professional practice with internal and external goods
- Internal goods: robustness, elegance, correctness, reliability and honesty about limitations
- External goods: salary, promotion, valuation and status
- Organisational incentives can distort professional judgement

## Internal vs External Goods

- Risk: pressure to ship may encourage hiding technical debt
- Metrics may quietly redefine what counts as “good work”
- A virtuous professional protects the integrity of the practice
- Ethical question: Are organisational incentives supporting or corrupting professional excellence?

## Candidate Virtues for Data Professionals

- Epistemic humility → calibrated confidence in models
- Candour → reporting flaws honestly
- Care for the user → attention to user needs without contempt or paternalism
- Courage → raising concerns responsibly
- Justice → attention to distribution and unequal impact

## Virtue, Deficiency and Excess

- Epistemic humility: deficiency = overclaiming; excess = paralysis
- Candour: deficiency = concealment; excess = indiscriminate disclosure
- Care: deficiency = contempt; excess = paternalism
- Courage: deficiency = silence; excess = grandstanding or martyrdom
- Justice: deficiency = indifference; excess = tokenism

## Strengths and Weaknesses of Virtue Ethics

- Strength: explains moral motivation and professional character
- Strength: explains how people can drift ethically within bad institutions
- Weakness: gives less precise action guidance than rule-based theories
- Weakness: interpretation of virtues can vary across cultures and contexts

## 2. Care Ethics — A Different Starting Point

- Associated with Gilligan, Noddings and Held
- Challenges the assumption that morality is primarily impartial rule application
- Begins from relationships, dependence, vulnerability and responsiveness
- Moral attention focuses on particular people and their circumstances

## Care Ethics in Technology

- Design for people dependent on systems: elderly users, children, migrant workers and people in crisis
- Ask: Who is not represented in the user persona?
- Reframe accessibility and inclusive design as moral attention, not merely compliance
- Question assumptions that users are always fully rational and autonomous

## Care, Vulnerability and Consent

- Real users may be stressed, dependent, inexperienced or vulnerable
- Consent systems should not assume perfect understanding or unlimited attention
- Care ethics asks what a relationship with a vulnerable user requires
- Technology should respond responsibly to dependency and unequal power

## Other Ethical Correctives

- Feminist critiques: examine power, gender, care and whose experiences count
- Postcolonial critiques: examine technological power and whose knowledge is privileged
- Environmental ethics: consider non-human and future-generation interests
- Data centres and model training have water and energy footprints

## 3. Floridi’s Information Ethics

- Focuses on the ethics of the informational environment
- Infosphere → environment of informational entities
- Inforgs → informational organisms embedded in the infosphere
- Floridi proposes a macroethics that is ontocentric rather than purely anthropocentric or biocentric

## Ontocentrism and Information

- The informational entity is treated as a fundamental moral patient
- Entropy refers broadly to destruction or corruption of information
- This extends ethical attention beyond direct human consequences
- Critical question: Is information corruption intrinsically wrong, or wrong because of its effects on people?

## Floridi’s Four Laws

1. Entropy ought not to be caused
2. Entropy ought to be prevented
3. Entropy ought to be removed
4. Information ought to be promoted by preserving, cultivating and enriching informational entities

## Level of Abstraction — LoA

- Ethical analysis depends on the selected set of observables
- The Level of Abstraction should be stated explicitly
- The same algorithm can be described as code, a decision system or a social institution
- Disputes about whether an algorithm is “biased” may partly be disputes about the level of analysis

## Distributed Morality — Many Hands

- Modern technology is produced by many contributors
- Responsibility can be distributed across engineers, managers, designers, vendors and institutions
- Each individual contribution may appear negligible
- Ethical challenge: how should responsibility be assigned in complex socio-technical systems?

## 4. Professional Codes as Institutionalised Ethics

- Professional codes convert ethical ideals into professional expectations
- Key examples: ACM Code of Ethics (2018) and IEEE Code of Ethics
- Codes provide professional language for raising concerns
- They also help define what responsible professional practice means

## ACM Code — General Ethical Principles

- Contribute to society and human wellbeing
- Avoid harm
- Be honest and trustworthy
- Be fair and take action against discrimination
- Respect intellectual work
- Respect privacy and honour confidentiality

## ACM — Professional Responsibilities

- Produce quality work
- Maintain professional competence
- Know and respect applicable rules
- Accept and provide professional review
- Conduct comprehensive risk assessments
- Work within areas of competence
- Foster public awareness

## ACM — Leadership Principles

- Leadership carries special responsibility for public good
- Recognise and take special care of systems integrated into societal infrastructure
- Relevant to banking, healthcare, transport, public services and digital identity
- As technological impact increases, professional responsibility also increases

## IEEE Code of Ethics

- Hold the safety, health and welfare of the public paramount
- Disclose factors that might endanger the public
- Avoid conflicts of interest
- Reject bribery
- Maintain professional integrity and respectful conduct

## Professional Codes in the Indian Context

- The lecture notes that software engineering in India is not licensure-backed in the same way as some traditional professions
- Discussion: Would licensing improve accountability?
- Potential benefits: standards, discipline and public confidence
- Potential costs: barriers to entry, bureaucracy and reduced flexibility

## Code Audit — Case Study

- Scenario: a churn model performs 9 percentage points worse for customers in one state
- Launch is in four days
- Manager says the aggregate metric is fine and the state-level gap is “noise”
- Teams identify relevant code clauses, unresolved issues and draft a three-sentence message to the manager

## How to Analyse the Code-Audit Case

- Epistemic humility → investigate before dismissing the difference
- Candour → report the concern honestly
- Courage → raise the issue despite launch pressure
- Justice → examine unequal impact
- ACM/IEEE → consider fairness, harm, competence and public responsibility

## Limitations and Value of Professional Codes

- Codes can lack strong enforcement
- They may be invoked after harm has occurred
- They can become “liability theatre” if used only defensively
- But they provide institutional language for legitimate objection
- They also shape the profession’s understanding of responsible conduct

## 5. The Four-Lens Ethical Framework

- Consequences → Who is affected, how much, and compared with what?
- Duties & Rights → Whose autonomy is bypassed? What is owed regardless of outcome?
- Character & Profession → What does doing this make us? Would we defend it publicly to a peer?
- Justice & Care → Who bears the costs, who receives the gains, and who is vulnerable?

## When the Four Lenses Disagree

- Ethical frameworks may produce different answers
- Disagreement is not a failure—it is part of the ethical analysis
- Explicitly state which consideration is being prioritised
- Explain why that priority is justified

## Integrated Technology Ethics Example

- AI healthcare triage system improves average speed but performs poorly for a minority language group
- Consequences → overall benefit versus unequal harm
- Duties/Rights → privacy, autonomy and explanation
- Character → honesty, humility and courage
- Justice/Care → vulnerable patients and unequal burdens
- Information ethics → data integrity, LoA and distributed responsibility

## Discussion Questions

- Is “I was just following the specification” an adequate defence?
- Is “I was just following the code of ethics” an adequate defence?
- Does Floridi’s ontocentrism offer something the other frameworks do not?
- Should software engineering be a licensed profession with enforceable discipline?

## Key Takeaways

- Virtue ethics → character, flourishing and practical wisdom
- Care ethics → relationships, vulnerability and responsiveness
- Information ethics → the informational environment and its integrity
- Professional codes → institutionalised expectations and professional language
- Ethical technology requires judgement, responsibility and attention to affected people

## Suggested Reading & Assessment

- Floridi, The Ethics of Information — Chapters 1 and 4
- ACM Code of Ethics (2018), full text
- Johnson, Chapter 3
- Assessment note: Quiz 1 in Week 4 covers Lectures 1–6

---

# Lecture 5 — Privacy: Concepts and Contextual Integrity

## Learning Outcomes

- Explain distinct conceptions of privacy and their limitations.
- Explain why “I have nothing to hide” is inadequate.
- Identify privacy harms using Solove’s taxonomy.
- Apply Nissenbaum’s contextual integrity framework.
- Analyze sender, recipient, subject, information type, and transmission principle.

## Privacy Is Not One Thing

- Right to be let alone — freedom from intrusion; Warren & Brandeis.
- Control over information — informational self-determination; Westin.
- Limited access to the self — restricting others’ access; Gavison.
- Contextual integrity — appropriate information flow; Nissenbaum.
- Privacy as a public good — supports democracy and collective life.

## Right to Be Let Alone

- Warren and Brandeis developed an influential privacy account in 1890.
- It responded partly to instantaneous photography and newspaper enterprise.
- Core idea: freedom from unwanted intrusion.
- Examples: unauthorized entry, reading correspondence, intrusive photography.
- Limitation: does not fully explain voluntarily shared information.

## Privacy as Control

- Individuals should have meaningful control over information about themselves.
- Ask: what is collected, why, who receives it, and can it be withdrawn?
- Informational self-determination emphasizes individual control.
- Consent fatigue results from lengthy notices and repeated permissions.
- At large scale, controlling every information flow may be unrealistic.

## Contextual Integrity

- Nissenbaum shifts attention from “public vs private” to appropriate information flows.
- Privacy is preserved when information flows according to context-specific norms.
- A violation occurs when a flow breaches those norms.
- Healthcare, education, employment, banking, and social media have different expectations.

## Why “Nothing to Hide” Fails

- It assumes privacy is mainly about concealing wrongdoing.
- We close bathroom doors and seal envelopes even when nothing illegal is happening.
- Privacy concerns contextual appropriateness, boundaries, autonomy, and protection from intrusion.
- Wanting privacy does not imply wrongdoing.

## Aggregation Creates New Risks

- Individually harmless facts can become sensitive when combined.
- Purchase history + location + search queries can reveal characteristics not present in one fact.
- Possible inferences include health conditions, pregnancy, political interests, and lifestyle.
- Key idea: privacy risk can emerge from relationships among data points.
- Target’s pregnancy-prediction episode illustrates aggregation and inference.

## Power Asymmetry and Persistence

- The “nothing to hide” claim assumes the observer is benign, competent, and permanent.
- Governments and organizations can change; data can persist for years.
- Individuals often have less power than organizations collecting information.
- Information collected today may create risks in a different future context.

## Error and Misidentification

- Privacy matters even when a person has done nothing wrong.
- Data systems can contain errors and make incorrect inferences.
- Facial-recognition false matches can cause wrongful identification.
- Privacy can protect people from inaccurate data and automated decisions.

## Chilling Effects

- Monitoring can change behaviour even without punishment.
- People may avoid controversial, medical, political, or minority-related searches.
- This is a chilling effect.
- Privacy supports freedom of thought, inquiry, dissent, journalism, and minority life.

## Privacy as a Public Good

- Privacy protects more than individual secrets.
- It provides social infrastructure for democracy and independent thought.
- It supports dissent, journalism, legal defence, protected communication, and minority life.
- A society can be worse off when people self-censor because they expect observation.

## Solove’s Taxonomy of Privacy Harms

- Information collection: surveillance and interrogation.
- Information processing: aggregation, identification, insecurity, secondary use, exclusion.
- Information dissemination: confidentiality breach, disclosure, exposure, increased accessibility, blackmail, appropriation, distortion.
- Invasion: intrusion and decisional interference.
- Precise vocabulary helps identify and remedy privacy problems.

## Information Collection

- Surveillance: watching, recording, monitoring, or observing.
- Examples: CCTV, location tracking, browser tracking, workplace monitoring.
- Interrogation: pressuring someone for disclosure.
- Key question: how was information obtained, and was collection appropriate?

## Information Processing

- Aggregation: combining separate pieces of information.
- Identification: linking information to a particular person.
- Insecurity: inadequate protection of information.
- Secondary use: using information for a different purpose.
- Exclusion: inability to know, inspect, or correct information held about oneself.

## Information Dissemination

- Privacy harms can arise when information is shared or made accessible improperly.
- Examples: breach of confidentiality, disclosure, exposure, increased accessibility.
- Other harms include blackmail, appropriation, and distortion.
- The same information may be appropriate for one recipient but inappropriate for another.

## Invasion

- Intrusion involves unwanted interference with private life.
- Decisional interference involves influencing or interfering with personal choices.
- Detailed profiling can be used to manipulate or steer decisions.
- Privacy harms therefore extend beyond exposure of secrets.

## Classroom Drill: Identify the Harm

- Hospital portal reveals whether a phone number is registered → identification + exposure.
- Retailer infers pregnancy from customer behaviour → aggregation + decisional interference.
- Data broker maintains a file the individual cannot inspect or correct → exclusion.
- Ask students to identify the harm and justify the classification.

## BIO BREAK


## Five Parameters of Contextual Integrity

- Sender — who provides or transmits the information?
- Recipient — who receives it?
- Subject — whose information is involved?
- Information type — what kind of information is transmitted?
- Transmission principle — under what condition does it flow: consent, confidentiality, reciprocity, legal compulsion, purchase, etc.?

## Medical Information Example

- Patient → Doctor: medical information under confidentiality is generally appropriate.
- Doctor → Insurer/Employer: recipient and conditions change.
- The information itself has not changed.
- The privacy question is whether the new flow fits the context’s norms.

## Public Space and Facial Recognition

- Your face may be visible when you walk on a public street.
- That does not automatically imply unlimited identification and long-term tracking.
- People may expect practical obscurity rather than a permanent searchable identity record.
- “Public” does not mean “available for every purpose.”

## Court Records and Practical Obscurity

- Court records may be public while being difficult to obtain in practice.
- Bulk digitization, scraping, indexing, and republishing can change accessibility.
- The flow can shift from “obtainable with effort” to “immediately searchable.”
- Question: should practical obscurity receive legal or ethical protection?

## Nine-Step Contextual Integrity Analysis

1. Describe the new practice.
2. Identify the prevailing context.
3. Identify sender, recipient, subject, information type, and transmission principle.
4. Identify pre-existing norms; 5. Flag changes.
6. Evaluate contextual values; 7. Evaluate broader moral/political values.
8. Decide whether integrity is violated; 9. Recommend a remedy.

## Campus Wi-Fi Case Study

- Campus app collects Wi-Fi association logs for network operations.
- Placement cell later requests logs to measure attendance.
- Map the five parameters before and after the new use.
- Identify changed parameters and assess whether the change is defensible.
- What transmission principle could justify the new flow?

## Discussion Questions

- Is privacy an individual right, a collective good, or both?
- If a friend uploads a photograph containing you, whose privacy interests are involved?
- Does contextual integrity have a conservative bias because it relies on existing norms?
- Should practical obscurity be protected?

## Key Takeaways

- Privacy is multidimensional and cannot be reduced to secrecy.
- “Nothing to hide” fails because privacy also concerns aggregation, power, error, chilling effects, and other harms.
- Solove provides precise vocabulary for privacy harms.
- Nissenbaum emphasizes appropriate information flows within contexts.
- Always ask: who sends what to whom, about whom, under what conditions, and for what purpose?

## Exit Question / Assessment

- A university collects students’ location data for campus security but later uses it to evaluate attendance.
- Use Nissenbaum’s five parameters to analyze the flow.
- Use Solove’s taxonomy to identify likely harms.
- Decide whether contextual integrity has been violated.
- Suggest an appropriate transmission principle or remedy.

## Suggested Reading

- Nissenbaum, Privacy in Context, Chapter 7.
- Solove, “I’ve Got Nothing to Hide” and Other Misunderstandings of Privacy.
- Johnson, Chapter 5.

---

# Lecture 6 — Consent, Notice and the Design of Choice

> **Overview:** Focus: Valid consent, notice-and-choice, dark patterns, and ethical choice design

## Learning Outcomes

**By the end of the lecture, students should be able to:**
- State the conditions required for valid consent.
- Explain empirically why traditional notice-and-choice models often fail.
- Classify common dark patterns in consent and privacy interfaces.
- Redesign a consent flow to make choices meaningful and voluntary.

## Why Does Consent Matter?

- Consent is intended to protect individual autonomy in decisions about personal information.
- A meaningful consent process should allow a person to understand what is proposed, decide freely, and authorize a specific action.
- In digital environments, however, consent can become a formal click rather than an informed exercise of choice.
- The central question is therefore not simply: “Did the user click?” but: “Was the choice meaningful?”

## What Is Valid Consent?

**The lecture uses five conditions for valid consent:**
1. Competence — the person has the capacity to decide.
2. Disclosure — material information is made available.
3. Understanding — the person actually comprehends the relevant information.
4. Voluntariness — the decision is free from coercion or undue pressure.
5. Authorisation — there is an affirmative, purpose-specific act of agreement.

## 1. Competence

- Competence concerns whether the person has the capacity to make the decision.
- Examples of challenges include minors, cognitive limitations, and situations involving excessive cognitive load.
- A technically available choice is not enough if the decision-maker cannot reasonably process what the choice means.
- Ethical implication: consent systems should be designed around the capabilities of real users, not idealized users.

## 2. Disclosure

- Disclosure means that material information relevant to the decision is made available.
- Users should be told what data are collected, why they are collected, how they are used, and other material consequences.
- Simply placing information somewhere in a long privacy policy does not automatically make disclosure meaningful.
- Disclosure is necessary, but disclosure alone does not establish understanding.

## 3. Understanding

- Understanding requires actual comprehension of the relevant information.
- A user may technically receive a privacy notice without understanding its consequences.
- The lecture highlights the gap between disclosure and comprehension in consumer technology.
- Key distinction: information being available ≠ information being understood.
- Design implication: use plain language, structure information clearly, and highlight material consequences.

## 4. Voluntariness

- Consent must be freely given rather than produced through coercion or undue inducement.
- Users should have a genuine alternative when refusal is meaningful and feasible.
- A dominant service can create pressure when refusing consent effectively means losing access to an important service.
- Ethical test: would a reasonable person feel that they can say “no” without disproportionate penalty?

## 5. Authorisation

- Valid consent requires an affirmative act that indicates agreement.
- The authorization should be linked to a particular purpose rather than hidden inside a blanket permission.
- Passive silence, ambiguous interface actions, or unrelated bundled permissions weaken the evidentiary value of consent.
- The aim is a clear connection between the user's action and the data practice being authorized.

## Why Consumer-Tech Consent Often Fails

- Understanding: privacy policies can be lengthy and difficult to interpret.
- Voluntariness: dominant platforms or services may make refusal practically costly.
- Specificity: broad or blanket sharing language can obscure the precise purposes involved.
- The result can be a process that looks like consent formally while failing the substantive conditions of meaningful consent.

## Notice-and-Choice: The Traditional Model

**The traditional model assumes:**
1. Provide information through a notice.
2. Give the individual a choice.
3. The individual makes a rational decision.
4. The resulting decision is treated as evidence of preference.
- The lecture argues that this model can fail when information costs, interface design, power asymmetries, and unpredictable future uses overwhelm genuine choice.

## Failure Mode 1 — Transaction Costs

- Reading and comparing every privacy policy is costly in time and attention.
- Users cannot realistically evaluate every data practice before using digital services.
- When the cost of informed decision-making is too high, consent becomes superficial.
- Possible design response: standardized notices, machine-readable information, and concise privacy “nutrition labels.”

## Failure Mode 2 — Bounded Rationality

- People have limited time, attention, memory, and ability to process complex information.
- Even motivated users cannot evaluate every possible consequence of every data decision.
- Privacy-protective defaults can reduce the burden placed on individuals.
- The lecture connects this concern with privacy by design and GDPR Article 25.

## Failure Mode 3 — Aggregation Unpredictability

- Individual data points can acquire new meaning when combined with other information.
- Users may understand an immediate purpose but be unable to predict future inferences from aggregation.
- This makes purely individual, transaction-by-transaction consent insufficient in some contexts.
- Possible responses: purpose limitation and data minimisation.

## Failure Mode 4 — Take-It-or-Leave-It Choice

- A nominal choice is weak when one option is effectively unavailable.
- Bundled consent can make acceptance a condition of receiving an otherwise desired service.
- This raises questions about voluntariness and unfair terms.
- Ethical design should distinguish genuinely necessary processing from additional or optional processing.

## Failure Mode 5 — The Privacy Paradox

- People sometimes express strong privacy concerns while accepting privacy-invasive defaults.
- The lecture cautions against interpreting this automatically as hypocrisy or indifference.
- Choices may instead reflect poor architecture, high transaction costs, or constrained alternatives.
- Important principle: revealed preference can tell us about the choice architecture, not necessarily the user's underlying preference.

## Failure Mode 6 — Third-Party Effects

- One person's consent can affect other people.
- Examples include uploading contact lists, revealing information about genetic relatives, or exposing information about people associated with an account.
- Individual consent therefore cannot always capture every affected interest.
- Possible response: limit derivable information and consider the interests of non-consenting third parties.

## BIO BREAK


## Dark Patterns — What Are They?

- Dark patterns are interface designs that steer, pressure, confuse, or manipulate users toward outcomes they might not otherwise choose.
- They matter for privacy because interface architecture can undermine voluntariness and understanding.
- A useful approach is to identify the design technique first, then ask what effect it has on user autonomy and choice.

## Dark Pattern 1 — Nagging

- The interface repeatedly interrupts or prompts the user until they give in.
- The objective is not necessarily to improve understanding but to increase acceptance through persistence.
- Ethical concern: repeated pressure can turn nominal choice into practical surrender.
- Redesign: allow a meaningful dismissal and avoid repeated prompts without new information.

## Dark Pattern 2 — Obstruction / Roach Motel

- The desired action is easy, while refusal, cancellation, or withdrawal is made difficult.
- Example: subscribing requires a few clicks, but cancellation requires navigating several screens.
- Ethical concern: asymmetry undermines voluntariness and makes withdrawal burdensome.
- Redesign: make acceptance and refusal/withdrawal comparably accessible.

## Dark Pattern 3 — Sneaking

- Relevant costs or consequences are hidden or introduced without clear attention.
- Examples include preselected add-ons, hidden charges, and items being added to a basket.
- In privacy contexts, the analogous problem is introducing permissions or sharing practices that users may not notice.
- Redesign: make every material consequence explicit before the affirmative action.

## Dark Pattern 4 — Interface Interference

- The visual hierarchy is designed to favor one choice over another.
- Examples: prominent “Accept all” versus a subdued rejection option; trick questions; misdirection; confirmshaming.
- The interface may technically offer a choice while making one option psychologically or visually harder.
- Redesign: present material choices with comparable prominence and neutral language.

## Dark Pattern 5 — Forced Action

- Users are required to take an unrelated action before proceeding.
- Examples include forced registration, unnecessary permissions, or privacy-invasive steps that are not required for the requested function.
- Ethical concern: the user is denied a meaningful route to the desired service without the additional data practice.
- Redesign: request only what is necessary and provide alternatives where feasible.

## Dark Pattern 6 — Social Proof and Urgency

- Interfaces may use claims about other users or time pressure to influence decisions.
- Examples include fabricated activity notifications or false scarcity.
- The concern is manipulation through psychological pressure rather than informed evaluation.
- Redesign: use truthful, relevant information and avoid artificial urgency.

## Ethical Principles for Consent Design

- Autonomy — respect the person's ability to decide.
- Informed choice — communicate material information clearly.
- Voluntariness — avoid coercion, pressure, and unfair dependency.
- Specificity — connect permission to a defined purpose.
- Fairness — avoid asymmetrical or manipulative interfaces.
- Reversibility — withdrawal should be practical and accessible.

## GDPR and Consent — Key Ideas

- The source highlights GDPR requirements that consent be freely given, specific, informed, and unambiguous.
- Consent involves a clear affirmative action and should be easy to withdraw.
- Consent should not be improperly bundled with processing that is unnecessary for the service.
- The Planet49 case is highlighted for the principle that pre-ticked boxes do not constitute valid consent.

## Regulatory Responses to Dark Patterns

- The lecture connects dark-pattern concerns with privacy and platform regulation.
- EU Digital Services Act Article 25 explicitly addresses manipulative interface practices on platforms.
- The source also identifies U.S. FTC enforcement and India's 2023 guidelines on prevention and regulation of dark patterns.
- The broader lesson: interface design is increasingly treated as part of substantive consumer and privacy protection.

## How Should We Redesign Consent?

1. Start with the actual purpose of processing.
2. Separate necessary processing from optional processing.
3. Use short, understandable explanations of material consequences.
4. Make accept, reject, and withdrawal actions comparably accessible.
5. Avoid preselection and manipulative visual hierarchy.
6. Minimize the amount of data collected.
7. Revisit permissions when purposes materially change.

## Studio Exercise — Redesign a Consent Flow

- Work in pairs.
- Step 1: Choose a real consent or privacy flow.
- Step 2: Annotate any dark patterns.
- Step 3: Test the flow against competence, disclosure, understanding, voluntariness, and authorization.
- Step 4: Redesign the interface.
- Step 5: Identify what the business may lose from the ethical redesign.
- Discussion: Is ethical design always cost-free?

## Case Study — University Location Data

- A university collects Wi-Fi location logs for network operations.
- Later, another office requests the same data to infer attendance or student movement.
**Questions:**
- Was the original consent specific enough for the new use?
- Does the new purpose fit the original context?
- Is a new choice required?
- Could the same goal be achieved with less data?
- Who else may be affected by the use?

## Pay-or-Consent: Is It Freely Given?

- Suppose a service says: “Accept personalized data processing or pay to use the service.”
- Key question: does the payment alternative make consent genuinely voluntary?
- Analysis should consider power, dependence, reasonable alternatives, proportionality, and whether the processing is necessary for the service.
- The question illustrates why “choice exists” is not identical to “choice is meaningful.”

## If Consent Is Broken, What Replaces It?

**Possible directions for discussion:**
- Stronger fiduciary duties for data handlers.
- Substantive limits on collection and use.
- Purpose limitation and data minimisation.
- Privacy-protective defaults.
- Restrictions on secondary use and manipulation.
- The larger shift is from relying only on individual choice toward combining choice with structural safeguards.

## Connection to Lecture 5 — Contextual Integrity

- Lecture 5 emphasized that privacy depends on appropriate information flows within context.
- Lecture 6 adds that consent itself must be meaningful.
**A useful combined framework is:**
- Context → Appropriate information flow → Meaningful consent → Fair interface → Accountability.
- A click cannot legitimize a flow that users could not reasonably understand or freely choose.

## Key Takeaways

- Consent is more than a click: it requires competence, disclosure, understanding, voluntariness, and authorization.
- Notice-and-choice can fail because users face high costs, limited rationality, unpredictable aggregation, unequal alternatives, and third-party effects.
- Dark patterns can manipulate the very architecture through which consent is expressed.
- Ethical privacy design makes choices understandable, voluntary, specific, balanced, and reversible.
- Effective privacy protection combines individual choice with substantive and structural safeguards.

## 90-Minute Teaching Plan

- 10 min — Introduction and motivation
- 20 min — Conditions for valid consent
- 20 min — Why notice-and-choice fails
- 25 min — Dark patterns taxonomy
- 10 min — Studio redesign exercise
- 5 min — Discussion, assessment, and takeaways

## Assessment / Discussion Questions

1. Explain the five conditions of valid consent with examples.
2. Why does disclosure not necessarily produce understanding?
3. Explain two structural failures of notice-and-choice.
4. What is a dark pattern? Classify three examples.
5. Is a privacy-protective default manipulative? Defend your answer.
6. Analyze whether pay-or-consent provides freely given consent.
7. Redesign a consent interface using ethical design principles.

## Suggested Readings

- Nissenbaum & Barocas — “Big Data’s End Run Around Anonymity and Consent.”
- GDPR — Articles 4(11), 7, and 25.
- India — Guidelines for Prevention and Regulation of Dark Patterns, 2023.
- Use the assigned lecture source for the course-specific framing and discussion.

---

# Lecture 7 — Privacy and Data Ethics: The Regulatory Landscape (GDPR, CCPA/CPRA, India DPDP Act 2023)

> **Overview:** GDPR • CCPA/CPRA • India’s DPDP Act, 2023

## Learning Outcomes

- Explain the architecture, principles and scope of GDPR.
- Identify lawful bases and major data-subject rights under GDPR.
- Explain the consumer-protection and opt-out model of CCPA/CPRA.
- Describe key concepts under India’s DPDP Act, 2023.
- Compare the three regulatory models.
- Translate privacy obligations into system-design and engineering decisions.
- Apply the frameworks to a fintech lending application.

## Session Roadmap

- Part I — GDPR architecture and engineering obligations
- Part II — CCPA/CPRA: the Californian consumer model
- Part III — DPDP Act, 2023: the Indian framework
- Part IV — Comparative analysis
- Part V — Fintech case study and discussion

## GDPR — Scope and Architecture

- Regulates processing of personal data relating to an identified or identifiable natural person.
- “Processing” is broad: collection, recording, storage, retrieval, analysis, sharing, transmission, modification and deletion.
- Extraterritorial reach: may apply to organisations outside the EU that offer goods/services to people in the EU or monitor their behaviour.
- Global influence is often described through the “Brussels effect”.

## GDPR — Key Roles

- Data Subject — the individual to whom personal data relates.
- Controller — determines the purposes and means of processing.
- Processor — processes personal data on behalf of the controller.
- Data Protection Officer (DPO) — required in specified circumstances; supports privacy governance.
- Supervisory Authority — regulator responsible for oversight and enforcement.

## GDPR — Seven Principles

1. Lawfulness, fairness and transparency
2. Purpose limitation
3. Data minimisation
4. Accuracy
5. Storage limitation
6. Integrity and confidentiality
7. Accountability — the organisation must be able to demonstrate compliance

## GDPR Principles — Engineering Perspective

- Purpose limitation → associate datasets with defined purposes.
- Data minimisation → ask “Do we need this field?” rather than “Can we collect it?”
- Accuracy → provide validation and correction mechanisms.
- Storage limitation → define retention, archival and deletion rules.
- Integrity/confidentiality → use appropriate security controls.
- Accountability → maintain evidence, records, audits and governance.

## GDPR — Six Lawful Bases

- Consent — the individual gives permission for specified processing.
- Contract — processing is necessary to perform a contract.
- Legal obligation — processing is required by law.
- Vital interests — necessary to protect vital interests.
- Public task — necessary for a public-interest task or official authority.
- Legitimate interests — organisation’s interest balanced against the individual’s rights and interests.

## GDPR — Special-Category Data

- Certain categories receive additional protection.
- Examples: health, biometric information, religion, sexual orientation, political opinions and trade-union membership.
- Processing generally requires an additional Article 9 condition beyond the ordinary Article 6 lawful basis.
- Engineering implication: higher-risk data may require stronger access control, encryption, auditing, retention limits and impact assessment.

## GDPR — Rights of Data Subjects

- Information and transparency
- Access
- Rectification
- Erasure (“right to be forgotten”)
- Restriction of processing
- Data portability
- Objection
- Protection concerning certain solely automated decisions producing legal or similarly significant effects

## GDPR — Obligations That Shape Engineering

- Article 25 — data protection by design and by default.
- Article 30 — records of processing activities.
- Article 32 — security appropriate to risk.
- Articles 33–34 — breach notification and communication where applicable.
- Article 35 — Data Protection Impact Assessments for high-risk processing.
- Chapter V — controls for international transfers, including adequacy mechanisms and SCCs.

## GDPR — Enforcement

- Maximum administrative fine identified in the source: €20 million or 4% of global annual turnover, whichever is higher.
- Privacy compliance therefore has financial, operational and reputational consequences.
- Key message: privacy governance must be built into organisational processes and technical architecture.

## CCPA / CPRA — The Californian Model

- Consumer-protection and opt-out model rather than the GDPR-style fundamental-rights model.
- Rights include: know, delete, correct, opt out of sale/sharing, limit certain uses of sensitive personal information, and non-discrimination.
- Famous control: “Do Not Sell or Share My Personal Information”.
- No general GDPR-style lawful-basis requirement; the framework emphasises consumer control and opt-out mechanisms.
- Applicability depends on specified criteria such as revenue or data-volume thresholds.

## CPRA — Important Developments

- Established the California Privacy Protection Agency.
- Strengthened treatment of sensitive personal information.
- Added data-minimisation and retention-related duties.
- Introduced risk-assessment and cybersecurity-audit requirements for specified high-risk processing.
- Demonstrates how privacy law can evolve from transparency toward active risk governance.

## India — Digital Personal Data Protection Act, 2023

- Indian privacy regulation must be understood in the constitutional context of K.S. Puttaswamy (2017).
- Privacy was recognised as a fundamental right under Article 21.
- The source highlights legality, legitimate aim, proportionality and procedural safeguards for State intrusion.
- The DPDP Act establishes a distinct statutory framework for digital personal data.

## DPDP Act — Key Terminology

- Data Principal — the individual to whom personal data relates.
- Data Fiduciary — determines the purpose and means of processing.
- Data Processor — processes data on behalf of the fiduciary.
- Consent Manager — registered intermediary facilitating consent management.
- Significant Data Fiduciary — subject to enhanced obligations, including DPO, DPIA and independent audit requirements identified in the source.

## DPDP Act — Grounds for Processing

- Consent
- Certain “legitimate uses” specified by the framework.
- Examples highlighted in the source: State provision of benefits/services, medical emergencies, employment purposes and disaster response.
- Key contrast with GDPR: India’s legitimate uses are more specifically enumerated than GDPR’s balancing-based legitimate-interests ground.

## DPDP Act — Notice and Rights

- Notice should be clear, plain and itemised.
- Notice should be available in English or an Eighth Schedule language.
- Rights: information, correction and erasure, grievance redressal, and nomination.
- Nomination allows a person to nominate another individual to exercise applicable rights in the event of death or incapacity.

## DPDP Act — Duties and Children’s Data

- Data Principals have specified duties, including not furnishing false particulars.
- Children: verifiable parental consent for under-18s.
- The source highlights prohibitions on tracking, behavioural monitoring and targeted advertising directed at children.
- Critical question: how should privacy rights be balanced with responsibilities placed on individuals?

## DPDP Act — Cross-Border Transfers and Enforcement

- Transfers are permitted by default except to countries restricted by the Central Government.
- The source describes this as a blacklist model.
- Enforcement body: Data Protection Board of India.
- Maximum penalty identified in the source: ₹250 crore for failure to take reasonable security safeguards.

## DPDP Act — Issues for Critical Discussion

- Broad exemptions for State instrumentalities may raise accountability concerns.
- Changes affecting disclosure of personal information under the RTI framework raise privacy–transparency questions.
- The source notes absence of a general right to data portability and a general right to be forgotten.
- Executive appointment of Board members raises questions about regulatory independence.

## Three Regulatory Models — At a Glance

| Dimension | GDPR (EU) | CCPA/CPRA (California) | DPDP Act (India) |
| --- | --- | --- | --- |
| Model | Fundamental-rights-oriented | Consumer protection / opt-out | Statutory rights + consent / legitimate uses |
| Lawful basis | One of six bases | No general equivalent requirement | Consent or listed legitimate uses |
| Automated decisions | Article 22 protection | ADMT-related regulation | No equivalent express general provision in source |
| Portability | Yes | Limited | Not provided as a general right in source |
| Transfers | Adequacy / SCCs | Limited restrictions | Blacklist by notification |
| Max penalty in source | €20m / 4% turnover | $7,500 intentional violation | ₹250 crore |
| Regulator independence | Strong supervisory structure | Dedicated agency | Executive-appointed Board |

## Privacy Is an Engineering Requirement

- Engineers decide what data is collected.
- Architects decide where it is stored and how it moves between systems.
- Developers implement access control, deletion, retention and audit mechanisms.
- Data scientists determine what information enters models and profiling systems.
- Security teams protect confidentiality, integrity and availability.
- Therefore: privacy is an architectural property, not merely a legal document.

## Application Exercise — Fintech Lending App

- The app collects contacts, SMS, location and device data.
- It scores creditworthiness.
- It shares information with two recovery agencies.
- Task: identify personal/sensitive data, roles, lawful basis under each regime, three potential compliance problems, and the highest-priority remediation.
- For India, also consider the RBI Digital Lending Guidelines overlay.

## Case Study — Suggested Analysis Workflow

- Step 1 — Map the data: What is collected? Whose data is it?
- Step 2 — Map the actors: Controller/Fiduciary, Processor, third parties and data subjects.
- Step 3 — Identify the purpose of each processing activity.
- Step 4 — Determine the applicable legal ground or consumer right under each regime.
- Step 5 — Identify security, minimisation, transparency, retention and sharing risks.
- Step 6 — Prioritise remediation according to severity and likelihood of harm.

## Compliance ≠ Ethics

- A practice can be legally permitted and still be ethically questionable.
**Examples for discussion:**
- Collecting information simply because it is technically available.
- Using manipulative interfaces to encourage excessive data sharing.
- Retaining data far longer than operationally necessary.
- Creating intrusive profiles despite meeting minimum disclosure requirements.
- Core principle: regulatory compliance is a floor, not necessarily an ethical ceiling.

## Discussion Questions

- Does GDPR’s extraterritoriality amount to regulatory imperialism, or necessary protection?
- India’s DPDP Act imposes duties on Data Principals. Is that appropriate in a rights statute?
- Name a practice that is lawful under all three regimes but still, in your view, wrong.
- Which regulatory model gives engineers the clearest design obligations — and why?

## Key Takeaways

- GDPR: principles + lawful bases + strong individual rights + accountability.
- CCPA/CPRA: consumer control, transparency and opt-out mechanisms.
- DPDP: Data Principal/Fiduciary framework, consent + specified legitimate uses, children’s protections and distinctive governance.
- International data transfers differ significantly across regimes.
- Privacy must be addressed during system design, not added after deployment.
- Legal compliance is necessary—but ethical data practice demands more.

## Suggested Reading

- GDPR — Articles 5, 6, 12–22, 25 and 32–35.
- DPDP Act, 2023 — Sections 4–11 and 16.
- K.S. Puttaswamy (2017) — privacy as a fundamental right.
- Schrems II (2020) — international data transfers.
- Use the statutory text to understand the concepts; do not rely only on memorised terminology.

---

# Lecture 8 — Ownership, Anonymisation and Surveillance Capitalism

> **Overview:** Focus: Data ownership • Re-identification • Privacy-preserving technologies • Surveillance capitalism

## Learning Outcomes

- Evaluate competing claims about “data ownership”
- Explain why anonymisation is fragile
- Describe k-anonymity and differential privacy conceptually
- Understand the privacy–accuracy–equity trade-off
- Critically evaluate Zuboff’s surveillance-capitalism thesis
- Distinguish technical privacy questions from normative privacy questions

## Lecture Roadmap

1. Can data be owned?
2. Why anonymisation fails
3. k-anonymity and related techniques
4. Differential privacy
5. Adjacent privacy-preserving technologies
6. Surveillance capitalism
7. Critiques and ethical discussion

## 1. Can Data Be Owned?

- Central question: Is personal data property in the same sense as physical property?
- Data is replicable, non-rivalrous and often relational.
- A person’s data can reveal information about relatives, contacts or groups.
- Four positions: Propertarian • Dignitarian • Contractual • Fiduciary/Trust

## Propertarian Model

- Personal data is treated as property.
- Individuals could control, license or potentially sell access to their data.
- Attractive because it promises compensation and market-based control.
- Major concern: privacy interests may be inalienable in ways ordinary property is not.
- A pay-for-privacy market may place poorer users under greater pressure.
- Data is relational: one person’s disclosure may expose others.

## Dignitarian / Fundamental-Rights Model

- Personal data is viewed as an extension of the person.
- Privacy is linked to dignity and fundamental rights.
- Some data transactions may be unacceptable even when consent is given.
- The approach places limits on treating personal information purely as a commodity.
- Key question: Are all privacy interests legitimately tradable?

## Contractual Model

- Data practices are governed primarily by terms of service and agreements.
- This describes much of the practical status quo.
- Users formally agree to collection and processing conditions.
- Weakness: formal consent may not be meaningful consent.
- Users may not read, understand or realistically negotiate complex privacy policies.

## Fiduciary / Trust Model

- Data holders owe duties to people whose information they hold.
- Comparable relationships: doctors–patients and lawyers–clients.
- Core duties: care • confidentiality • loyalty.
- Addresses information asymmetry and dependence.
- Related ideas: information fiduciaries and data trusts.
- The lecture notes that “Data Fiduciary” is the terminology used in India’s DPDP Act.

## Raw Data vs Derived Inferences

- Raw data: information directly supplied or generated by an individual.
- Derived inference: information produced by analysing data.
- Example: searches + health behaviour → inference that a person may have diabetes.
- The inference may not have been explicitly provided by the person.
- Important question: Who controls or is responsible for consequential inferences?
- Much potential harm can occur at the inference stage.

## 2. The Failure of Anonymisation

- Key technical lesson: removing names does NOT necessarily make data anonymous.
- Direct identifiers: name, phone number, email, ID number.
- Quasi-identifiers: age, gender, PIN, date of birth, location, timestamps.
- Sensitive attributes: health, income, political preferences and similar information.
- Linking quasi-identifiers with external information can enable re-identification.

## Re-identification: Sweeney (2000)

- Landmark result: ZIP code + gender + date of birth can be highly identifying.
- The lecture notes the widely cited 87% figure for the US population.
- A de-identified health-record release was linked to public information.
- Lesson: anonymity depends on the broader information environment.
- Removing direct identifiers is therefore insufficient.

## Re-identification: AOL (2006)

- AOL released millions of search queries with numerical user IDs.
- The numerical identifiers did not provide meaningful anonymity.
- Journalists identified a particular user from her search behaviour.
- Search histories can reveal health concerns, interests, relationships and locations.
- Lesson: behaviour itself can function as an identifying fingerprint.

## Re-identification: Netflix (2008)

- Netflix released an anonymised movie-rating dataset.
- Researchers matched ratings against publicly available IMDb information.
- A small number of ratings and approximate dates could help identify individuals.
- Behavioural preferences can expose sensitive characteristics.
- Lesson: sparse behavioural data can become identifying when datasets are combined.

## Re-identification: Mobility Data (2013)

- Human mobility patterns are highly distinctive.
- The lecture cites four spatio-temporal points identifying 95% of individuals in a large dataset.
- Examples: home location, workplace, routine travel and regular destinations.
- Mobility traces can therefore behave like fingerprints.
- Aggregation does not automatically remove uniqueness.

## Strava Heatmap (2018)

- Aggregated fitness activity data can reveal sensitive patterns.
- The lecture notes that Strava’s heatmap exposed layouts and patrol routes of military bases.
- No individual name is required for a pattern to create risk.
- Lesson: aggregate or “anonymous” data can still have security and privacy consequences.

## k-Anonymity

- Goal: each record should be indistinguishable from at least k−1 others on selected quasi-identifiers.
- For k = 5, each equivalence class contains at least five similar records.
- Generalisation: replace precise values with ranges or broader categories.
- Suppression: remove selected values.
- Benefit: reduces direct uniqueness.
- Limitation: it does not automatically protect sensitive attributes.

## k-Anonymity: Attacks

- Homogeneity attack: all records in a group share the same sensitive value.
- Example: five people satisfy k=5, but all five have the same diagnosis.
- Background-knowledge attack: external information helps infer the sensitive value.
- l-diversity adds diversity among sensitive attributes.
- t-closeness controls how different sensitive-value distributions can be.
- These approaches can still face composition attacks across multiple releases.

## 3. Differential Privacy

- Differential privacy is a formal guarantee about a data-analysis mechanism.
- Core intuition: outputs should be nearly the same whether or not one person’s record is included.
- Noise is introduced so that an individual’s contribution is difficult to infer.
- It protects against attackers who may possess auxiliary information.
- Key properties: composition • immunity to post-processing • robustness to auxiliary information.

## Differential Privacy: ε and Privacy Budget

- ε (epsilon) controls the privacy–utility trade-off.
- Smaller ε generally means stronger privacy.
- Stronger privacy generally requires more noise.
- Repeated queries consume privacy budget through composition.
- Therefore, privacy protection must account for the complete sequence of analyses—not just one query.

## Differential Privacy: The Trade-off

- Privacy protection can reduce statistical precision.
- Noise can have a larger effect on small or rare subgroups.
- The 2020 US Census provides a classroom example of the tension.
- Ethical trilemma: Privacy ↔ Accuracy ↔ Equity.
- There may be no solution that maximises all three simultaneously.

## Real-World Differential Privacy

**The lecture identifies deployments/examples including:**
- US Census 2020
- Apple
- Google RAPPOR
- Important lesson: differential privacy is a practical privacy technology, not only a theoretical concept.

## Adjacent Privacy-Preserving Technologies

- Federated learning: data stays local; model updates are shared.
- Risk: gradients can leak information through model-inversion or membership-inference attacks.
- Secure multiparty computation: parties compute jointly without exposing private inputs.
- Homomorphic encryption: computation can be performed on encrypted information.
- Synthetic data: artificial data designed to resemble source data, but utility and disclosure risks remain.

## Classroom Demonstration: Re-identification

- Create a small “anonymous” dataset: age band + PIN + gender + diagnosis.
- Provide a public voter-list-style dataset containing overlapping attributes.
- Students link the datasets and count uniquely re-identified records.
- Generalise values until k = 5.
- Measure the information lost after generalisation.
- Key lesson: privacy protection often has an information-utility cost.

## 4. Surveillance Capitalism

- Zuboff’s thesis focuses on the economic extraction of behavioural data.
- Raw material: behavioural surplus beyond what is necessary for service improvement.
- Data is processed by prediction systems.
- Predictions can be monetised in behavioural futures markets.
- The thesis argues that the logic can escalate from predicting behaviour to modifying it.

## Behavioural Data → Prediction → Modification

- Observation: collect behavioural traces.
- Prediction: estimate what a person is likely to do.
- Targeting: select content, advertisements or interventions.
- Modification: tune timing, recommendations or interfaces to influence behaviour.
- Central concern: moving from knowing behaviour to shaping behaviour.

## Dispossession and Asymmetry

- The lecture describes a process involving incursion, habituation, adaptation and redirection.
- People may become accustomed to extensive data collection.
- There can be no meaningful “exit” when participation is required to access services.
- Organisations may know much more about individuals than individuals know about organisations.
- Zuboff connects this asymmetry to autonomy, sanctuary and the “right to the future tense.”

## Digital Advertising Ecosystem

- Publisher → SSP → Ad Exchange → DSP → Advertiser
- Real-time bidding can broadcast user attributes to many potential bidders in milliseconds.
- Data brokers may combine thousands of attributes.
- SDKs embedded in applications extend the data-collection ecosystem.
- Commercially available location data can also raise concerns about government surveillance.

## Data Brokers and Profiling

- Data brokers aggregate information from multiple sources.
- Potential inputs: demographic information, purchases, browsing, location and public records.
- Combining datasets can create profiles far richer than any single source.
- Ethical question: does aggregation create knowledge that the individual never knowingly provided?
- The more datasets are combined, the harder contextual boundaries can become.

## Critiques of Zuboff

- Behavioural prediction may be less effective than the strongest version of the thesis suggests.
- Targeted advertising can be inaccurate or mediocre.
- Surveillance is not historically new: colonialism, policing and labour discipline provide earlier examples.
- Calling the phenomenon “unprecedented” can therefore be contested.
- Framing surveillance as a corruption of capitalism may understate structural incentives.
- Balanced conclusion: the mechanism is real, but its omnipotence may be oversold.

## Technical vs Normative Privacy

- Technical question: Can the data be re-identified?
- Normative question: Should the data flow at all?
- A dataset can be difficult to re-identify and still have been collected unfairly.
- Conversely, a technically useful dataset may be ethically justified only under appropriate safeguards.
- Good data professionals ask BOTH questions.

## Key Takeaways

- Data is not simply ordinary property.
- Privacy is relational and can involve people beyond the data subject.
- Anonymisation is fragile because datasets can be linked.
- k-anonymity reduces uniqueness but has important weaknesses.
- Differential privacy provides a formal mechanism-level guarantee with utility costs.
- Surveillance capitalism connects behavioural extraction with prediction and influence.
- Privacy requires both technical analysis and ethical judgment.

## Discussion Questions

1. If differential privacy makes rare subgroups less visible in official statistics, can DP be unjust to minorities?
2. Should individuals be paid for their data? Argue both sides, then consider implications for the poorest user.
3. Is targeted political advertising different in kind from targeted commercial advertising?
4. Who should be accountable for harmful inferences generated from personal data?

## Suggested Readings & Assessment

- Narayanan & Shmatikov — “Robust De-anonymization of Large Sparse Datasets”
- Dwork & Roth — The Algorithmic Foundations of Differential Privacy, Ch. 1
- Zuboff — The Age of Surveillance Capitalism, Ch. 1–2 (extracts)
- Floridi — Ch. 11 on informational privacy
- Assessment: Assignment 1 — Privacy Impact Assessment; issued at the end of this session and due in Week 5

---

# Lecture 9 — Algorithmic Bias and Fairness: Where Bias Comes From

## Learning Objectives

- Locate bias at each stage of the ML lifecycle.
- Distinguish statistical, cognitive, and societal/normative bias.
- Explain why removing protected attributes does not necessarily remove discrimination.
- Understand the COMPAS controversy and conflicting fairness criteria.

## Three Meanings of “Bias”

- Statistical bias: an estimator’s expected value differs from the true parameter.
- Cognitive bias: systematic deviation in human judgement from a rational norm.
- Societal / normative bias: systematically differential and unfair treatment or outcomes.
- Important: statistical bias ≠ social unfairness.

## Statistical Bias

- Bias(θ̂) = E[θ̂] − θ
- Bias is a property of an estimator.
- It is value-neutral: a biased estimator is not automatically unfair.
- Bias can sometimes be deliberately introduced as part of the bias–variance trade-off.

## Bias Across the ML Lifecycle

- Problem formulation
- Data collection and sampling
- Feature engineering
- Model training
- Evaluation
- Deployment and interaction
- Key question at every stage: Who benefits, who may be harmed, and what assumptions are being made?

## 1. Problem Formulation Bias

- Many concepts cannot be measured directly: health need, creditworthiness, job performance, risk.
- A measurable proxy must be selected.
- Choosing the target is therefore a value-laden decision.
- A poor proxy can create bias even when the model is technically accurate.

## Obermeyer Healthcare Example

- Predicted healthcare cost was used as a proxy for health need.
- Historically, less money was spent on Black patients at comparable levels of illness.
- Black patients therefore had to be considerably sicker to receive the same score.
- Correcting the target approximately doubled the fraction of Black patients referred.
- Race was not required as an explicit model feature.

## 2. Data Collection & Sampling Bias

- Representation bias: some groups are inadequately represented.
- Historical bias: data may faithfully record an unjust past.
- Measurement bias: a variable may measure different things across groups.
- Aggregation bias: one model may be inappropriate for populations with different relationships.
- Deployment/feedback bias: the system can change the data it later receives.

## Representation Bias — Gender Shades

- Facial-analysis systems showed substantially different error rates across demographic groups.
- The lecture notes errors below ~1% for lighter-skinned men and up to ~35% for darker-skinned women.
- Benchmark datasets were overwhelmingly lighter-skinned and male.
- Lesson: large datasets are not necessarily representative datasets.

## Historical Bias — Amazon

- An experimental résumé-screening system learned from historical hiring data.
- It penalized the word “women’s.”
- The system was learning patterns from historical decisions.
- Lesson: historical data can reproduce historical discrimination.

## Measurement Bias

- A measurement may reflect more than the concept we intend to measure.
- Example: arrests reflect both crime and policing intensity.
- Therefore, observed arrests cannot automatically be treated as a pure measure of crime.
- Key question: What process generated the measurement?

## Aggregation Bias

- Different populations may have different underlying relationships between inputs and outcomes.
- One common model may perform poorly for one or more groups.
- Conceptually: f_A(X) ≠ f_B(X).
- Lecture example: differing HbA1c thresholds across ethnicities.

## Feedback Bias & Performativity

- A deployed model can influence future observations.
- Predictive policing example: prediction → more patrols → more recorded arrests → higher predicted risk.
- This creates a self-reinforcing feedback loop.
- Performativity: the prediction helps cause the outcome it predicts.

## 3. Feature Engineering Bias

- Proxy variables can indirectly encode protected attributes.
- PIN code can encode geography and correlated caste, religion, class, or race information.
- Name can encode gender or community.
- Other apparently neutral features can carry socioeconomic information.

## Fairness Through Unawareness

- Idea: remove protected attributes such as race or gender.
- Problem: correlated features can reconstruct the protected attribute.
- Removing protected attributes can also make disparity measurement harder.
- Key result: removing race ≠ removing racial information.

## 4. Model Training Bias

- L(θ) = (1/N) Σᵢ L(yᵢ, ŷᵢ)
- Most ML systems optimize an average loss.
- If one group dominates the data, it has greater influence on the objective.
- Small-group errors may become statistically cheap to sacrifice.
- Regularization and optimization choices can also affect subgroup performance.

## 5. Evaluation Bias

- Overall metrics can hide subgroup failures.
- Report subgroup-specific accuracy and error rates.
- Useful measures include FPR and FNR by group.
- Benchmarks also encode assumptions made by their creators.

## 6. Deployment Bias

- Automation bias: humans may over-trust algorithmic recommendations.
- Threshold placement changes false-positive and false-negative rates.
- People may have unequal access to appeals.
- The deployment population may differ from the training population.

## COMPAS — The Central Case

- COMPAS is a recidivism risk-scoring system used in U.S. criminal-justice contexts.
- ProPublica analyzed approximately 7,000 Broward County defendants.
- The controversy is instructive because both sides computed technically valid quantities.
- The disagreement was partly about which quantity should define fairness.

## COMPAS — ProPublica Finding

- Among defendants who did not reoffend, Black defendants were roughly twice as likely as white defendants to be labelled high risk.
- Approximate false-positive rates in the lecture: Black ≈ 45%; White ≈ 23%.
- Among those who reoffended, white defendants were more likely to have been labelled low risk.
- This raised a major concern about unequal error rates.

## COMPAS — Northpointe Response

- P(Y=1 | Score=s, A) ≈ P(Y=1 | Score=s, B)
- Northpointe emphasized calibration.
- A given score should have approximately the same observed meaning across groups.
- Example: a score of 7 should indicate approximately the same observed reoffending probability for different groups.

## Why Fairness Criteria Can Conflict

- Fairness can be defined in multiple ways.
- Equal false-positive rates: FPR_A = FPR_B.
- Equal false-negative rates: FNR_A = FNR_B.
- Calibration: the same score has the same predictive meaning.
- With different base rates and imperfect prediction, these conditions generally cannot all hold simultaneously.

## Base Rates

- Base rate = prevalence of the outcome within a group.
- For group A: P(Y=1 | A).
- For group B: P(Y=1 | B).
- If base rates differ and prediction is imperfect, fairness criteria can conflict.
- This is a mathematical impossibility result, not simply a programming failure.

## Deeper COMPAS Questions

- Are differing base rates themselves influenced by differential policing or prosecution?
- Should neighborhood, education, employment, and family criminal history affect a risk score?
- Should a risk tool be used to restrict liberty at all?
- One proposed alternative: use prediction to expand release rather than restrict it.

## COMPAS — Does It Work Well Enough?

- The lecture notes an accuracy of approximately 65%.
- Performance was comparable to untrained humans given a small number of features.
- It was also comparable to simple two-feature logistic regression.
- Important question: Does the predictive benefit justify the complexity and social consequences?

## Formula Sheet

- Statistical bias: Bias(θ̂) = E[θ̂] − θ
- Average loss: L(θ) = (1/N) Σᵢ L(yᵢ, ŷᵢ)
- False positive rate: FPR = FP / (FP + TN)
- False negative rate: FNR = FN / (FN + TP)
- Base rate: P(Y=1 | Group)
- Calibration: P(Y=1 | S=s,A) ≈ P(Y=1 | S=s,B)

## Bias: Quick Revision Table

- Representation → underrepresented groups → Gender Shades
- Historical → unjust history reproduced → Amazon hiring
- Measurement → variable captures more than intended → arrests vs crime
- Aggregation → different population relationships → HbA1c
- Proxy → correlated feature encodes protected information → PIN code
- Training → majority dominates optimization → average loss
- Evaluation → aggregate metric hides subgroup failure
- Feedback → prediction changes future data → predictive policing

## Exam-Style Long Questions

1. Explain the sources of algorithmic bias across the ML lifecycle.
2. Explain the Obermeyer healthcare example and target/label bias.
3. Explain why fairness through unawareness fails.
4. Explain predictive-policing feedback loops.
5. Explain the COMPAS controversy and the conflict between calibration and equal error rates.
6. “Algorithmic fairness is not merely a programming problem.” Discuss.

## High-Probability Exam Questions

- Explain the three meanings of algorithmic bias with examples.
- Explain how bias can arise at different stages of the ML lifecycle.
- Why can an algorithm be racially biased even when race is not an input?
- Why can calibration and equal error rates conflict?
- Should an algorithm be used simply because it is predictive? Discuss.

## Final Takeaways

- Bias can enter before, during, and after model training.
- The target variable can itself be biased.
- Removing protected attributes does not remove all sensitive information.
- Average accuracy can conceal subgroup failures.
- Different mathematical fairness criteria can conflict.
- Fairness is also about how predictions are used.
- The key question may be: Should the system be used at all?

## Revision Mnemonic — P-D-F-T-E-D

- P — Problem formulation
- D — Data
- F — Features
- T — Training
- E — Evaluation
- D — Deployment
- At every stage ask: What is measured? Who is represented? Who may be harmed? What definition of fairness is being used?

---

# Lecture 10 — Formalising Fairness: Metrics and Impossibility

> **Overview:** Group, individual, counterfactual, and temporal fairness

## Learning Objectives

- Define major group fairness criteria.
- Calculate TPR, FPR, PPV, NPV, selection rate, and base rate.
- Distinguish independence, separation, and sufficiency.
- Explain the fairness impossibility result.
- Understand trade-offs among fairness properties.
- Select criteria according to context and harm.

## Basic Setup & Notation

- A — protected/sensitive attribute (e.g., gender, caste, race, age group)
- X — other features used by the algorithm
- Y ∈ {0,1} — true outcome
- R — model score; Ŷ — predicted binary outcome
- Threshold rule: Ŷ = 1 if R ≥ t; otherwise Ŷ = 0

## Confusion Matrix

- Actual positive + Predicted positive → True Positive (TP)
- Actual negative + Predicted positive → False Positive (FP)
- Actual positive + Predicted negative → False Negative (FN)
- Actual negative + Predicted negative → True Negative (TN)

## True Positive Rate (TPR)

- TPR = TP / (TP + FN)
- Also called sensitivity or recall.
- Measures how many genuinely positive cases are correctly identified.
- Example: TP = 80, FN = 20 → TPR = 0.80 = 80%.

## False Positive Rate (FPR)

- FPR = FP / (FP + TN)
- Measures how many genuinely negative cases are incorrectly classified as positive.
- Example: FP = 10, TN = 90 → FPR = 0.10 = 10%.
- Especially important when false accusations or unnecessary interventions are harmful.

## Positive Predictive Value (PPV)

- PPV = TP / (TP + FP)
- Also called precision.
- Among people predicted positive, PPV is the proportion actually positive.
- Example: TP = 80, FP = 20 → PPV = 0.80 = 80%.

## Negative Predictive Value (NPV)

- NPV = TN / (TN + FN)
- Among people predicted negative, NPV is the proportion actually negative.
- Example: TN = 90, FN = 10 → NPV = 0.90 = 90%.

## Base Rate & Selection Rate

- Base rate = P(Y = 1 | A = a)
- Selection rate = P(Ŷ = 1 | A = a)
- Base-rate differences between groups are central to fairness conflicts.
- Example base rate: 30 positive / 100 total = 30%.

## Three Families of Group Fairness

- 1. Independence — prediction independent of group membership
- 2. Separation — errors independent of group, conditional on truth
- 3. Sufficiency — outcome independent of group, conditional on score
- These encode fundamentally different ideas of fairness.

## Independence: Demographic Parity

- Independence: Ŷ ⟂ A
- Demographic/statistical parity: P(Ŷ=1 | A=0) = P(Ŷ=1 | A=1)
- Question: Are selection outcomes equal across groups?
- Example: 40% admitted from Group A and 40% from Group B → parity.

## Disparate Impact & the 80% Rule

- DIR = min(selection rates) / max(selection rates)
- Common convention: DIR ≥ 0.8
- Example: 50% vs 40% selection → DIR = 40/50 = 0.80.
- The 80% rule is a US employment-law convention, not a mathematical truth.

## Independence — Strengths & Limitations

- Strength: directly addresses distributional differences in outcomes.
- Useful when concern is systematic disparity in opportunities or when redistribution is an explicit objective.
- Limitation: ignores true outcome Y.
- Equal selection rates do not necessarily mean equal accuracy.
- Can conflict with accuracy when genuine base rates differ.

## Separation

- Separation: Ŷ ⟂ A | Y
- Focus: errors conditional on the true outcome.
- Equalised odds is the key criterion.
- Question: Are people who are actually positive/negative treated similarly?

## Equalised Odds

- Requires equal TPR across groups: TPR_A = TPR_B
- AND equal FPR across groups: FPR_A = FPR_B
- Example satisfying: A = (TPR 80%, FPR 10%); B = (80%, 10%).
- If A = (80%, 10%) and B = (70%, 20%), equalised odds is violated.

## Equal Opportunity

- Weaker form of equalised odds.
- Requires only equal TPR: TPR_A = TPR_B.
- FPR need not be equal.
- Particularly relevant when false negatives are the important harm.
- Examples: missed disease detection; denying a loan to someone who would repay.

## Separation — Strength & Weakness

- Strength: meaningful when classification errors themselves are the harm.
- Examines both missed positives and wrongly flagged negatives.
- Weakness: treats Y as ground truth.
- Ground truth may itself be biased, incomplete, or socially constructed.

## Sufficiency & Calibration

- Sufficiency: Y ⟂ A | R
- A score should mean the same thing regardless of group.
- Calibration: among people with score ≈ 0.7, about 70% should have the positive outcome.
- Same-group calibration relation: P(Y=1 | R=r, A=a) ≈ r.
- Closely related to predictive parity / equal PPV.

## Calibration Example

- Credit-risk model assigns R = 0.8.
- For both groups, approximately 80% of people with that score actually repay.
- Then the score has the same interpretation across groups.
- Calibration is useful to a decision-maker because the score retains a consistent meaning.

## Sufficiency — Strength & Weakness

- Strength: gives scores a consistent interpretation across groups.
- Decision-makers need not interpret the same score differently by group.
- Weakness: calibration can coexist with different error burdens.
- The lecture uses COMPAS as an example illustrating this concern.

## Individual Fairness

- Group fairness: are groups treated similarly?
- Individual fairness: are similar individuals treated similarly?
- Simplified idea: if d(xᵢ,xⱼ) is small, d(f(xᵢ),f(xⱼ)) should be small.
- Central problem: how should “similar” be defined?
- The ethical question may be shifted into the similarity metric.

## Counterfactual Fairness

- Causal approach: would the decision remain unchanged if protected group membership were different?
- Example: would admission be unchanged under a counterfactual protected attribute?
- Requires a causal model.
- Counterfactual interventions can be difficult to define coherently because changing one attribute may affect many life variables.

## Fairness Over Time

- Fairness should not be evaluated only at one moment.
- Delayed impact: a decision can look fair in one round but generate unequal outcomes over repeated rounds.
- Equal opportunities today may alter future qualifications, employment, or resources.
- Key idea: Fair at time t does not imply fair over time.

## Fairness Impossibility Result

- If groups have different base rates and the classifier is imperfect, certain fairness criteria generally cannot all hold simultaneously.
- Key conflict emphasized: Calibration + Equalised Odds.
- Independence and sufficiency are also jointly unattainable under the relevant unequal-base-rate conditions.
- The lesson is not “fairness is impossible.”

## Why the Impossibility Result Matters

- No single mathematical definition of fairness satisfies every desirable property in every situation.
- Different criteria answer different questions.
- Choosing a fairness criterion is partly a normative decision.
- The justification for the selected criterion should be documented.

## Intuitive Conflict: Different Base Rates

- Suppose Group A has 70% positive outcomes and Group B has 40%.
- Calibration asks: does the same score have the same meaning?
- Equalised odds asks: are error rates the same?
- With unequal base rates and imperfect prediction, these requirements can become mathematically incompatible.
- Core trade-off: same score meaning vs. same error rates.

## Fairness Is a Normative Choice

- Demographic parity: Are final selection rates equal?
- Equal opportunity: Do genuinely positive/qualified individuals have equal chances?
- Equalised odds: Are both error rates comparable?
- Calibration: Does a score have the same meaning across groups?
- These are different questions; therefore they can yield different fairness assessments.

## Choosing a Criterion According to Harm

- Ask: Which error causes greater harm?
- Who experiences that harm?
- Is the decision allocative or punitive?
- Can the affected person appeal?
- Connect the fairness criterion to the structure and consequences of harm.

## Allocative vs. Punitive Decisions

- Allocative: determines access to a resource/opportunity — loans, jobs, admission, medical referrals.
- False negative → possibly denied opportunity.
- Punitive: bail, fraud freezes, content takedowns, proctoring flags.
- False positive → possibly wrongful penalty.
- Fairness analysis should depend on the consequences of the error.

## When Demographic Parity May Be Relevant

- Outcome variable may itself be corrupt or unreliable.
- Explicit objective may be redistributive.
- Exclusive reliance on biased historical outcomes can reproduce existing inequality.
- Therefore, examine the objective, harm, ground truth, and institutional context.

## Sometimes the Correct Decision Is Not to Deploy

- Fairness analysis can conclude that a system should not be deployed.
- An incompatibility should not automatically be treated as a threshold-tuning problem.
- Fairness conflict → reconsider deployment.
- Sometimes an impossibility result should terminate a project rather than merely parameterize it.

## Computation Workshop

- Dataset: 200 labelled rows containing predicted score, true label, and group membership.
- For each group calculate: selection rate, TPR, FPR, PPV.
- Calculate disparity ratios.
- Modify a threshold for one group to achieve equal opportunity.
- Observe what happens to PPV, FPR, accuracy, and number of positive decisions.

## Threshold Adjustment: Trade-offs

- Initial example: Group A TPR = 80%; Group B TPR = 65%.
- Equal opportunity requires TPR_A = TPR_B.
- Changing Group B’s threshold may equalize TPR.
- But threshold changes can alter PPV, FPR, overall accuracy, and positive decisions.
- Improving one fairness metric can worsen another.

## Fairness Criteria — Quick Comparison

- Independence → Who gets selected? → Selection rate
- Demographic parity → Are selection rates equal? → Selection rate
- Separation → Are errors equal conditional on truth? → TPR, FPR
- Equalised odds → Are TPR and FPR equal? → TPR + FPR
- Equal opportunity → Is TPR equal? → TPR
- Sufficiency → Does the score mean the same thing? → PPV/calibration

## Other Fairness Perspectives

- Individual fairness → Are similar people treated similarly? → task-specific similarity
- Counterfactual fairness → Would the decision change under counterfactual group membership? → causal model
- Fairness over time → Are effects fair across repeated rounds? → long-term outcomes
- These perspectives complement, rather than collapse into, a single metric.

## Key Distinctions for Exams

- Demographic parity → Who gets selected?
- Equal opportunity → Who actually qualifies, and are they detected equally?
- Equalised odds → Are both types of errors comparable?
- Calibration → Does a score have the same meaning for everyone?
- Do not treat these criteria as interchangeable.

## University Admissions Example

- A = group/caste category; X = entrance score, school background, etc.
- Y = actual academic success; Ŷ = admission recommendation.
- Demographic parity: same percentage admitted?
- Equal opportunity: among those who would succeed, equal selection chances?
- Equalised odds: similar false-positive and false-negative rates?
- Calibration: does 0.8 mean about 80% success in every group?

## Indian Context: Reservation

- Reservation policy is a constitutional commitment in the Indian context.
- Algorithmic fairness criteria and legally/institutionally mandated equity policies are not necessarily the same.
- A policy may intentionally produce different selection rates to address historically structured disadvantage.
- Questions: objective? harm? legal/institutional framework? ground truth? algorithm’s role?

## Formula Sheet

- TPR = TP / (TP + FN)
- FPR = FP / (FP + TN)
- PPV = TP / (TP + FP)
- NPV = TN / (TN + FN)
- Selection Rate = P(Ŷ=1 | A=a)
- DIR = min(selection rates) / max(selection rates)

## High-Value Exam Questions

- Short answer: define demographic parity, equal opportunity, equalised odds, calibration, predictive parity, individual fairness, counterfactual fairness, 80% rule, base rate, normative choice.
- Numerical: calculate TPR, FPR, PPV, NPV, selection rate and DIR for two groups.
- Test equal opportunity, equalised odds, and calibration.
- Long answer: explain independence, separation, sufficiency and the impossibility result.

## Core Takeaway

- FAIRNESS IS NOT ONE NUMBER.
- Different metrics answer different questions.
- Context → Type of harm → Fairness objective → Metric
- When fairness requirements conflict, do not automatically tune another parameter.
- Sometimes the conflict should lead to reconsidering whether the algorithm should be deployed.

## Further Reading

- Barocas, Hardt & Narayanan
- Hardt, Price & Srebro (2016)
- Chouldechova (2017)
- Corbett-Davies & Goel
- Use these readings for deeper study of fairness criteria and incompatibility.

---

# Lecture 10 (Worked Example) — Fairness Metrics: Step-by-Step Calculations

## Fully Worked Example: Fairness Metrics

*Two Groups • Confusion Matrices • Step-by-Step Calculations*

### 1. Problem Setup

Consider an automated decision system applied to two groups, Group A and Group B. Each group contains 100 individuals. The system produces a binary prediction Ŷ ∈ {0,1}, where 1 means that the person is selected/approved and 0 means not selected.

Y ∈ {0,1} denotes the true outcome. We will calculate selection rate, TPR, FPR, PPV, NPV, demographic parity, equal opportunity, equalised odds, predictive parity/simplified calibration, and the disparate impact ratio.

### 2. Confusion Matrices

**Group A**

| | Predicted 1 | Predicted 0 |
| --- | --- | --- |
| Actual 1 | 40 | 10 |
| Actual 0 | 10 | 40 |

TP = 40, FP = 10, FN = 10, TN = 40. Total = 100.

**Group B**

| | Predicted 1 | Predicted 0 |
| --- | --- | --- |
| Actual 1 | 30 | 10 |
| Actual 0 | 20 | 40 |

TP = 30, FP = 20, FN = 10, TN = 40. Total = 100.

### 3. Useful Formulas

| Metric | Formula |
| --- | --- |
| Selection rate | P(Ŷ=1 \| A=a) = (TP + FP) / N |
| True Positive Rate (TPR) | TPR = TP / (TP + FN) |
| False Positive Rate (FPR) | FPR = FP / (FP + TN) |
| Positive Predictive Value (PPV) | PPV = TP / (TP + FP) |
| Negative Predictive Value (NPV) | NPV = TN / (TN + FN) |
| Base rate | P(Y=1 \| A=a) = (TP + FN) / N |
| Disparate Impact Ratio | DIR = min(selection rates) / max(selection rates) |

### 4. Calculations for Group A

Total N = 40 + 10 + 10 + 40 = 100.

Actual positives = TP + FN = 40 + 10 = 50; actual negatives = FP + TN = 10 + 40 = 50.

Selection rate = (TP + FP)/N = (40 + 10)/100 = 0.50 = 50%.

TPR = TP/(TP + FN) = 40/(40 + 10) = 40/50 = 0.80 = 80%.

FPR = FP/(FP + TN) = 10/(10 + 40) = 10/50 = 0.20 = 20%.

PPV = TP/(TP + FP) = 40/(40 + 10) = 40/50 = 0.80 = 80%.

NPV = TN/(TN + FN) = 40/(40 + 10) = 40/50 = 0.80 = 80%.

Base rate = (TP + FN)/N = (40 + 10)/100 = 0.50 = 50%.

Accuracy = (TP + TN)/N = (40 + 40)/100 = 80%.

### 5. Calculations for Group B

Total N = 30 + 20 + 10 + 40 = 100.

Actual positives = TP + FN = 30 + 10 = 40; actual negatives = FP + TN = 20 + 40 = 60.

Selection rate = (TP + FP)/N = (30 + 20)/100 = 0.50 = 50%.

TPR = TP/(TP + FN) = 30/(30 + 10) = 30/40 = 0.75 = 75%.

FPR = FP/(FP + TN) = 20/(20 + 40) = 20/60 ≈ 0.3333 = 33.33%.

PPV = TP/(TP + FP) = 30/(30 + 20) = 30/50 = 0.60 = 60%.

NPV = TN/(TN + FN) = 40/(40 + 10) = 40/50 = 0.80 = 80%.

Base rate = (TP + FN)/N = (30 + 10)/100 = 0.40 = 40%.

Accuracy = (TP + TN)/N = (30 + 40)/100 = 70%.

### 6. Demographic (Statistical) Parity

Demographic parity requires equal selection rates: P(Ŷ=1|A=A) = P(Ŷ=1|A=B).

Group A selection rate = 50%; Group B selection rate = 50%. Therefore, 50% = 50%, so demographic parity is satisfied in this example.

### 7. Equal Opportunity

Equal opportunity requires equal true positive rates across groups.

Group A TPR = 80%; Group B TPR = 75%. Since 80% ≠ 75%, equal opportunity is NOT satisfied.

Interpretation: among people with Y=1, the system identifies 80% in Group A but 75% in Group B.

### 8. Equalised Odds

Equalised odds requires both TPR and FPR to be equal across groups.

TPR: 80% (A) vs 75% (B) → unequal.

FPR: 20% (A) vs 33.33% (B) → unequal.

Therefore, equalised odds is NOT satisfied.

### 9. Predictive Parity

Predictive parity requires equal PPV across groups.

Group A PPV = 80%; Group B PPV = 60%. Since 80% ≠ 60%, predictive parity is NOT satisfied.

Interpretation: a positive prediction is correct 80% of the time for Group A, but only 60% of the time for Group B.

### 10. Calibration

Strict calibration is normally defined for a score R with multiple possible score values: among people receiving score r, the observed outcome frequency should be r in each group. A binary confusion matrix alone does not provide enough information to test strict calibration across multiple score values.

For this binary worked example, PPV is used as a simplified predictive-parity proxy for the positive prediction. The positive-prediction success rates are 80% for Group A and 60% for Group B, so this simplified calibration/predictive-parity check is not satisfied.

### 11. Disparate Impact Ratio

The disparate impact ratio is defined here as the smaller selection rate divided by the larger selection rate.

DIR = min(50%, 50%) / max(50%, 50%) = 50% / 50% = 1.00.

Thus, the ratio is 1.00. It is also above the commonly cited 0.80 (80%) employment-law convention. The 80% rule is a legal/administrative convention in some contexts, not a mathematical definition of fairness.

### 12. Overall Comparison

| Metric | Group A | Group B | Fairness check |
| --- | --- | --- | --- |
| Base rate | 50% | 40% | Different |
| Selection rate | 50% | 50% | Equal → DP satisfied |
| TPR | 80% | 75% | Unequal → EO not satisfied |
| FPR | 20% | 33.33% | Unequal |
| PPV | 80% | 60% | Unequal → PP not satisfied |
| NPV | 80% | 80% | Equal |
| Accuracy | 80% | 70% | Different |
| Disparate Impact Ratio | — | — | 1.00 |

### 13. Key Lesson

This example demonstrates that a system can satisfy one fairness criterion while failing another. Here, demographic parity is satisfied because both groups have a 50% selection rate. However, equal opportunity fails because the TPRs differ, equalised odds fails because both TPR and FPR differ, and predictive parity fails because PPV differs.

The groups also have different base rates (50% vs 40%). This illustrates why fairness is not one universal technical property. The appropriate criterion depends on the decision context, the structure of harm, which errors matter most, who bears those errors, and what appeal or correction mechanisms exist.

### 14. Quick Revision Table

| Criterion | What is compared/equalised | Result here |
| --- | --- | --- |
| Demographic parity | Selection rate | Satisfied |
| Equal opportunity | TPR | Not satisfied |
| Equalised odds | TPR and FPR | Not satisfied |
| Predictive parity | PPV | Not satisfied |
| Strict calibration | Outcome frequency at each score | Cannot be fully tested from binary data |
| Disparate impact | Selection-rate ratio | DIR = 1.00 |

End of Worked Example

---

# Lectures 11–12 — Transparency, Explainability and Auditing

> **Overview:** Focus: Transparency • Explainability • Accountability • XAI • Auditing • AI Regulation

## Learning Outcomes

- Distinguish transparency, interpretability/explainability and accountability.
- Explain major XAI methods and their failure modes.
- Prepare and critically review a Model Card.
- Explain the role of datasets, models and system documentation.
- Describe algorithmic auditing and the SMACTR framework.
- Outline the EU AI Act risk tiers.

## Why Transparency & Explainability Matter

- AI increasingly influences high-impact decisions: lending, employment, education, healthcare, welfare and policing.
- Affected people may ask: What data were used? Why was this decision made? Was it correct? Can I challenge it?
- Responsible AI therefore requires more than prediction accuracy.
- Key chain: Transparency → Explainability → Auditing → Recourse → Accountability.

## Three Distinct Concepts

- TRANSPARENCY — information about the system is disclosed: data, purpose, performance and recourse.
- INTERPRETABILITY / EXPLAINABILITY — humans can understand the basis of a specific output or model behaviour.
- ACCOUNTABILITY — someone is answerable and a route to remedy exists.
- Important: transparency can exist without accountability.

## Transparency

- An organisational property concerned with disclosure.
- Data transparency: sources, composition, collection and preprocessing.
- Purpose transparency: intended users and intended decisions.
- Performance transparency: accuracy, errors, subgroup metrics and limitations.
- Recourse transparency: how affected people can challenge or correct decisions.

## Interpretability vs Post-Hoc Explainability

- Interpretable-by-design models: sparse linear models, short decision trees, GAMs and rule lists.
- Post-hoc explanation: explain a complex black-box model after it has produced an output.
- High-stakes principle highlighted in the lecture: prefer inherently interpretable models where feasible.
- Why? Post-hoc explanations can be approximations that are plausible but wrong.

## Accountability

- Governance property: identifies who is responsible for system outcomes.
- Requires answerability plus a meaningful route to remedy.
- Example: a bank may disclose its model and explanations, but without an appeal/correction mechanism there may be little practical accountability.
- Key distinction: Explanation ≠ Justification ≠ Accountability.

## XAI: Feature Importance

- Purpose: identify which variables are globally important to model predictions.
- Permutation importance: shuffle one feature and observe the performance change.
- Gain-based importance: contribution to impurity/error reduction in tree models.
- Limitation: correlated features can make importance unstable or misleading.

## XAI: LIME

- LIME = Local Interpretable Model-agnostic Explanations.
- Explains one prediction by sampling nearby instances and fitting a simple local surrogate.
- Example: low income and high debt may receive negative local contributions to a loan decision.
- Limitation: sensitive to sampling and potentially unstable across runs.

## XAI: SHAP

- SHAP = SHapley Additive exPlanations.
- Assigns additive feature contributions to a prediction.
- Useful for both local explanations and global summaries.
- Limitations: computationally expensive; common implementations may assume feature independence.
- Critical point: additive attribution does NOT imply a causal effect.

## XAI: Counterfactual Explanations

- Question: What would need to change for the model's decision to change?
- Example: “If the debt-to-income ratio were below a specified threshold, the prediction would change.”
- Highly actionable for data subjects.
- Requirements: realistic, feasible and legitimate recourse.
- Do not rely on immutable traits such as age or historical characteristics.

## XAI: Saliency Maps

- Commonly used for image-based neural networks.
- Attempt to identify which pixels contributed to a prediction.
- Example: highlight image regions influencing a classification.
- Failure mode: some methods may perform no better than simple edge detection in sanity checks.
- Visual plausibility does not guarantee explanation quality.

## XAI: Attention & Example-Based Methods

- Attention weights: indicate token-to-token attention patterns.
- Key warning: Attention is not automatically an explanation.
- Example-based methods: influence functions, prototypes and influential training examples.
- Limitations: computational cost and possible leakage of training data.

## Failure Modes of XAI

- Fairwashing: pairing a problematic model with a benign-looking surrogate/explanation.
- Explanations can create unwarranted trust because fluent explanations are persuasive.
- LLM-generated rationalisations may be post-hoc narratives rather than introspection.
- Explanation ≠ justification: knowing what drove a decision does not establish that the factor was permissible.

## Transparency Has Trade-offs

- Trade secrets: excessive disclosure may expose proprietary technology.
- Security: detailed disclosure may enable users to game the model.
- Privacy: explanations may expose sensitive information or enable model inversion.
- Goal: meaningful transparency balanced with privacy, security and legitimate confidentiality.

## Documentation: Datasheets for Datasets

- Documents the dataset before and during use.
- Key elements: motivation, composition, collection process and preprocessing.
- Also document intended uses, distribution and maintenance.
- Purpose: make dataset assumptions, limitations and provenance visible.
- Helps identify representation gaps and foreseeable misuse.

## Documentation: Model Cards

- Document intended use and out-of-scope use.
- Report relevant factors, metrics, training/evaluation data and ethical considerations.
- Include caveats and limitations.
- Report disaggregated metrics with sample sizes.
- A Model Card should enable meaningful scrutiny—not merely state that the model should be “used responsibly.”

## System-Level Documentation

- Model Cards → individual model.
- System Cards → deployed AI system and broader system-level considerations.
- FactSheets → structured documentation of system characteristics and responsible-use considerations.
- Reward Reports → relevant to systems trained using reward-based optimisation/human feedback.
- Documentation supports governance but does not replace auditing.

## Algorithmic Auditing

- Systematic examination of an AI system for errors, bias, discrimination, robustness, security and governance problems.
- Audit types: internal, second-party and third-party/adversarial.
- Meaningful external audits require access to data, APIs, logs or other evidence.
- Access restrictions can make independent auditing difficult.

## SMACTR Audit Framework

- S — Scoping: define system, decisions, stakeholders and risks.
- M — Mapping: trace data → training → model → deployment → decision → human action.
- A — Artefact collection: datasets, documentation, logs, specifications and policies.
- T — Testing: performance, fairness, robustness, privacy and security.
- R — Reflection: interpret findings, identify unknowns and define corrective actions.

## Impact Assessments

- DPIA: Data Protection Impact Assessment under GDPR Article 35.
- Algorithmic Impact Assessments examine potential consequences of automated decision systems.
- Canadian approaches and NYC Local Law 144.
- NYC example: annual independent bias audits of automated employment decision tools, with published results.

## EU AI Act — Risk-Based Approach

- UNACCEPTABLE RISK — prohibited practices in specified circumstances.
- HIGH RISK — strong requirements for risk management, data governance, documentation, logging, oversight, accuracy, robustness and cybersecurity.
- LIMITED RISK — transparency duties for specified AI interactions/content.
- MINIMAL RISK — broadly unregulated under the risk-tier framework.
- Separate obligations apply to general-purpose AI, including additional duties for systemic-risk models.

## EU AI Act: Examples of Unacceptable Risk

- Social scoring by public authorities.
- Untargeted scraping of facial images for recognition databases.
- Certain emotion-inference applications in workplaces and education.
- Certain biometric categorisation practices.
- Real-time remote biometric identification in public spaces for law enforcement, subject to narrow exceptions.
- Manipulative techniques exploiting vulnerabilities.

## EU AI Act: High-Risk Applications

- Employment.
- Education.
- Credit and essential services.
- Critical infrastructure.
- Law enforcement.
- Migration and justice.
- Obligations include risk management, data governance, technical documentation, logging, human oversight, accuracy, robustness, cybersecurity, conformity assessment and registration.

## Other AI Governance Frameworks

- NIST AI Risk Management Framework — voluntary US framework.
- ISO/IEC 42001 — AI management-system standard.
- India: advisories under the IT Act, IndiaAI Mission and the 2025 governance-guideline direction described in the lecture.
- Discussion theme: ex-ante EU regulation versus India's existing-law-first/ex-post orientation.

## Explanation vs Recourse

- Explanation asks: “Why did the system make this decision?”
- Recourse asks: “What can I do to challenge or change this decision?”
- A loan applicant may need correction of inaccurate data, human review or reconsideration—not only an explanation.
- Meaningful AI governance should connect explanation with actionable remedy.

## Integrated Example: AI Loan System

- Transparency: disclose use of AI, data categories, purpose, performance and appeal route.
- Explainability: identify influential factors for an individual decision.
- Counterfactual: identify feasible changes associated with a different prediction.
- Audit: test subgroup performance, error rates, robustness and data quality.
- Accountability: identify responsible decision-makers and provide meaningful appeal/correction.

## Key Conceptual Distinctions

- Feature attribution ≠ causal effect.
- Explanation ≠ justification.
- Attention ≠ explanation.
- Transparency ≠ accountability.
- Interpretability ≠ fairness.
- Explanation ≠ recourse.
- A persuasive explanation is not automatically a truthful or sufficient explanation.

## Discussion Questions

- What minimum information must a company disclose for a person to meaningfully contest an automated decision?
- For someone denied a loan, is explanation enough—or is a concrete route to recourse more important?
- Should high-stakes public-sector systems be legally required to use interpretable models?
- How should transparency be balanced against privacy, security and trade secrets?

## Exam-Focused Revision

- Define: transparency, interpretability, explainability and accountability.
- Compare: feature importance, LIME, SHAP and counterfactual explanations.
- Explain at least three XAI failure modes.
- Describe Datasheets and Model Cards.
- Explain SMACTR auditing.
- List and explain the EU AI Act risk tiers.
- Distinguish explanation, justification and recourse.

## Take-Home Message

- Responsible AI is not achieved by a single explanation technique.
- Transparency makes relevant information available.
- Interpretability/explainability helps humans understand model behaviour.
- Auditing tests whether claims hold in practice.
- Recourse gives affected people a practical route to challenge outcomes.
- Accountability connects AI decisions to responsibility and remedy.
- Ultimately: understandable AI should also be governable and contestable.

## Suggested Reading

- Mitchell et al., “Model Cards for Model Reporting.”
- Rudin, “Stop Explaining Black Box Machine Learning Models for High Stakes Decisions.”
- Raji et al., “Closing the AI Accountability Gap.”
- EU AI Act — Articles 5–6 and Annex III.
- Lecture assessment: Modules 1–3 covered in the Week 8 mid-semester examination; Fairness Audit Lab report due Week 7.

---

# Lecture 13 — Intellectual Property and Digital Rights: Copyright, Patents and Trade Secrets in Software

> **Overview:** Focus: Software, Data, AI and Ethical Questions

## Learning Outcomes

- Distinguish the four major IP regimes and identify what each protects.
- Explain the idea–expression dichotomy and related copyright doctrines.
- Understand utilitarian and natural-rights justifications for IP.
- Identify IP ownership issues in student, research and workplace projects.
- Apply IP principles to software, datasets and trained machine-learning models.

## Why Does an Ethics Course Cover IP?

- IP is not merely a legal issue; it rests on contested moral foundations.
- The central ethical question: Why should society grant exclusive control over information?
- Information is largely non-rivalrous: copying normally does not deprive the owner of the original.
- Legal scarcity is therefore created partly through law rather than existing naturally.
- Students should be able to argue both sides rather than simply equating copying with theft.

## Two Philosophical Foundations of IP

- Utilitarian / instrumental account
- IP is a social bargain intended to encourage creation and innovation.
- Exclusive rights are justified by the benefits they generate for society.
- Natural-rights / labour account
- A creator may have a moral claim arising from intellectual labour.
- Creative work can also be viewed as an extension of personality.
- These approaches can produce different answers about scope and duration of IP rights.

## Utilitarian Justification: The Incentive Argument

- Basic logic: Exclusive rights → incentives → creation → social benefit.
- IP protection is justified only if the social benefits exceed the costs of restricted access.
- This makes IP policy partly an empirical question.
- Example: if a 30-year copyright term provides the same incentive as a 95-year term, the additional term creates restriction without additional incentive.
- Key question: What evidence would show that an IP right is unnecessarily broad or long?

## Natural Rights, Labour and Personality

- Locke: labour applied to the commons can generate a legitimate claim.
- Hegel: creative work can represent an extension of the creator's personality.
- This helps explain moral rights such as attribution and integrity.
- Economic rights and moral rights are conceptually distinct.
- Ethical emphasis: respect for the creator, not only economic incentive.

## The Four Major IP Regimes

- Copyright — protects original expression.
- Patent — protects qualifying inventions meeting patentability requirements.
- Trade secret — protects commercially valuable confidential information.
- Trademark — protects marks identifying the source of goods or services.
- One digital product may contain several different forms of IP simultaneously.

## Copyright in Software

- Software is protected in India as a literary work under Section 2(o) of the Copyright Act, 1957.
- Protection can cover source code, object code, documentation, UI text and original creative assets.
- Copyright protects expression rather than the underlying idea, method or algorithm.
- Copyright generally arises automatically when qualifying original expression is created.
- Ownership may nevertheless depend on employment, assignment or other contractual arrangements.

## Idea–Expression Dichotomy

- IDEA: the underlying concept, principle, method or algorithm.
- EXPRESSION: the particular way in which that concept is written or represented.
- Example: a classroom-scheduling concept is an idea; a particular implementation is expression.
- A person may generally reimplement an algorithm without copying protected expression.
- Core principle: copyright should not turn protection of expression into ownership of an idea.

## Merger Doctrine & Scènes à Faire

- Merger doctrine: when an idea can be expressed in only one or very few ways, expression may merge with the idea.
- Reason: protecting the expression would effectively monopolise the underlying idea.
- Scènes à faire: standard, expected or inevitable elements are generally not protected merely because they appear in a work.
- These doctrines help preserve space for independent development and competition.

## Fair Dealing / Fair Use

- India's Section 52 provides specified exceptions, including research, criticism or review, reporting current events and specified educational uses.
- The Indian approach is based on an enumerated statutory framework.
- US fair use operates as a more open-ended, multi-factor standard.
- The distinction matters for research, innovation, text/data use and AI-training debates.
- Legal analysis must consider the applicable jurisdiction and statutory exception.

## Software-Specific Copyright Exceptions

- For qualifying lawful possessors, Section 52 includes provisions relating to:
- Backup copies.
- Observing, studying or testing program functioning.
- Determining underlying ideas and principles.
- Obtaining information necessary for interoperability.
- These provisions balance software-owner rights with legitimate technical activities.

## Moral Rights

- Section 57 recognises moral rights independently of economic rights.
- Paternity / attribution: recognition of the author.
- Integrity: protection against certain forms of distortion or modification.
- Moral rights reflect the idea that a creator's relationship with a work is not purely commercial.
- This provides a strong connection between IP law and natural-rights reasoning.

## Software Patents — India

- Section 3(k) of the Patents Act, 1970 excludes mathematical methods, business methods, computer programmes per se and algorithms.
- The legal analysis is therefore more nuanced than simply asking whether software is present.
- The CRI Guidelines and FeridAllani v. Union of India are relevant to technical effect / technical contribution.
- A qualifying technical advance implemented using software may be treated differently from a computer programme per se.
- Patentability remains jurisdiction-specific and fact-dependent.

## Software Patents — International Perspective

- United States: Alice Corp. v. CLS Bank (2014) significantly restricts patents directed to abstract ideas implemented on generic computers without an inventive concept.
- Europe: the EPO looks for a further technical effect beyond ordinary computer-program operation.
- Different jurisdictions apply different tests and terminology.
- Therefore, an invention's IP position cannot automatically be transferred from one country to another.

## Ethical Debate Around Software Patents

- Arguments supporting patents:
- Encourage investment and R&D.
- Provide incentives for disclosure and commercialisation.
- Arguments against or concerns:
- Patent thickets and litigation costs.
- Barriers to independent reinvention.
- Potential costs for small developers and researchers.
- Discussion: Do the innovation benefits justify the restrictions imposed?

## Trade Secrets

- Protect commercially valuable information that is kept confidential.
- Examples: proprietary algorithms, model weights, training data and ranking signals.
- Requires reasonable measures to maintain secrecy.
- Unlike patents, trade-secret protection does not require public disclosure.
- Protection can potentially continue indefinitely while secrecy is maintained.

## Trade Secrets in India & Transparency

- India does not have a dedicated comprehensive trade-secrets statute.
- Protection operates through contracts, equity and relevant provisions including Section 27 of the Indian Contract Act.
- A major ethical tension arises when confidentiality conflicts with algorithmic transparency.
- Example: a company may resist disclosure of an algorithm during an audit by claiming trade-secret protection.
- Core question: When should commercial confidentiality yield to accountability?

## Who Owns Code Created at Work?

- Section 17 generally places qualifying works created in the course of employment with the employer, subject to applicable legal and contractual arrangements.
- Do not assume: “I wrote the code, therefore I own it.”
- Interns, contractors and consultants may be governed differently.
- Always examine the employment, internship or project agreement.
- Important practical issue: some agreements assign IP created during the engagement, including potentially personal projects.

## Who Owns a Dataset?

- Copyright protection depends on originality in the selection or arrangement of a compilation.
- Eastern Book Company v. D.B. Modak (2008) is relevant to the originality standard in India.
- Mere effort or “sweat of the brow” is not sufficient by itself.
- Raw factual data may therefore be outside copyright protection.
- But “not protected by copyright” does not mean “free to use”: contracts, access restrictions and other laws may still matter.

## Who Owns a Trained Model?

- A trained AI system may involve several distinct components:
- Source code and architecture.
- Training data and licences.
- Model weights / parameters.
- Documentation and configuration.
- The legal position concerning trained weights remains unsettled.
- Model weights may potentially be treated as confidential trade information; licence terms can also restrict downstream use.

## Plagiarism vs Copyright Infringement

- Copyright infringement is a legal question concerning unauthorised use of protected expression.
- Plagiarism is an ethical or academic-integrity problem involving misrepresentation of authorship.
- The two can overlap but are not identical.
- Public-domain or properly licensed material can still be plagiarised if authorship is falsely claimed.
- Legal permission to use material does not automatically eliminate the duty of attribution.

## Case Study: Student Capstone Project

- Project contains:
- Scraped public data.
- A fine-tuned open-weights model.
- A UI visually similar to a commercial product.
- A novel scheduling heuristic.
- A distinctive product name.
- For each element ask: What regime applies? Who owns it? What can be published? What must be checked before release?

## Practical IP Checklist Before Release

1. Identify every third-party component.
2. Determine ownership of code, data, models and creative assets.
3. Read all licences and contractual terms.
4. Check confidentiality and trade-secret obligations.
5. Assess copyright and patent issues where relevant.
6. Check product names and logos for trademark concerns.
7. Provide appropriate attribution.
8. Document permissions, licences and sources before publication.

## Key Conceptual Distinctions

- Idea ≠ expression.
- Copyright ≠ patent.
- Patent ≠ trade secret.
- Copyright infringement ≠ plagiarism.
- Publicly accessible ≠ automatically free to use.
- Legal permission ≠ complete ethical permission.
- One digital product can involve several overlapping legal and ethical obligations.

## Discussion Questions

- Is the utilitarian justification of copyright empirically testable?
- What evidence would show that a copyright term is too long?
- Should trade secrecy prevent a court-ordered algorithmic audit in a criminal or regulatory matter?
- India uses a closed statutory fair-dealing framework while the US uses an open fair-use standard: what are the consequences for research and innovation?
- Who bears the costs and who receives the benefits under each approach?

## Final Takeaways

- Intellectual property is both a legal and ethical institution.
- Copyright protects expression; patents protect qualifying inventions; trade secrets protect confidential information; trademarks identify commercial origin.
- Software and AI products can involve multiple overlapping IP rights.
- Ownership depends on law, contracts, licences and the circumstances of creation.
- Ethical practice requires more than legal compliance: attribution, transparency, responsible use and respect for legitimate rights also matter.
- Before publishing or commercialising a project: identify rights → verify ownership → check licences → assess restrictions → document compliance.

---

# Lecture 14 — Software Licensing and the Open-Source Commons

## Learning Outcomes

- Read a software licence and identify what it permits and requires.
- Distinguish permissive, weak-copyleft, strong-copyleft and network-copyleft licences.
- Explain ethical arguments associated with Free Software and Open Source.
- Audit a project's dependency licences and identify triggered obligations.
- Discuss maintainer burden, free-riding, supply-chain security and governance.

## Lecture Roadmap

1. Free Software vs Open Source
2. The software-licence spectrum
3. Licence compatibility and deployment models
4. Data/model licences and AI
5. Ethics of the open-source commons
6. Licence clinic and discussion

## Free Software vs Open Source

- Free Software: a moral and rights-based claim about user freedom.
- Open Source: a pragmatic approach emphasizing collaborative development and practical benefits.
- They overlap substantially in the licences they recognize, but their ethical framing differs.
- Key question: Can a person accept both the rights-based and pragmatic arguments?

## The Four Freedoms

- Freedom 0 — Run the program for any purpose.
- Freedom 1 — Study how the program works and modify it; source access is required.
- Freedom 2 — Redistribute copies to others.
- Freedom 3 — Distribute modified versions.
- Core idea: software freedom concerns what users are legally and practically allowed to do.

## “Free” Does Not Mean “Zero Price”

- Free software means freedom, not necessarily absence of payment.
- Revenue can come from support, consulting, customization, training or maintenance.
- The ethical issue is control and freedom, not simply price.
- Ask: Can a paid product still satisfy the principles of Free Software?

## Copyleft: Preserving Freedom

- Copyleft uses copyright law to preserve specified freedoms in derivative works.
- A developer may modify and redistribute covered software, subject to the licence conditions.
- The mechanism prevents downstream recipients from losing the same freedoms.
- Conceptual flow: Copyright → Licence → Freedom to use/modify/share → Freedom preserved in derivatives.

## Open Source: The Pragmatic Case

- Open Source emphasizes collaborative development and practical outcomes.
- Commonly cited benefits include reuse, transparency, innovation, review and lower development cost.
- The “many eyes” argument suggests that broad inspection can help identify defects.
- Important qualification: open source does not automatically mean secure; attention, expertise and incentives still matter.

## Ethical Mapping

- Free Software — broadly deontological: freedom is treated as a right or principle.
- Open Source — broadly consequentialist: openness is valued partly because of expected practical outcomes.
- Neither framing has to exclude the other.
- Class prompt: Which argument would you use to justify open software to a government, a company and an individual user?

## The Software Licence Spectrum

- Public domain / near-public-domain: CC0, Unlicense.
- Permissive: MIT, BSD-2/3, Apache-2.0.
- Weak copyleft: LGPL, MPL 2.0, EPL.
- Strong copyleft: GPL-2.0, GPL-3.0.
- Network copyleft: AGPL-3.0.
- Source-available: examples include SSPL, BUSL and Elastic Licence; source availability alone does not make a licence open source.

## Public Domain / Near-Public-Domain

- Examples in the lecture: CC0 and Unlicense.
- Designed to impose very few downstream restrictions.
- Users can generally reuse, modify and redistribute with minimal obligations.
- Ethical question: Does maximum reuse create a free-rider problem for maintainers?

## Permissive Licences

- Examples: MIT, BSD-2-Clause, BSD-3-Clause and Apache-2.0.
- Typical obligation: preserve copyright/licence notices.
- Permissive licences generally allow incorporation into larger proprietary products.
- Apache-2.0 additionally includes an express patent grant and patent-related termination provisions.
- Teaching example: MIT library + proprietary application.

## Weak Copyleft

- Examples: LGPL, MPL 2.0 and EPL.
- The openness obligation is narrower than under strong copyleft.
- For example, modifications to covered files/library may need to remain open.
- A larger work can remain proprietary when the licence conditions are satisfied.
- Key question: What exactly is the covered component?

## Strong Copyleft — GPL

- Examples: GPL-2.0 and GPL-3.0.
- For distributed derivative works, the licence can require corresponding source and preservation of GPL freedoms.
- The term “viral” is sometimes used, but it is better to describe the actual legal mechanism.
- Key practical issue: distribution triggers are central to compliance.

## Network Copyleft — AGPL

- AGPL addresses a network-service scenario not fully captured by traditional distribution-focused analysis.
- For covered modified software made available over a network, additional source-sharing requirements can apply.
- This is especially relevant to SaaS, cloud applications and network-accessible ML systems.
- Key question: Is the software merely distributed, or is a modified version being provided as a network service?

## Internal Use vs Distribution

- A major teaching point: many copyleft obligations are triggered by distribution rather than mere internal use.
- Internal deployment of GPL software is not automatically equivalent to distributing it.
- Distribution to customers can trigger source and licence obligations.
- Always examine the exact licence text and deployment facts.

## Licence Compatibility

- Two open-source licences are not automatically compatible.
- Example highlighted in the lecture: GPL-2.0-only and Apache-2.0 have compatibility issues.
- GPL-3.0 and Apache-2.0 are compatible under the relevant conditions.
- A dependency audit must therefore examine both individual licences and their interaction.
- Never assume “open source + open source = automatically distributable.”

## CLAs and DCOs

- Contributor Licence Agreement (CLA): establishes legal terms for contributions.
- Developer Certificate of Origin (DCO): contributor attestation concerning the right to submit a contribution.
- These mechanisms help projects manage copyright and contribution governance.
- Governance becomes important when a project has many individual and corporate contributors.

## Dual Licensing

- A project can offer software under an open-source licence and a separate commercial licence.
- The open-source route supports community use and development.
- The commercial route can address customers needing different licensing arrangements.
- Examples identified in the lecture: Qt and MySQL.
- Business model question: What value is the commercial licence providing beyond the open licence?

## Software Licences vs Data & Model Licences

- Data and AI-model licences are not automatically equivalent to software licences.
- Examples discussed: CC-BY-SA, ODbL, RAIL-type licences, Llama Community Licence and OpenRAIL-M.
- Some model licences impose use restrictions.
- Therefore, “open weights” should not automatically be treated as “open source.”

## The Use-Restriction Debate

- Example restriction: “Do not use this model for surveillance.”
- Ethical argument 1: restrictions may attempt to reduce harmful applications.
- Ethical argument 2: restrictions may be difficult to enforce after release.
- Ethical argument 3: use restrictions can conflict with traditional software-freedom principles.
- Discussion: Is this a responsible evolution or a departure from software freedom?

## Ethics of the Open-Source Commons

- Open-source ecosystems create shared value, but maintenance costs may be concentrated.
- Critical infrastructure may depend on a small number of unpaid or underfunded maintainers.
- This creates a free-rider problem.
- The ethical issue is not only legal compliance; it is also who bears the cost of sustaining shared infrastructure.

## Maintainer Burden & Free-Riding

- A project can have millions of users but only a handful of active maintainers.
- Maintainers may handle bugs, releases, security issues, documentation and community support.
- Corporations may extract substantial value without contributing proportionately.
- Funding mechanisms discussed: Open Collective, GitHub Sponsors, Tidelift and Sovereign Tech Fund.

## Security: Beyond the “Many Eyes” Claim

- Open source makes inspection possible, but does not guarantee that qualified people actually inspect the code.
- The xz-utils backdoor case illustrates the importance of trust, incentives and sustained review.
- Security requires attention to dependencies, maintainers, update processes and provenance.
- Key lesson: openness is an enabling condition, not a complete security strategy.

## Software Supply-Chain Security

- Modern applications depend on chains of third-party components.
- Each dependency introduces potential licence, security, maintenance and compatibility risks.
- A dependency audit asks: What are we using? Under which licence? What obligations are triggered?
- SBOMs and automated licence tools can support systematic review.

## Governance and Inclusion

- An “open” codebase can still have concentrated decision-making power.
- Questions include: Who controls releases? Who accepts contributions? Who sets project rules?
- Consider contributor demographics, codes of conduct, corporate influence and maintainer authority.
- Open source concerns both code access and project governance.

## Openness vs Safety

- Open release can support research, reproducibility, innovation and independent auditing.
- Public release of powerful model weights can also be difficult to reverse.
- The lecture connects this debate with questions raised by publication of cryptographic technologies.
- Core question: How should openness, innovation and potential misuse be balanced?

## Licence Clinic — 20-Minute Activity

- Teams inspect a sample project or SBOM.
1. Identify every licence present.
2. Flag GPL, LGPL and AGPL dependencies.
3. Determine whether the project is distributed, internal or SaaS-only.
4. Identify which obligations are actually triggered.
5. Produce a NOTICE file.
6. Twist: the client now wants an on-premise binary — reassess the analysis.

## Worked Audit Scenario

- Project X depends on MIT, Apache-2.0, LGPL, GPL and AGPL components.
- Step 1: Map every dependency and its licence.
- Step 2: Check compatibility and applicable obligations.
- Step 3: Identify whether each component is modified.
- Step 4: Map obligations to the deployment model.
- Step 5: Prepare notices/source disclosures where required.
- Important: exact conclusions require reading the actual licence text and project facts.

## Why Deployment Model Matters

- SaaS: software runs on the provider's infrastructure and users interact over a network.
- On-premise: the customer receives and runs the software.
- Changing from SaaS to on-premise can introduce distribution where it did not previously exist.
- Therefore, licensing analysis must consider architecture, deployment and business model together.

## Discussion Questions

- Is internal use of GPL software without contribution ethically problematic? Which ethical framework supports your answer?
- Are use-restriction model licences a betrayal of software freedom or a responsible evolution?
- Should critical open-source maintenance be publicly funded like roads?
- Does publicly available source code create a responsibility to review the code before relying on it?

## Exam-Focused Concepts

- Free Software ≠ merely free of cost.
- Open Source ≠ automatically secure.
- Open weights ≠ automatically open source.
- Internal use ≠ distribution.
- Open source ≠ licence-free.
- Licence compatibility must be checked before combining dependencies.
- AGPL is particularly important for network-accessible modified software.
- Deployment model can change the licensing analysis.

## Key Takeaways

- Software licensing is simultaneously legal, technical, economic and ethical.
- Licences define permissions, conditions and responsibilities.
- Copyleft preserves specified freedoms through copyright-based licensing.
- Dependency audits are essential for both legal and technical risk management.
- Open-source ecosystems depend on maintainers, governance and sustainable funding.
- The central question is not simply “Is the code open?” but also “Who has freedom, who bears the costs, and who bears the risks?”

## Suggested Reading

- Richard Stallman — “Why Open Source Misses the Point of Free Software.”
- Open Source Initiative — Open Source Definition.
- GNU GPL-3.0 — read Sections 0–5 carefully.
- Apache-2.0 — read the patent provisions.
- For teaching: ask students to read an actual licence rather than relying only on summaries.

---

# Lecture 15 — Piracy, DRM and IP in the Age of Generative AI

> **Overview:** Piracy and unauthorised copying · Digital Rights Management and anti-circumvention · Generative-AI training, outputs, memorisation and style

## Learning Outcomes

- Evaluate ethical arguments for and against unauthorised copying.
- Explain DRM and the anti-circumvention debate.
- Analyse effects of DRM on accessibility, security research, preservation and repair.
- Explain major legal and ethical positions on generative-AI training and outputs.
- Distinguish legality, harm, and justice as separate questions.

## The Central Question of the Lecture

- Digital information behaves differently from physical property.
- A digital copy can exist without destroying the original.
- Yet creators may depend on controlled access and compensation.
- Therefore, copyright controversies involve law, economics, ethics, access and justice.
- Key framework: What is legal? What causes harm? Is the legal settlement itself just?

## 15.1 Piracy — Beyond “Stealing” and “Harmless”

- Common Position A
- Piracy is simply stealing.
- Unauthorised copying undermines creators.
- Lost revenue can reduce incentives.
- Common Position B
- A digital copy does not remove the original.
- Not every copy replaces a purchase.
- Access and public-interest concerns can matter.

## Why Digital Copying Is Different

- Physical goods are often rivalrous: one person's possession can exclude another.
- Digital information is often non-rivalrous: copying can create another usable instance.
- Non-rivalry does not automatically eliminate economic harm.
- The critical question becomes whether copying substitutes for a legitimate transaction.

## Argument Against Piracy: Consequentialism

- Consequentialism evaluates an action through its consequences.
- Widespread unauthorised copying may reduce revenue available to creators.
- Lower expected returns can affect investment in books, music, films, software and research.
- Small and independent creators may have fewer alternative revenue sources than large rightsholders.
- Key question: What happens to the creative ecosystem if copying becomes widespread?

## Substitution Effect

- Potential Lost Sale
- User downloads a ₹3,000 textbook.
- User would otherwise have purchased it.
- The copy may substitute for a legitimate sale.
- No Direct Substitution
- User cannot afford the textbook.
- User would not have purchased it.
- The download may not represent a displaced sale.

## Argument Against Piracy: Deontology

- Deontological ethics focuses on duties, rules and rights.
- Creators can establish conditions for lawful access to their works.
- Ignoring those conditions can be viewed as disrespecting the creator's rights.
- The ethical objection does not depend entirely on proving a particular lost sale.
- Core question: Was the creator's chosen condition for access respected?

## Argument Against Piracy: Virtue and Fairness

- A creative ecosystem depends on people contributing to its maintenance.
- Free-riding occurs when someone receives benefits without contributing proportionately.
- Piracy can therefore be framed as a fairness problem.
- This argument focuses on responsible participation in a system, not only measurable financial loss.

## Arguments for a More Permissive View

- Non-rivalry: a copy does not necessarily deprive the owner of the original.
- Displacement is not necessarily 1:1 with the number of unauthorised copies.
- Access and justice may matter where prices exclude students, researchers or patients.
- Cultural-commons arguments question excessive restrictions on remix and public-domain access.
- Preservation problems arise when older works are legally protected but practically impossible to clear.

## Access, Justice and the Sci-Hub Debate

- Scientific literature can be expensive or inaccessible to poorly funded institutions.
- Some research is publicly funded and peer reviewed through academic systems.
- This raises a justice question: should access to knowledge depend primarily on ability to pay?
- The ethical criticism of a publishing system does not automatically determine the legality of unauthorised access.
- Use the three-question framework: legality → harm → justice.

## Cultural Commons and Orphan Works

- Cultural Commons
- Extended terms can shrink the public domain.
- Aggressive enforcement can affect remix culture.
- Cultural reuse can become harder.
- Orphan Works
- Copyright may still exist.
- The rightsholder may be impossible to identify.
- Physical media may decay before permission can be obtained.
- Preservation can therefore become difficult.

## The Three-Question Framework

1. Is this legal? — What does the applicable law permit?
2. Does this harm anyone, and whom? — Economic, cultural, social or individual harm?
3. Is the underlying legal settlement itself just? — Could the law create access or inequality problems?
- A coherent ethical position can answer these three questions differently.

## 15.2 DRM — What Is It?

- Digital Rights Management (DRM) uses technology to control access to or use of digital content.
- Typical controls include copying, printing, transferring, playing, modification and region restrictions.
- DRM combines technological protection with legal protection against circumvention.
- Examples of legal frameworks discussed in the lecture: India §§65A–65B, US DMCA §1201, EU InfoSoc framework.

## Why Copyright Owners Use DRM

- Traditional copyright primarily establishes legal rules after or around infringement.
- DRM attempts to restrict behaviour technically before copying occurs.
- Technology can therefore become an enforcement mechanism.
- Advantage for rightsholders: automated control at scale.
- Risk: the technology may not distinguish unlawful uses from lawful exceptions.

## Lessig: “Code Is Law”

- Software architecture can regulate behaviour much like legal rules.
- A statute may contain exceptions and allow case-by-case judgement.
- A DRM system may simply block an action without understanding why the user wants it.
- This creates a tension between legal rights and technical control.
- Central question: What is the practical value of a legal right that technology makes impossible to exercise?

## DRM and Accessibility

- Visually impaired users may need text conversion and assistive technologies.
- DRM can restrict copying or conversion into accessible formats.
- This creates a conflict between copyright protection and accessibility.
- The lecture connects this issue to the Marrakesh Treaty and India's ratification in 2014.
- Key principle: technological protection should not automatically erase legitimate accessibility needs.

## DRM, Security Research and Chilling Effects

- Security researchers may need to examine protected systems to identify vulnerabilities.
- Broad anti-circumvention rules can create uncertainty about legitimate research.
- Researchers may avoid disclosure because of legal risk.
- The result can be a chilling effect on security research.
- Ethical question: How should law balance copyright protection and public-interest security research?

## DRM and the Right to Repair

- Modern products can contain software locks, encrypted firmware and proprietary diagnostics.
- Physical ownership does not always imply unrestricted technical control.
- Examples discussed in the lecture include tractors, medical ventilators during COVID-19 and phones.
- Key issue: should copyright/DRM rules prevent legitimate repair or modification?

## DRM, Libraries and Region Locking

- Digital libraries may receive licensed access rather than permanent ownership.
- If a platform closes, access to purchased or licensed content may disappear.
- Region locking can restrict use based on geographic location.
- This raises questions about preservation, continuity of access and the meaning of digital ownership.

## India: Section 65A and Anti-Circumvention

- The lecture identifies Section 65A as addressing circumvention of effective technological measures with intent.
- Section 65B addresses rights-management information.
- The lecture notes that §65A contains an exception for circumvention for a purpose not expressly prohibited by the Act.
- This provides an important comparative point when discussing broader anti-circumvention regimes.

## 15.3 Generative AI — The Live Frontier

- Generative-AI copyright questions remain unsettled.
- Students need a map of competing arguments rather than a single permanent verdict.
**Three central questions:**
- Is training on copyrighted works infringement?
- Who owns the output?
- What about memorisation, style and dilution?

## How Generative-AI Training Works — Simplified

- Copyrighted works → data collection → ingestion → preprocessing → training → learned statistical patterns → model → output
- Training involves processing large quantities of existing material.
- The legal issue arises partly because ingestion and training can involve making copies.
- Therefore, “the model does not contain a copy” is not by itself a complete legal argument.

## Argument for Permissibility of AI Training

- Training can be characterised as statistical analysis rather than expressive reproduction.
- A model learns relationships and patterns rather than intentionally publishing each training work.
- The process can be compared to reading and learning.
- Search-engine indexing has been used as an analogy in copyright discussions.
- The legal argument must still identify an applicable exception or doctrine permitting the copies.

## Argument Against AI Training on Copyrighted Works

- Copies can be made when works are ingested and processed.
- Training may therefore implicate reproduction rights.
- Generated outputs can potentially compete with markets served by the original creators.
- The concern is not only copying but possible market substitution.
- Another concern is transfer of economic value from many creators to a smaller number of AI firms.

## Jurisdictional Divergence

- European Union
- DSM Directive Arts. 3–4 address text-and-data mining.
- Commercial use can involve an opt-out mechanism.
- AI-related rules also introduce transparency/training-data obligations.
- Japan and India
- Japan: Article 30-4 is described as notably permissive.
- India: no dedicated TDM exception identified in the lecture.
- Section 52 contains a specified list of exceptions.

## AI-Copyright Litigation: Follow the Developments

**The lecture identifies several live disputes:**
- The New York Times v. OpenAI
- Getty Images v. Stability AI
- Andersen v. Stability AI
- Bartz v. Anthropic
- The teaching point is that the legal landscape can change; students should track current developments.

## Question 2 — Who Owns AI-Generated Output?

- Possible questions include: Who is the author when an AI system generates the work?
- Traditional copyright systems generally place importance on human authorship.
- Purely AI-generated material may face different treatment from human-created material.
- Human selection, arrangement, editing or creative modification may matter.
- Therefore, “AI-generated” and “human contribution” should be analysed separately.

## US and India — Different Statutory Starting Points

- United States
- The lecture cites the US Copyright Office and Zarya of the Dawn (2023).
- Purely AI-generated images were treated differently from human-authored selection and arrangement.
- India
- Section 2(d)(vi) refers to computer-generated works.
- The author is linked to the person who causes the work to be created.
- The lecture describes India's position as unsettled.

## Practical Consequence for Startups

- A startup may generate thousands of images, texts, designs or marketing assets.
- If purely AI-generated material is not protectable, competitors may potentially copy those assets.
- Businesses should therefore document meaningful human creative contributions.
- Other forms of protection—such as trademarks, contracts and confidentiality—may become important depending on the asset.

## Question 3 — Memorisation and Regurgitation

- A generative model may sometimes reproduce training material too closely.
- Verbatim regurgitation is different from generating a new work based on learned patterns.
- This is both a legal/ethical issue and an engineering problem.
- Possible engineering mitigations include deduplication, output filters, retrieval with attribution and memorisation testing.

## Style Imitation: Law and Ethics Can Diverge

- Copyright generally protects specific expression rather than an abstract artistic style.
- AI can therefore raise ethical concerns even when a copyright claim is uncertain or unavailable.
- Possible alternative legal issues can include personality/publicity rights or passing off, depending on the facts.
- Key lesson: legal permissibility and ethical acceptability are not identical questions.

## Possible Ethical Framework: Consent, Credit, Compensation

- CONSENT — Did the creator agree to use of the work?
- CREDIT — Is the creator identified or acknowledged where appropriate?
- COMPENSATION — Should creators receive economic value when their works contribute to commercial systems?
- These principles can be supplemented by opt-out registers, licensed corpora and provenance standards.

## Licensed Corpora and Opt-Out Systems

- Licensed Corpora
- AI developers obtain permission to use defined datasets.
- Can provide contractual clarity and compensation.
- May increase development cost.
- Opt-Out Registers
- Creators signal that their works should not be used for specified training.
- Raises questions about enforcement, historical training and unidentified works.
- Balances scalability with creator choice.

## Provenance and C2PA

- Provenance records the origin and history of digital content.
- Can help identify creators, tools, edits and AI involvement.
- Potential uses: attribution, authenticity, copyright disputes and accountability.
- Provenance does not by itself answer whether a use is lawful or ethical.

## Integrated Comparison

- PIRACY → Who controls copying? | Harm, fairness, access
- DRM → Should technology prevent copying? | Rights versus technical control
- AI TRAINING → Can copyrighted works train AI? | Reproduction, transformation, compensation
- AI OUTPUT → Who owns generated content? | Human authorship
- MEMORISATION → What if AI reproduces existing works? | Unauthorised reproduction
- STYLE → Can AI imitate a style? | Law versus ethics

## Classroom Debate

- Motion: “This house believes training a commercial generative model on publicly available copyrighted works without licence or compensation is unjust, regardless of its legality.”
- Draw sides at random.
- For the motion: creator rights, value transfer, consent, compensation, market substitution.
- Against the motion: learning from information, innovation, statistical training, feasibility of licensing.
- Goal: understand the strongest version of both positions.

## Discussion Questions

1. If a model never reproduces a training example verbatim, does the creator still have a claim? Why?
2. Is Sci-Hub civil disobedience, theft, or a public good? Does context affect the ethical analysis?
3. Should India create a text-and-data-mining exception? Who could benefit and who could bear costs?
4. Should creators receive compensation when commercial AI systems learn from their works?

## Key Takeaways

- Piracy: digital copying is non-rivalrous, but may still affect incentives, markets and fairness.
- DRM: technology can enforce restrictions more rigidly than law and may interfere with legitimate uses.
- AI training: ingestion can involve copying; the legal justification must be grounded in an applicable rule or exception.
- AI output: copyright questions depend strongly on human authorship and contribution.
- Memorisation and style imitation raise distinct legal and ethical questions.
- Consent, credit, compensation and provenance provide useful ethical lenses.

## Final Revision Framework

- LEGALITY → What does the law permit?
- HARM → Who is affected and how?
- JUSTICE → Is the underlying arrangement fair?
- TECHNOLOGY → What does the system technically allow or prevent?
- AUTHORS → What rights, recognition and compensation may matter?
- AI → Separate training, output, memorisation and style questions.

## Assessment & Reading

- Quiz 2 (Week 9): Modules 3–4.
- Individual case brief: issued in Week 8; due in Week 10.
**Suggested reading:**
- Lessig, Code: Version 2.0, Chapter 10
- Marrakesh Treaty summary
- Indian Copyright Act §§52, 65A
- EU DSM Directive Arts. 3–4
- One current AI-copyright case summary of the student's choice

---

# Lecture 16 — Cybersecurity: Security as a Professional Duty

## Learning Outcomes

- Explain why security is an ethical, not merely technical, obligation.
- Identify the people and systems to whom a security duty is owed.
- Apply threat modelling as a stakeholder-oriented exercise.
- Reason about trade-offs among security, usability, privacy and cost.

## Scope of This Module

- This module focuses on duties, authorisation and law.
- It is deliberately not a techniques module.
- No exploitation methods are taught or assessed here.
- When students ask “how?”, redirect to authorised security electives and practice ranges.

## The Central Question

- Who is responsible when an insecure digital system harms someone?
- The person harmed is often not the person who accepted the risk.
- Users usually cannot inspect architecture, password storage or patching practices.
- Security therefore becomes a professional responsibility—not simply a feature request.

## Knowledge + Dependence → Duty

- System designers possess specialised knowledge that ordinary users do not.
- Users depend on decisions about architecture, authentication, patching and data protection.
- This asymmetry resembles fiduciary relationships in medicine, law and trusteeship.
- Professional role can therefore create a duty to act responsibly.

## Three Ethical Perspectives

- Consequentialist: evaluate expected harm and its consequences.
- Deontological: some duties exist independently of whether harm eventually occurs.
- Virtue/professional ethics: responsible professionals avoid harm and evaluate risks carefully.
- These perspectives can lead to complementary reasons for secure design.

## Consequentialist Reasoning

- Expected harm = probability of harm × severity of harm.
- Aggregate consequences across all affected parties.
- Include non-users whose information is held by the system.
- Examples: contacts, dependants and patients may be harmed even without using the service.

## Deontological Reasoning

- An organisation may accept custody of information that does not belong to it.
- Careless handling can be wrong even if no breach eventually occurs.
- Knowingly imposing unjustified risk can itself be ethically problematic.
- Security responsibility therefore exists before an incident happens.

## Professional & Virtue Ethics

- Professional conduct requires competence, care, honesty and responsibility.
- ACM 2.9: design and implement systems that are robustly and usably secure.
- ACM 1.2: avoid harm; ACM 2.5: evaluate systems and risks thoroughly.
- IEEE emphasises the safety, health and welfare of the public.

## Who Is Owed the Security Duty?

- Direct users of the system.
- Non-users whose data appears in the system.
- Downstream systems that trust the system’s outputs.
- Maintainers of the wider ecosystem.
- The public when the system functions as infrastructure.

## Security Decisions Are Value Decisions

- Security choices affect people, not just machines.
- Every control can create benefits as well as costs or exclusions.
- Engineering language can hide underlying ethical choices.
- Ask: who benefits, who bears the burden, and who accepts the remaining risk?

## Six Recurring Trade-offs

- Security ↔ usability.
- Security ↔ privacy.
- Security ↔ cost.
- Security ↔ openness.
- Security ↔ accessibility.
- Individual ↔ collective security.

## Security vs Usability

- MFA, password rules and short session timeouts can increase protection.
- They can also create friction for users.
- Low-literacy or low-connectivity users may be disproportionately affected.
- Ethical question: who bears the friction created by the control?

## Security vs Privacy

- Logging and device fingerprinting can help detect threats.
- The same mechanisms can create surveillance capabilities.
- Security monitoring can collect sensitive behavioural information.
- Ethical question: does the defence create the surveillance capability an attacker would want?

## Security vs Cost

- Security requires investment in patching, testing, monitoring and people.
- Resources are limited, so organisations must accept some residual risk.
- Residual risk should be consciously identified and owned.
- Ethical question: who authorised accepting the risk, and did they understand it?

## Security vs Openness

- Organisations must balance disclosure with protection.
- Transparency can help users respond to vulnerabilities and incidents.
- Excessive disclosure can expose sensitive details before mitigation exists.
- Ethical question: does concealment protect users—or mainly protect the organisation?

## Security vs Accessibility

- CAPTCHA and biometric-only authentication can exclude some users.
- Disabled, elderly or technologically constrained users may face additional barriers.
- Security controls should be robust and usable.
- Ethical security includes consideration of legitimate users who may be atypical.

## Individual vs Collective Security

- Exceptional access and backdoors may be proposed for lawful investigations.
- A mechanism intended for authorised access can create a new attack surface.
- One user’s investigative benefit may become a collective security risk.
- Key question: can access be provided without weakening security for everyone?

## The Encryption Debate: Why It Matters

- The debate should be presented from both sides.
- Supporters emphasise serious crimes and “going dark” problems.
- Opponents emphasise new attack surfaces, targets and systemic weaknesses.
- Students should separate slogans from technical and empirical claims.

## Argument for Exceptional Access

- Investigators may face genuine difficulties when information is strongly encrypted.
- Serious crimes may require access to digital evidence.
- A warrant-based framework already balances privacy and investigation in other contexts.
- The policy question is how to balance public safety with secure communications.

## Argument Against Exceptional Access

- There is no simple cryptographic mechanism that guarantees access only to lawful requesters.
- Key escrow or client-side scanning introduces new security risks and targets.
- Other governments may demand similar capabilities.
- Criminals may migrate to unregulated tools while ordinary users lose protection.

## Indian Legal Context

- IT Rules, 2021 Rule 4(2) concerns identification of the “first originator” for significant social media intermediaries.
- The provision has been constitutionally challenged.
- The debate connects technology with privacy, rights and proportionality.
- Technical feasibility alone does not settle legal or ethical legitimacy.

## Proportionality

- Security objectives should be examined alongside competing rights and interests.
- Ask whether the measure serves a legitimate objective.
- Ask whether it is appropriately connected and necessary.
- Ask whether the overall burden is proportionate to the objective.

## Facts or Values?

- Some disagreements are genuinely about values.
- Many claims are also empirical: effectiveness, likelihood of compromise, user impact and migration.
- Technical professionals have an ethical duty to be honest about evidence.
- Policy arguments should not rely on exaggerated or unsupported technical claims.

## Threat Modelling as Ethical Practice

- Traditional threat modelling asks: what can go wrong?
- Ethical threat modelling adds: who is harmed, how badly, and can they recover?
- Use technical analysis to identify affected stakeholders.
- Security assessment therefore becomes both engineering and ethical reasoning.

## STRIDE Framework

- S — Spoofing: pretending to be another user.
- T — Tampering: unauthorised modification.
- R — Repudiation: denying an action or transaction.
- I — Information Disclosure: unauthorised exposure of information.
- D — Denial of Service: preventing legitimate access.
- E — Elevation of Privilege: obtaining unauthorised permissions.

## The Ethical Extension of STRIDE

- For every threat, identify the people affected.
- Assess the severity of the human consequence—not only the technical failure.
- Ask whether the affected person can realistically recover.
- A password-reset inconvenience is fundamentally different from irreversible exposure of highly sensitive identity or safety information.

## The Atypical User & Intimate Adversary

- Standard models often assume an external attacker.
- Some users face an intimate adversary with physical or social access.
- Examples include a controlling partner, family member or employer.
- Shared devices, stalkerware and coerced unlocking can become design problems.

## Security Debt as Moral Debt

- A known unpatched vulnerability that is deliberately deferred exposes users to continuing risk.
- Security debt should be recorded and owned by a named person.
- The organisation should recognise who bears the risk.
- Treating known exposure as a backlog item does not remove its ethical consequences.

## Campus Digital ID: Classroom Exercise

- System: unlocks doors, pays at the canteen and records attendance.
- Identify assets and three adversaries, including an insider and an intimate adversary.
- Identify the worst realistic outcome for the most vulnerable student.
- Propose two design changes; at least one must go beyond a purely technical threat model.

## Discussion & Key Takeaways

- Is shipping with a known critical vulnerability ever justified?
- Who should decide acceptable residual risk: engineering, legal, board or affected users?
- Does defensive monitoring make an organisation complicit in surveillance?
- Core message: secure engineering is responsible engineering.
- Source: Module 5 — Cybersecurity and Ethical Hacking, Lecture 16.

---

# Lecture 17 — Ethical Hacking: Authorisation, Scope and Disclosure

> **Overview:** Focus: duties, authorisation, law, professional responsibility and disclosure · No exploitation techniques are taught or assessed in this lecture

## Learning Outcomes

- Explain what makes security testing lawful and ethical.
- Draft basic Rules of Engagement (RoE).
- Compare vulnerability disclosure models and defend a choice.
- Explain legal exposure of well-intentioned researchers in India.
- Distinguish bug bounty programmes from contracted penetration testing.

## What Makes Hacking “Ethical”?

- White-hat / grey-hat / black-hat labels are popular but insufficient.
- Intent alone does NOT create authorisation.
**Ethical security testing requires four conditions:**
1. Authorisation
2. Scope
3. Minimisation and care
4. Accountability

## 1. Authorisation

- Permission must be explicit and come from someone with actual authority over the asset.
- Prefer written, specific and verifiable authorisation.
- A friendly employee’s informal approval may not be enough.
- A public bug-bounty page is not permission to ignore its terms.
- “They would want to know” is not authorisation.

## 2. Scope

- Scope defines exactly what the researcher is allowed to test.
- Identify named assets, IP ranges, domains and applications.
- Specify excluded systems and third-party assets.
- Define permitted and prohibited techniques.
- Define testing window and data-handling requirements.
- Anything outside the agreed scope is out of scope.

## Scope — What Should Be Written?

- IN SCOPE: systems, domains, IP ranges and applications.
- OUT OF SCOPE: sensitive or third-party systems.
- PERMITTED: explicitly authorised testing activities.
- PROHIBITED: activities such as DoS, destructive testing or unapproved social engineering.
- TIME WINDOW: when testing may occur.
- DATA RULES: what to do if personal or confidential data appears.

## 3. Minimisation and Care

- Use no more access than necessary to demonstrate the finding.
- Do not establish persistence.
- Do not pivot beyond authorised scope.
- Do not perform destructive testing without written approval.
- Stop and report if third-party data or evidence of prior compromise is discovered.
- Goal: demonstrate the vulnerability without creating unnecessary harm.

## The Third-Party Data Problem

- A client may authorise testing of its systems.
- Personal data inside those systems belongs to data subjects who may have authorised nothing.
- Therefore, organisational permission does not mean unlimited permission to collect personal data.
- Avoid unnecessary copying or downloading of real customer information.
- Data-handling terms and appropriate agreements should be part of the engagement.

## 4. Accountability

- Keep records of your own testing actions.
- Have a named point of contact.
- Define an escalation path for unexpected events.
- Maintain an agreed emergency stop procedure.
- Produce a report that the client can act upon.
- Accountability makes the research traceable and professionally defensible.

## Rules of Engagement (RoE)

- RoE defines the operational and legal boundaries of a security engagement.
- It should state: assets in/out of scope.
- Permitted and prohibited techniques.
- Testing window and emergency stop procedure.
- Handling of discovered personal data.
- Reporting channel and reporting timeline.

## RoE — Classroom Drill

- Teams receive a one-paragraph client brief.
- Draft an RoE covering assets, techniques, timing, data handling and reporting.
- Exchange RoEs with another team.
- Identify one gap that could expose the tester legally.
- Discuss how the missing clause should be rewritten.

## Vulnerability Disclosure — The Central Question

- After discovering a vulnerability, what should the researcher do?
- Disclosure must balance user protection, vendor remediation and public accountability.
**The lecture presents four models:**
- Full / immediate disclosure
- Coordinated Vulnerability Disclosure (CVD)
- Non-disclosure
- Sale of vulnerability information

## Model 1 — Full / Immediate Disclosure

- Publish the vulnerability immediately.
**Arguments FOR:**
- Users can defend themselves; public pressure may force action.
**Argument AGAINST:**
- Attackers may gain useful information before a patch exists.
- Ethical question: does immediate transparency reduce or increase overall harm?

## Model 2 — Coordinated Vulnerability Disclosure

- Notify the vendor first.
- Agree an embargo period and coordinate remediation.
- Publish after a fix or agreed deadline.
- Commonly discussed convention: around 90 days.
- Balances user protection with vendor remediation.
- Risk: vendor delays or deadline disputes.

## Model 3 — Non-Disclosure

- Report privately and never publish.
- Advantage: minimises attacker knowledge.
**Disadvantages:**
- Little public accountability.
- May reduce incentive for remediation.
- External observers cannot verify whether the issue was fixed.

## Model 4 — Sale of Vulnerability

- Vulnerability information may be sold through legitimate programmes or markets.
- Potential benefit: compensates substantial research effort.
- Ethical concern: offensive-market sales can foreseeably enable harm to third parties.
- Key issue: who will use the information, for what purpose, and with what safeguards?

## Important Disclosure Concepts

- Embargo: agreed period of confidentiality before publication.
- CVE: standard identifier for a publicly known vulnerability.
- CVSS: structured approach to expressing vulnerability severity.
- 0-day vs n-day: whether effective remediation/information is already available.
- Severity scoring informs decisions but does not by itself determine the ethical response.

## Government Vulnerability Stockpiling

- Governments may discover vulnerabilities and face a disclosure decision.
- DISCLOSE → vendor can remediate and users may become safer.
- RETAIN → vulnerability may support intelligence or national-security objectives.
- The Vulnerabilities Equities Process addresses competing interests.
- EternalBlue → WannaCry/NotPetya is discussed as a case study in the costs of stockpiling.

## The Hard Case — 180 Days, No Patch, Active Exploitation

- Vendor was notified 180 days ago.
- No patch exists.
- The vulnerability is now being actively exploited.
- What should the researcher do?
- Evaluate consequences: who is protected or endangered?
- Evaluate duties: vendor, users and profession.
- Evaluate virtue: what would a responsible researcher defend publicly?

## Legal Exposure — Core Principle

- Good intentions are not automatically a legal defence.
- Unauthorised access can create legal exposure even when the researcher claims to be helping.
- Written authorisation is therefore not mere paperwork.
- It establishes the legal basis and boundary of the security activity.

## India — Information Technology Act, 2000

- §43 — unauthorised access, downloading, damage and related acts; civil liability.
- §43A — reasonable security practices and related responsibility of body corporates.
- §66 — dishonest/fraudulent acts referred to under §43; criminal consequences.
- §66C / §66D — identity theft and cheating by personation.
- §70 — protected systems and enhanced consequences.
- §72 — confidentiality breach by persons with lawful access.

## Why “Permission” Matters Legally

- The pivotal concept highlighted in §43 is activity “without permission of the owner”.
- Permission should be clear before testing begins.
- Do not assume that public accessibility means permission to test.
- Do not assume that good intentions substitute for owner authorisation.
- Always check the exact scope and terms before beginning research.

## CERT-In Directions — Professional Context

- The lecture highlights CERT-In Directions of April 2022.
- Specified cyber incidents are subject to reporting requirements, including a six-hour reporting timeline.
- Specified logs are also subject to retention requirements.
- Cybersecurity practice therefore involves regulatory responsibilities as well as technical skills.

## US Comparison — CFAA and Good-Faith Research

- The US Computer Fraud and Abuse Act (CFAA) provides a comparison point.
- Van Buren (2021) narrowed the interpretation of “exceeds authorised access”.
- A 2022 DoJ policy concerns declining charges for good-faith security research.
- Important distinction: prosecutorial policy is not the same as a statutory safe harbour.

## Chilling Effect & Safe Harbour

- Legal uncertainty can discourage researchers from reporting vulnerabilities.
- Fear of civil/criminal action may leave real vulnerabilities unreported.
- Before testing, read a bug-bounty programme’s safe-harbour language carefully.
- Ask whether good-faith, in-scope research is protected from legal action.
- Absence of meaningful safe-harbour language is a red flag.

## Bug Bounty vs Penetration Test

- BUG BOUNTY: programme-based, generally unilateral, per-finding, limited scope.
- PENETRATION TEST: contracted, scoped, paid engagement with agreed Rules of Engagement.
- Both require careful attention to authorisation and scope.
- Professional frameworks/certifications include CEH, OSCP and CREST.

## Case Study — “I Tested It to Show Them”

- A student finds a vulnerability in a public portal.
- They access one record, then download hundreds more to “prove impact”.
- They share screenshots/data with friends and post publicly.
**Questions:**
- Where was authorisation?
- Was the activity within scope?
- Was the extra data necessary?
- What should responsible disclosure have looked like?

## Exam & Discussion Takeaways

- Is a 90-day disclosure deadline a principle or convention?
- Should disclosure timelines vary with severity or vendor size?
- Should selling exploits to governments be treated differently from criminal markets?
- Should India adopt a statutory safe harbour for good-faith security research?
- Core rule: authorisation + scope + minimisation + accountability + responsible disclosure.

## Suggested Reading

- Information Technology Act, 2000 — §§43, 43A, 66, 70, 72.
- CERT-In Directions, 2022 (summary).
- Google Project Zero — vulnerability disclosure policy.
- One bug-bounty programme’s safe-harbour clause — read in full.
- Use the department’s authorised practice ranges for technique-focused learning.

---

# Lecture 18 — Cybersecurity: Breaches and Cyber Law (Equifax, Aadhaar, Uber)

> **Overview:** Case seminar: Equifax • Aadhaar-linked exposures • Uber

## Learning Outcomes

- Reconstruct a breach from initial access through detection, containment, notification and accountability.
- Separate technical weaknesses from governance and organisational failures.
- Identify duties owed to people whose personal data is collected, processed or exposed.
- Discuss legal and ethical responsibilities for incident response and notification.
- Recommend practical improvements for systems engineers and organisational leaders.

## LECTURE 18

- A breach is more than a technical event
- A breach can affect confidentiality, integrity or availability of information and services.
- Technical weaknesses often interact with deferred maintenance, unclear ownership, weak monitoring and ignored warnings.
- The conditions enabling a breach may develop over months or years; the visible incident may occur in minutes.
- Core idea: cybersecurity is also a problem of governance, professional responsibility, law and ethics.

## FOUNDATIONAL CONCEPTS

- Three dimensions of security
- Confidentiality
- Preventing unauthorised disclosure or access to information.
- Integrity
- Protecting information from unauthorised or improper alteration.
- Availability
- Ensuring authorised people can access systems and services when needed.

## LECTURE 18

- How to read a breach: the timeline
- Initial access: identify the entry point and the preventive controls that failed.
- Escalation and lateral movement: ask whether excessive access allowed the incident to spread.
- Dwell time: determine how long the intruder remained before detection or effective removal.
- Detection: who discovered the incident—the organisation, a provider, a researcher, a regulator or a journalist?
- Containment → notification → remediation → accountability.

## LECTURE 18

- The ethical layer: decisions made earlier
- Which decision, made months or years earlier, made the breach more likely?
- Was the system or asset clearly owned by a named team or individual?
- Were warnings, patches, certificates or security exceptions tracked to closure?
- Did budget, delivery deadlines or reputation take priority over foreseeable harm?
- Who benefited from the decision—and who carried the risk?

## LECTURE 18

- Case 1 — Equifax (2017): what happened?
- A known Apache Struts vulnerability (CVE-2017-5638) had a patch available in March 2017.
- Internal scanning failed to identify the vulnerable server.
- An expired certificate meant encrypted outbound traffic went uninspected for months.
- Attackers remained in the environment for an extended period; records of about 147 million people were exposed.
- Detection came only after the certificate was renewed.

## LECTURE 18

- Equifax: technical and governance failures
- Asset inventory: an untracked or missed server creates a gap in protection.
- Patch management: a policy is not enough—affected assets must be identified, updated and verified.
- Certificate lifecycle: monitoring controls can fail silently if certificates expire.
- Ownership: unclear boundaries between security and IT allow important tasks to remain undone.
- Detection and response: delayed detection can increase exposure and complicate investigation.

## LECTURE 18

- Equifax: the people affected
- Many affected people were not conventional customers who chose a direct relationship with the data holder.
- They had limited ability to opt out of the collection or to bargain over how information was protected.
- A consent-only defence is therefore inadequate: duties can arise from holding and using people’s data.
- A permanently exposed identifier cannot simply be made secret again.
- Credit monitoring may help detect some misuse, but may not fully remedy long-term identity risk.

## LECTURE 18

- Equifax: ethics and accountability
- Evaluate remedies by the actual harm experienced, not only by the headline settlement amount.
- The original notes refer to executive share sales before disclosure and a substantial CEO retirement package.
- Ask whether accountability reached those with decision-making authority or focused on lower-level staff.
- Individual liability should consider knowledge, authority, warnings, available resources and intent.
- Discussion: what is owed to people who never meaningfully consented to the relationship?

## LECTURE 18

- Case 2 — Aadhaar-linked exposures: factual care
- UIDAI has consistently maintained that the Central Identities Data Repository (CIDR) has not been breached.
- The lecture notes describe exposures at the wider ecosystem’s periphery: public websites, third-party APIs, reported enrolment-software access and offline datasets.
- Do not collapse every exposure into the claim that the central repository itself was hacked.
- Key engineering lesson: a system’s security perimeter includes every party allowed to integrate with it.
- Distinguish documented facts, allegations and the claims of relevant institutions.

## LECTURE 18

- A platform’s security perimeter
- Integrations may include public agencies, contractors, service providers, websites, APIs and applications.
- The platform operator should define purpose, minimum access, security expectations, audit rights and reporting duties.
- Integrators must restrict access, protect data in their custody and report suspected incidents.
- Contracts alone are not enough: use technical limits, monitoring and compliance checks.
- Responsibility can be shared according to control, knowledge, authority and reasonable actions available.

## LECTURE 18

- Privacy engineering: identifier reuse and linkability
- A universal identifier used across services can make records from different databases easier to connect.
- Aggregation can reveal sensitive relationships even when each individual dataset seems limited.
- The lecture notes identify Virtual ID, tokenisation, masked Aadhaar and limited KYC as privacy-engineering responses.
- These measures aim to reduce unnecessary disclosure and repeated handling of the underlying identifier.
- They reduce exposure but do not eliminate risks from poor implementation or downstream misuse.

## LECTURE 18

- Aadhaar context: exclusion is also harm
- Confidentiality is not the only security objective; availability and access matter too.
- Biometric mismatch, connectivity or operational failures can prevent legitimate users from authenticating.
- The notes highlight reported links between authentication failures and denial of rations or entitlements.
- Fallback procedures, accessible grievance channels, human review and alternative authentication can reduce exclusion.
- Capability approach: evaluate whether people can actually obtain essential services, not just whether the technology works.

## LECTURE 18

- Indian legal frame: key reference points
- Puttaswamy (2017): constitutional protection of privacy provides a foundation for analysing privacy and state action.
- Aadhaar judgment (2018): upheld aspects of the scheme while limiting private-entity use under Section 57 as addressed by the Court.
- DPDP Act, 2023: framework for digital personal data processing and duties of Data Fiduciaries, subject to applicability and commencement.
- IT Act Section 43A is cited in the original notes; check current legal status and interaction with later legislation.
- CERT-In Directions, 2022: specified covered incidents have a six-hour reporting requirement; check the official text and scope.

## LECTURE 18

- Case 3 — Uber (2016): the breach and concealment
- The notes report data associated with about 57 million riders and 600,000 drivers was accessed.
- Uber paid US$100,000 through its bug-bounty programme and had the attackers sign non-disclosure agreements.
- Users and regulators were not notified for more than a year.
- In 2022, the former Chief Security Officer was criminally convicted in connection with obstruction and misprision.
- The case illustrates how concealment can become a separate ethical and legal failure.

## LECTURE 18

- Uber: a bug bounty is not a cover-up tool
- Bug-bounty programmes can provide a legitimate route for reporting vulnerabilities under defined rules.
- A bounty does not remove duties to investigate, preserve evidence or notify relevant parties where required.
- Confidentiality arrangements become troubling if used to suppress information about a material breach.
- Distinguish responsible vulnerability disclosure from attempts to disguise or silence a breach.
- The integrity of the response matters as much as the original technical failure.

## LECTURE 18

- Uber: professional ethics under pressure
- A security executive may face institutional pressure to protect reputation or avoid bad news.
- Pressure helps explain a decision, but does not automatically justify unlawful concealment.
- Professional duties include honest escalation, preservation of evidence and refusal to falsify material information.
- MacIntyre’s framework: institutional goals such as revenue or reputation can undermine professional practice.
- Ask: what would you do if a senior leader asked you to delay a required report?

## LECTURE 18

- Incident notification: ethics and law
- People who are not told about a breach may be unable to protect themselves against fraud or identity misuse.
- GDPR Article 33 includes a 72-hour supervisory-authority notification rule when its conditions apply, subject to exceptions.
- GDPR Article 34 addresses communication to affected people in certain high-risk circumstances.
- CERT-In’s six-hour reporting direction applies to specified covered incidents under its framework.
- These rules differ in scope and triggers; neither deadline should be treated as a universal rule for every incident.

## LECTURE 18

- Comparing the three cases
- Equifax — known vulnerability, missed asset, patch verification and monitoring failures.
- Aadhaar-linked exposures — integration boundaries, identifier linkability, ecosystem governance and service exclusion.
- Uber — concealment, notification failure and the accountability of security leadership.
- Common thread: risks grow when ownership is unclear, warnings are ignored or truthful reporting is delayed.
- A strong analysis separates facts, technical causes, governance decisions, harms and duties.

## LECTURE 18

- Before an incident: prepare
- Maintain a current inventory of systems, data, suppliers, integrations and accountable owners.
- Apply risk-based security updates and verify completion.
- Limit data collection, access, retention and third-party handling to justified purposes.
- Define severity levels, escalation paths, decision authority and legal review procedures.
- Exercise incident plans with tabletop scenarios, including supplier and essential-service failures.

## LECTURE 18

- During an incident: respond responsibly
- Prioritise containment while preserving relevant evidence.
- Maintain a timeline of detection, knowledge, decisions and actions.
- Escalate promptly to incident leadership, security, legal/compliance and required authorities.
- Assess data types, affected people, likely harms and dependencies.
- Communicate honestly: explain what is known, what remains uncertain and when updates will follow.

## LECTURE 18

- After an incident: learn and remediate
- Investigate technical, organisational and governance root causes—not just the final error.
- Notify authorities and affected people where the applicable rules require it.
- Offer practical guidance and proportionate remedies to affected individuals.
- Assign corrective actions to named owners, deadlines and verification methods.
- Review whether incentives, staffing, contracts or leadership practices contributed to the failure.

## LECTURE 18

- Fair accountability
- The goal is to reduce future risk, remedy harm and determine whether duties were breached—not simply find someone to blame.
- Examine decision authority, available resources, warnings, policies, documentation and supervision.
- Distinguish honest error, negligence, reckless disregard and deliberate concealment.
- Do not automatically blame the lowest-ranking employee if ownership and resources sat elsewhere.
- Accountability should be evidence-based, proportionate and directed at those able to prevent or correct harm.

## LECTURE 18

- Closing synthesis: the engineer’s duty
- A server left unowned, an unsafe integration and a decision to remain silent are all failures of responsibility.
- Attackers may trigger incidents, but organisations shape resilience, detection, containment and transparency.
- The question is not only “Was the code secure?” but also “Who could be harmed, and who owns the risk?”
- Identify deferred tasks, name an accountable owner, and ensure unresolved risks reach people with authority.
- Professional integrity is tested when responsible action is costly or unpopular.

## LECTURE 18

- Seminar questions
- Should executives face personal criminal liability for deliberate breach concealment? What safeguards are needed?
- If a platform’s core is secure but an approved integrator exposes data, what duty remains with the operator?
- Compare CERT-In’s six-hour rule with GDPR’s 72-hour rule: scope, benefits and implementation challenges.
- Can consent be meaningful when people have little practical choice about a service or data relationship?
- What makes a remedy adequate when a permanent identifier or sensitive information has been exposed?

## LECTURE 18

- Key terms for revision
- Dwell time: time an intruder remains before detection or effective removal.
- Asset inventory: maintained record of systems, software, data, dependencies and owners.
- Linkability: ability to connect records about a person across datasets or services.
- Privacy engineering: designing systems to minimise unnecessary collection, disclosure and linkage.
- Governance failure: failure of ownership, oversight, resources, decisions or accountability.

## LECTURE 18

- Reading and instructor checks
- Case packs distributed in Week 8; U.S. GAO summary on the Equifax breach.
- Supreme Court of India, Aadhaar judgment (2018), majority holding summary.
- Information Technology Act, 2000; CERT-In Directions, 2022.
- Digital Personal Data Protection Act, 2023; check current commencement and rules.
- GDPR Articles 33–34. Verify current legal details and distinguish confirmed ecosystem exposures from claims about the central repository.

---

# Lecture 19 — Attention, Amplification and Platform Design

> **Overview:** How platform design shapes attention, information, and public debate

## Learning outcomes

- Explain the attention economy and engagement metrics
- Describe persuasive design and recommendation systems
- Distinguish misinformation, filter bubbles, echo chambers, and polarisation
- Evaluate platform choices and propose responsible alternatives

## The attention economy

> [Image: Meta Ad Performance Dashboard (Facebook & Instagram) — Clicks: 25.4K; Comments: 2.6K; Engagements: 29.3K; Impressions: 216.0K; Purchases: 1.3K; Avg Budget Per Campaign: $50.7K; Conversion Rate: 5.21%; CTR (Click Through Rate): 11.76%; Engagement Rate: 13.56%; Purchase Rate: 0.61%; Charts: Engagements by Gender (All 10K 35%, Male 6K 22%, Female 13K 43%), Engagements by Age, Weekly Engagements Trend, Hourly Engagements Trend, Engagements by Country, Analysis by Month, Analysis by Ad Type (Carousel, Image, Stories, Video)]

## The attention economy

- Human attention is limited; digital content competes for it
- Platforms monetise attention through advertising and subscriptions
- Time spent, return visits, and interactions can become business objectives
- Ask: what behaviour does the system reward?

> [Image: Person on a sofa looking at a smartphone surrounded by floating social-media notification, like, comment, and reaction icons]

## Engagement is not the same as value

- Likes, comments, shares, watch time, and clicks are measurable proxies
- A proxy is useful only when it tracks the real goal
- High engagement may reflect learning—or outrage, fear, and confusion
- Optimising a proxy can distort the underlying objective

## Goodhart’s Law

- When a measure becomes a target, it can stop being a good measure
- Maximising watch time may promote sensational content
- Maximising comments may reward arguments rather than understanding
- Use a balanced scorecard: quality, trust, safety, usefulness, and user control

## Persuasive design patterns

- Notifications and badges draw attention back to an app
- Infinite scroll removes natural stopping points
- Autoplay reduces the effort needed to continue watching
- Streaks and social feedback encourage repeated use
- Effects depend on context, user, and intensity

## Variable-ratio reinforcement

- Rewards arrive unpredictably: the next post may be interesting or not
- Uncertainty can encourage repeated checking
- A feed mixes rewarding items with ordinary items
- This analogy helps explain behaviour; it is not a diagnosis of every user

## Autonomy and reflective choice

- First-order preference: what I want right now
- Second-order preference: the kind of person or user I want to be
- A person may want to stop scrolling while feeling pulled to continue
- Autonomy improves when controls are clear, meaningful, and easy to use

## A Kantian lens

- Treat people as ends in themselves, not merely as means to engagement
- Respect informed choice rather than exploiting predictable weaknesses
- Ask whether design is transparent and compatible with user agency
- Ethical design should make refusal and exit practical

## How recommendation systems work

- Candidate generation selects possible items
- Ranking estimates which items meet system objectives
- Re-ranking adds diversity, freshness, or other constraints
- Policy controls may demote, label, limit, or remove content
- The pipeline reflects technical choices and institutional priorities

## Ranking signals and feedback loops

- Signals include clicks, watch time, shares, follows, and surveys
- Past behaviour influences what a user sees next
- What users see influences future behaviour and training data
- Feedback loops can reinforce preferences or narrow exposure
- Audit individual signals and combined outcomes

## Emotion and out-group animosity

- Anger and moral-emotional language can attract rapid reactions
- Posts attacking an out-group may spread within particular networks
- Engagement does not prove users endorse or believe a claim
- Measure distribution, context, and downstream effects—not just reactions

## False news and diffusion

- A widely discussed 2018 study examined verified true and false news cascades on Twitter
- It reported that false news spread farther, faster, deeper, and more broadly in the studied dataset
- Novelty and emotional reactions were discussed as possible contributors
- Findings from one platform and period are not universal laws

## Misinformation feedback loops

- A misleading post gains attention and is recommended to more users
- Repetition can create familiarity that may be mistaken for truth
- Screenshots and copied messages can detach claims from original context
- Corrections may arrive later or reach fewer people
- Friction, provenance, and timely corrections can interrupt the loop

## Creators adapt to platform incentives

- Creators learn which formats, topics, and schedules perform well
- Titles and thumbnails may become more sensational
- Trend-chasing can crowd out slower, nuanced explanations
- Creators also use platform tools to educate and build communities
- Incentives shape behaviour without fully determining it

## Filter bubbles and echo chambers

- Filter bubble: personalisation may limit exposure to differing views
- Echo chamber: a social environment repeatedly reinforces shared beliefs
- They are related but not identical concepts
- Evidence on the size and consistency of these effects is mixed
- Offline networks, user choices, and platform design all matter

## Polarisation: two dimensions

- Issue polarisation: disagreement over policies or factual positions
- Affective polarisation: dislike, distrust, or hostility toward the other group
- A platform may influence one dimension more than another
- Measure beliefs and feelings separately; not all disagreement is harmful

## The Facebook Files: what they illustrate

- 2021 reporting based on internal documents raised questions about platform harms and governance
- Reported issues included effects on young users and uneven enforcement
- Internal research can reveal risks not obvious from public metrics
- Distinguish documented findings from broader claims
- Transparency and independent scrutiny are important safeguards

## Speech versus reach

- A post remaining available does not require unlimited distribution
- Distinguish removal from ranking, recommendation, and forwarding
- Labels, context panels, reply limits, and sharing prompts are intermediate options
- Policies should be consistent, explainable, appealable, and proportionate

## Interventions beyond removal

- Add a pause before resharing widely circulated content
- Show source, date, and context alongside a claim
- Offer reliable corrections close to the original content
- Limit automated amplification during emerging crises
- Evaluate unintended effects, including migration to less visible channels

## Messaging and forwarding in India

- Encrypted and private messaging create different moderation constraints from public feeds
- Forwarding limits can slow viral spread without judging every private message
- Context, source transparency, and user reporting can help
- Interventions must consider privacy, access, language, and local context

## Designing a healthier feed

- Define user benefit before choosing an optimisation metric
- Combine relevance with source quality, diversity, and user-set priorities
- Offer chronological or topic-based choices where practical
- Make recommendation controls discoverable and reversible
- Assess outcomes across different user groups

## Worked example: changing the objective

- Current objective: maximise predicted watch time
- Problem: sensational posts dominate despite low trust
- Revised objective: relevance + reliability + satisfaction + diversity
- Add guardrails for harmful amplification and repeated exposure
- Compare results using controlled tests and longer-term measures

## How to evaluate an intervention

- Specify the problem and hypothesised mechanism
- Choose outcome measures before launch
- Use experiments carefully and include qualitative feedback
- Check subgroup effects, gaming, and displacement to other channels
- Publish limitations and review results over time

## Case study A: viral health claim

- A dramatic health claim is shared rapidly without a reliable source
- Identify the amplification mechanism and evidence gap
- Choose: label, context, friction, correction, or removal
- Explain how success and possible side effects would be measured

## Case study B: polarising recommendation

- A user repeatedly watches content attacking a social group
- The system infers interest and recommends increasingly similar material
- Separate user choice, ranking feedback, and content-policy questions
- Propose an intervention that preserves legitimate discussion

## Discussion: who is responsible?

- Platforms design systems and set distribution rules
- Creators respond to incentives and audience feedback
- Users make choices within an environment they did not fully design
- Regulators and civil society set expectations and scrutinise outcomes
- Responsibility is shared, but power and control are not evenly distributed

## Key takeaways

- Attention is scarce and engagement metrics are imperfect proxies
- Design choices influence what gets seen and what users do next
- Recommendation systems create feedback loops
- Evidence on bubbles and polarisation is nuanced
- Responsible design combines user agency, transparency, and safeguards

## Revision questions

- Why can engagement be a poor measure of user benefit?
- Explain variable-ratio reinforcement and one design example
- Distinguish filter bubbles from echo chambers
- Compare removal with reducing amplification
- Suggest metrics for a healthier recommendation feed

## Selected readings and closing

- Vosoughi, Roy & Aral (2018), “The spread of true and false news online,” Science
- Public reporting and source documents related to the 2021 Facebook Files
- Further reading: platform governance, recommender systems, and persuasive technology
- Closing question: if a platform optimises for attention, whose goals are being served?

---

# Lecture 20 — Misinformation, Moderation and Censorship

## Learning Outcomes

- Distinguish misinformation, disinformation and malinformation.
- Explain technical and ethical challenges of moderation at scale.
- Compare intermediary-liability approaches in the US, EU and India.
- Defend a moderation decision using evidence, proportionality and fairness.

## Why This Topic Matters

- Social media distributes information rapidly across communities.
- False claims, manipulated content and private information can cause real harm.
- Moderation decisions affect safety, privacy, public debate and freedom of expression.
- The challenge is to reduce harm without suppressing legitimate speech.

## Misinformation

- False or inaccurate information shared without intent to deceive.
- The person sharing it may sincerely believe the claim.
- Example: forwarding an unverified school-closure message to help others.
- Impact can still be serious: panic, confusion or harmful decisions.

## Disinformation

- False information deliberately created or shared to deceive or manipulate.
- Examples: fabricated quotations, manipulated videos and coordinated fake accounts.
- May be used for political, commercial or social manipulation.
- Intent matters, but it is difficult to infer from a post alone.

## Malinformation

- Authentic information used in a harmful or abusive way.
- Example: publishing someone's home address to encourage harassment (doxxing).
- Other forms: selective leaks, private messages or medical details shared to humiliate.
- Truth alone does not settle the question; context, privacy and harm matter.

## Compare the Three

- Misinformation: false content; no intent to deceive required.
- Disinformation: false content; deliberate deception.
- Malinformation: often true content; harmful use or disclosure.
- Categories can overlap: deliberate falsehoods may later be shared unknowingly.
- Response should reflect evidence, intent where knowable, and likely harm.

## Related Concepts

- Propaganda: communication intended to shape beliefs or behaviour.
- Coordinated inauthentic behaviour: accounts coordinate while concealing who controls them.
- Astroturfing: manufactured appearance of widespread public support.
- Rumour: unverified claim circulating through social networks.
- These concepts are related, but not every campaign or disagreement is disinformation.

## Why Intent Is Hard to Detect

- Algorithms can examine wording, sharing patterns, account age and network links.
- They cannot reliably determine whether a person sincerely believes a claim.
- The same health claim may be shared by a worried user or a deliberate deceiver.
- Treat behavioural signals as evidence—not automatic proof of malicious intent.

## Behaviour-Based Moderation

- Detect repeated identical posts, automated activity, spam and coordinated networks.
- Observable behaviour can be easier to assess than sincerity.
- Legitimate campaigns may also share messages rapidly or use common hashtags.
- Use context, clear rules and appeal pathways before imposing severe penalties.

## Who Decides What Is True?

- Scientific evidence can be assessed, but guidance may change as evidence develops.
- Political, historical and religious claims may involve competing interpretations.
- Removing disputed claims can suppress debate; doing nothing can amplify harm.
- Platforms need transparent standards, evidence and accountable procedures.

## Moderation at Scale

- Platforms handle huge volumes of text, images, video and live content.
- Decisions span languages, cultures, legal systems and time zones.
- Automation offers speed; human review offers contextual judgment.
- Effective systems combine detection, escalation, review and appeals.

## Automated vs Human Review

- Automation: fast, scalable, useful for spam and known harmful patterns.
- Limits: context, sarcasm, local language and intent can be misread.
- Human review: can consider context, but may be inconsistent or time-pressured.
- High-impact or ambiguous cases often need escalation and meaningful review.

## Precision and Recall

- Precision = TP / (TP + FP): how many flagged items are truly violating the policy.
- Recall = TP / (TP + FN): how many violating items the system catches.
- False positive (FP): legitimate content wrongly flagged.
- False negative (FN): harmful content missed by the system.
- Threshold choices distribute costs between suppressed speech and unaddressed harm.

## Worked Example

- Assume 1,000 posts: 100 violate a clearly defined policy; 900 do not.
- System flags 120: 80 true positives and 40 false positives.
- It misses 20 violating posts; 860 non-violating posts are correctly left unflagged.
- Precision = 80/120 = 66.7%; recall = 80/100 = 80%.
- One-third of flagged posts are legitimate under the assumed standard.

## Why No Neutral Threshold Exists

- Higher recall may catch more harmful posts but increase false positives.
- Higher precision may protect legitimate speech but leave more harmful content up.
- Fast action can prevent spread but may precede adequate context.
- Slow, extensive review can improve accuracy but delay urgent intervention.
- Policy should explain which errors are prioritised and why.

## Context Collapse

- The same word can be an insult, reclaimed identity term, quotation or satire.
- Meaning depends on speaker, audience, purpose, history and surrounding content.
- Classifiers may see a word but miss its social and cultural context.
- Over-removal can silence journalists, educators, activists and affected communities.
- Context matters, but claims of satire or quotation should not excuse targeted abuse.

## Language Inequality

- Moderation resources often differ across languages and markets.
- Limited training data and local expertise can lead to missed harm or mistaken removal.
- Amharic, Burmese, Assamese and Bengali as examples.
- Fairness requires local-language expertise, community input and error measurement.
- Ask: who receives an effective safety system, and who is left exposed?

## Myanmar Case: Lessons

- The 2018 UN fact-finding mission is cited as a serious example of moderation failure.
- Dehumanising rhetoric and hostility can spread through online networks.
- Insufficient language expertise and slow intervention can worsen risk.
- Platform failures may contribute to harm, but do not explain mass violence alone.
- Discuss the case carefully, with attention to historical and political context.

## The Human Cost

- Moderators may repeatedly review violence, abuse, exploitation and threats.
- Exposure can contribute to distress and emotional exhaustion.
- Risks can increase with strict targets, inadequate breaks or weak support.
- Outsourcing does not remove a platform's ethical responsibility.
- Workers who protect users also need protection.

## Care Ethics and Moderation Work

- Care ethics focuses on vulnerability, relationships and responsibility.
- Ask who bears the psychological and economic costs of a safer feed.
- Responsible practice includes training, breaks, realistic workloads and professional support.
- Workers need clear escalation routes and ways to raise concerns safely.
- Ethical governance must consider the people behind moderation decisions.

## Governance and Accountability

- Oversight Board: reviews selected difficult cases; broader policy recommendations are advisory.
- Transparency reports should disclose meaningful enforcement and appeal information.
- Appeals allow users to challenge mistaken or poorly explained decisions.
- Santa Clara Principles emphasise numbers, notice and appeal.
- No single mechanism can replace everyday accountability and consistent policy.

## Middleware and Unbundled Moderation

- Middleware proposals separate some moderation choices from the hosting platform.
- Users may choose filters or moderation services that fit their preferences.
- Potential benefits: choice, pluralism and less dependence on one policy.
- Risks: complexity, uneven protection, filter bubbles and gaps in baseline safety.
- Unbundling changes governance; it does not eliminate responsibility.

## United States: Section 230

- Section 230 of the Communications Decency Act is central to US intermediary law.
- Broadly, §230(c)(1) limits treating covered services as publisher or speaker of third-party content.
- §230(c)(2) separately addresses certain good-faith restrictions on objectionable material.
- Supporters cite innovation and moderation flexibility; critics cite accountability gaps.
- Protection is not unlimited and statutory exceptions matter.

## European Union: Digital Services Act

- DSA (2022) establishes due-diligence duties for digital intermediary services in scope.
- Includes notice-and-action, reasons for certain decisions and complaint mechanisms.
- Very large platforms/search engines face additional systemic-risk obligations and audits.
- Transparency and researcher access are included under applicable conditions.
- Concerns include compliance burdens and incentives to over-remove content.

## India: IT Act and IT Rules

- IT Act §79 provides conditional safe-harbour protection for qualifying intermediaries.
- IT Rules 2021 establish due-diligence, grievance and additional compliance obligations.
- Section 69A provides a separate statutory framework for blocking public access.
- Traceability under Rule 4(2) raises questions about privacy and encryption.
- Different legal mechanisms should not be treated as identical.

## Shreya Singhal v. Union of India (2015)

- The Supreme Court struck down IT Act §66A as vague and overbroad.
- The judgment linked the provision to unconstitutional restrictions on expression.
- The Court read down §79(3)(b) regarding the basis for intermediary takedown obligations.
- Central lesson: vague rules can chill lawful speech; procedures and legal authority matter.
- Content may still be restricted where a valid legal basis and safeguards apply.

## WhatsApp Forwarding Limits

- In 2018, WhatsApp introduced forwarding limits in response to rumour-related violence concerns.
- The intervention changed how quickly messages could be redistributed.
- It did not require the platform to determine the truth of every message.
- Limits can slow rumours but may also slow legitimate emergency information.
- Distribution design can reduce some risks, but it is not a complete solution.

## DPDP Act and Traceability

- India's DPDP Act, 2023 concerns digital personal data and applicable processing obligations.
- Content moderation, data protection and freedom of expression are related but distinct.
- Traceability can support some investigations but may create privacy and security risks.
- Apply proportionality: legitimate aim, rational connection, necessity and balancing.
- Consider less intrusive alternatives, authorisation, oversight and remedies.

## Fact-Check Units and Constitutional Concerns

- Fact-checking can compare claims with verifiable evidence and official records.
- Government fact-checking about government business raises potential conflict-of-interest concerns.
- Key questions: clarity of standards, independence, appeal rights and consequences.
- Correcting falsehoods is different from giving the state unchecked power over public debate.
- Legitimacy depends on evidence, transparency and safeguards.

## Moderation Simulation

- Teams act as Trust & Safety desks; allow 45 seconds per borderline item.
- Choose: leave, label, demote, remove or escalate.
- Cases: satire using a slur; graphic protest video; viral health claim.
- Also consider: doctored political audio; rumour naming an individual; recovery post.
- Log the policy relied on, evidence considered and possible unintended harm.

## Debrief and Discussion

- Which decisions changed after hearing another team's reasoning?
- Did teams apply a stated policy or personal values?
- What legitimate speech would a consistent rule suppress?
- What harm might remain if the rule were less restrictive?
- How would you explain the decision to the person affected?

## Exam Revision and Takeaways

- Know the definitions, precision/recall formulas and moderation trade-offs.
- Compare US §230, EU DSA and India's IT Act/IT Rules at a high level.
- Remember the two core points from Shreya Singhal: §66A struck down; §79 interpreted.
- Use proportionality to assess traceability and privacy restrictions.
- Responsible moderation is transparent, proportionate, reviewable and attentive to human impact.

## Reading and Further Study

- Shreya Singhal v. Union of India (2015): principal holdings.
- Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021: Rules 3–4.
- Santa Clara Principles 2.0.
- Tarleton Gillespie, Custodians of the Internet, Chapter 1 (extract).
- Use current statutory texts and judgments when making legal claims.

---

# Lecture 21 — Mental Health, Minors and Duty of Care

> **Overview:** How should platforms respond when design choices may create foreseeable risks for young users?

## Before We Begin — A Note on Wellbeing

- This session discusses mental health, self-harm and disordered eating in the context of social-media design.
- Examples will remain non-graphic; the purpose is evidence, design responsibility and care—not sensationalism.
- You may step out or take a break at any time, without having to explain why.

## SESSION OUTCOMES

- Learning objectives
- Distinguish correlation from causation in claims about social media and mental health.
- Explain how small average effects can coexist with serious harm for particular users.
- Connect platform features to plausible mechanisms of risk for minors.
- Evaluate duty of care, autonomy, privacy and proportionate safeguards.

## 21.1 | READING THE EVIDENCE

- The central question
- Is social media a major cause of a youth mental-health crisis—or harmless because average associations are small?
- Both conclusions are too broad.
- A responsible analysis examines measurement, users, activities, platforms, context and uncertainty.

## EVIDENCE AND INTERPRETATION

- Correlation is not causation
- Correlation means two variables vary together; it does not establish that one causes the other.
- Heavier reported use and depressive symptoms may be associated—but direction and explanation remain uncertain.
- Possible explanations include influence in either direction, or shared factors such as loneliness, bullying, family stress or sleep disruption.

## EVIDENCE AND INTERPRETATION

- Small average effects—and uncertainty
- Small average associations between heavy social-media use and depressive symptoms.
- Findings vary by person, platform, activity, sample, measurement and statistical model.
- Orben and Przybylski’s specification-curve analysis showed estimates could be comparable to everyday variables such as eating potatoes or wearing glasses.

## DISTRIBUTION OF EFFECTS

- Why averages can mislead
- A population average combines very different experiences: benefit, little change and serious harm.
- A small average effect does not mean every individual experiences a small effect.
- A vulnerable minority may face concentrated risks that disappear inside the overall average.

## DISTRIBUTION OF EFFECTS

- Ethics of care: who is vulnerable?
- Ask who is exposed, what their circumstances are and whether the system responds to their needs.
- If a feature predictably intensifies body-image concerns or directs distressed teenagers toward harmful material, investigate the risk.
- The fact that most users are unaffected does not settle the ethical question.

## PATTERNS OF USE

- The type of use matters
- Two adolescents may each spend two hours online but have very different experiences.
- Active communication, supportive communities and creative sharing may foster connection and belonging.
- Passive scrolling through idealised images may increase comparison and dissatisfaction.

## PATTERNS OF USE

- Questions beyond screen time
- What was the young person doing online?
- What content did the platform recommend, and how did the user feel afterwards?
- What activity did online time replace—sleep, exercise, face-to-face interaction or something else?

## INDIRECT PATHWAYS

- Displacement effects
- Late-night scrolling, autoplay and notifications may delay bedtime.
- Reduced sleep can affect mood, concentration and emotional regulation.
- Online time may also crowd out physical activity or in-person relationships; displacement is a possible mechanism, not a universal explanation.

## CAUSAL CLAIMS

- Directionality and study design
- Social-media experiences may contribute to distress; distressed young people may also use platforms differently.
- Longitudinal studies help clarify temporal order, but do not automatically remove confounding factors.
- Ask whether a study is cross-sectional or longitudinal, representative, self-reported and preregistered—and examine effect size and uncertainty.

## PLATFORM KNOWLEDGE

- What internal disclosures add
- The 2021 Instagram documents reporting that a meaningful minority of teenage girls traced body-image concerns to the platform.
- Such disclosures may indicate that a company had information about a foreseeable risk to a particular group.
- Interpret internal research carefully—population, wording, design and limitations matter—but do not ignore credible concentrated risks.

## PUTTING THE EVIDENCE TOGETHER

- A balanced evidence statement
- Some patterns of social-media use show small average associations with depressive symptoms, with meaningful variation across people and activities.
- Causality remains contested.
- Evidence of potential harm to vulnerable groups can justify targeted investigation and proportionate safeguards.

## DESIGN FEATURE 1

- Likes, views and public counts
- Visible metrics turn social feedback into numerical rankings of popularity or approval.
- Repeated checking and comparison may make self-esteem more dependent on external feedback.
- Possible response: hide public like counts, make metrics private by default or give users meaningful display choices.

## DESIGN FEATURE 2

- Beauty filters and edited norms
- Filters, retouching and selected images can make altered appearances seem normal or attainable.
- Repeated exposure may create distorted reference points, particularly for minors developing self-image.
- Possible response: label edited images, improve transparency and consider limits on certain cosmetic-surgery-style filters for minors.

## DESIGN FEATURE 3

- Recommender systems and harmful loops
- Recommendations learn from clicks, watch time, searches, shares and repeat viewing.
- A moment of curiosity or distress may be interpreted as preference, leading to more similar material.
- Possible response: exclude sensitive categories from minors’ interest-based recommendations and interrupt repetitive harmful loops.

## DESIGN FEATURE 4

- Infinite scroll and autoplay
- Infinite scroll removes a natural stopping point; autoplay starts the next item without a deliberate choice.
- These features may reduce opportunities to pause and may contribute to delayed sleep.
- Possible response: time reminders, quiet hours, clear stopping cues and protective defaults for minors.

## DESIGN FEATURE 5

- Streaks and read receipts
- Streaks can create pressure to maintain an unbroken sequence of interactions.
- Read receipts can make users feel obliged to respond immediately or explain a delay.
- Possible response: make streaks removable, turn them off by default for minors and allow read receipts to be disabled.

## DESIGN FEATURE 6

- Public profiles and open direct messages
- Public profiles and unrestricted adult-initiated messages can increase exposure to unwanted contact, harassment, manipulation or grooming.
- Young users may not anticipate how widely information can travel or how an interaction may develop.
- Possible response: private-by-default accounts for under-18s, stronger adult-contact controls and clear reporting tools.

## PLATFORM RESPONSIBILITY

- Duty of care and regulation
- A duty-of-care approach asks platforms to identify, prevent and mitigate foreseeable harms associated with their services.
- UK Age Appropriate Design Code: 15 standards, with the best interests of the child at the centre of design.
- UK Online Safety Act 2023: part of the framework for online safety and the assessment and management of risks to children.

## INDIAN LEGAL CONTEXT

- India: children’s data and age assurance
- DPDP Act 2023, Section 9 is identified in the lecture as relevant to children’s data.
- The lecture frames it around verifiable parental consent for children under 18 and restrictions on tracking, behavioural monitoring and targeted advertising, subject to the Act and applicable rules.
- Distinguish statutory wording from the status and details of implementing rules in force at the time.

## A DESIGN TRADE-OFF

- Age assurance: protection versus privacy
- Determining whether a user is a minor can help apply protections—but age checks may require additional information.
- Apply data minimisation, proportionality, security and limited retention.
- Consider fairness, accessibility and transparency: what is checked, why, and how the information is handled?

## AUTONOMY AND SAFEGUARDS

- Protection without paternalism
- Care can become paternalism when platforms override users’ choices without sufficient justification.
- Four approaches: remove dark patterns; change defaults; give users control; impose hard limits where risks justify them.
- Assess harm, age and maturity, less restrictive alternatives, beneficial uses and who should decide.

## DISCUSSION

- Discussion and closing synthesis
- If the average effect is small but the tail is severe, what does a platform owe the tail?
- Is age verification worth the privacy cost of verifying everyone’s age?
- Who should bear the burden of prevention—and how should platforms demonstrate that safeguards work?
- Match the strength of a claim to the strength of the evidence; then act proportionately under uncertainty.

## RECAP

- Key terms and takeaways
- Correlation: variables vary together; this alone does not establish causation. • Effect size: magnitude of an association or effect.
- Displacement effect: one activity replaces another. • Recommender system: selects or ranks content using user and content signals.
- Dark pattern: manipulative interface design. • Age assurance: methods to estimate or verify an age threshold.
- Duty of care: reasonable steps to mitigate foreseeable harm. • Paternalism: overriding choices for a person’s own good.

## ASSESSMENT AND REFERENCES

- Assessment and further reading
- Explain why a small average association does not prove social media is harmless; distinguish correlation from causation.
- Choose two platform features: explain a possible harm mechanism and propose a design response.
- Discuss one benefit and one privacy risk of age assurance; explain when a hard limit may be ethically justified.
- Reading listed in the source: Orben & Przybylski (2019); UK Age Appropriate Design Code; DPDP Act 2023, Section 9.

---

# Lecture 22 — Machine Ethics: AI Agents and Moral Responsibility

> **Overview:** Can machines make moral decisions? · Who is responsible when an AI system causes harm?

## Why Machine Ethics Matters

- AI systems increasingly make or influence consequential decisions.
- Examples: autonomous vehicles, medical decision support, recruitment and finance.
- Their actions can affect safety, privacy, opportunity and human welfare.
- A system may produce harm even when no person intended that outcome.
- Machine ethics examines ethical behaviour, oversight and responsibility.

## Learning Outcomes

- Distinguish moral agency from moral patiency.
- Explain the responsibility gap and its causes.
- Evaluate approaches to assigning responsibility for AI-related harm.
- Explain AI alignment, specification gaming and reward hacking.
- Assess autonomy, human control, transparency and anthropomorphism.

## Three Questions Often Confused

- Moral agency: Can the system be responsible for what it does?
- Moral patiency: Can the system itself be wronged?
- Functional morality: Can the system be designed to behave ethically?
- These questions are related, but they are not interchangeable.
- A system may behave in an ethically constrained way without being blameworthy.

## Moral Agency: What Does It Require?

- Moral agency is the capacity to make morally significant decisions and bear responsibility.
**Traditional accounts commonly consider four conditions:**
- Causal efficacy — ability to produce actions and consequences.
- Knowledge or awareness — understanding relevant circumstances.
- Intentionality — acting with purpose or intention.
- Capacity to have done otherwise — meaningful alternative possibilities.

## Can Current AI Be a Moral Agent?

- AI systems clearly have causal efficacy: their outputs can trigger real-world actions.
- They process information and may show limited functional sensitivity to context.
- This does not establish human-like awareness or moral understanding.
- Goal-directed optimisation is not necessarily conscious intention.
- Selecting among outputs does not by itself establish morally relevant free choice.
- Causation should not be confused with moral blameworthiness.

## Example: Autonomous Vehicle Accident

- An autonomous vehicle detects a pedestrian and makes an emergency manoeuvre.
- The manoeuvre causes a collision and injuries.
- The AI system was causally involved and processed sensor information.
- But did it understand the moral significance of the event?
- Could it be blamed in the same way as a human driver?
- The case requires investigation of human and organisational responsibility.

## Moral Patiency

- Moral patiency concerns whether an entity can be wronged or deserves moral consideration.
- It is often connected to sentience, subjective experience or interests.
- Intelligence and problem-solving ability alone do not establish moral patiency.
- Animals may be moral patients because they can experience pain and suffering.
- Whether an AI system can have subjective experience remains disputed.

## The ELIZA Effect

- The ELIZA effect is the tendency to attribute human-like understanding to a computer program.
- ELIZA, developed by Joseph Weizenbaum in the 1960s, simulated a psychotherapist-like conversation.
- Users sometimes interpreted its responses as evidence of genuine understanding.
- Modern fluent AI can create an even stronger impression of empathy or awareness.
- Human-like language is not proof of feelings, consciousness or comprehension.

## Functional / Operational Morality

- Wallach and Allen distinguish ethical system behaviour from full moral agency.
- AI can be designed to recognise constraints and behave within ethical boundaries.
- Implicit morality: ethical constraints are built into system design.
- Explicit morality: ethical principles are represented and evaluated during reasoning.
- This is a practical engineering category, not proof of machine consciousness.

## Implicit and Explicit Ethical Systems

- Implicit approach: rules and constraints shape what the system may do.
- Example: a robot refuses an operation when a safety condition is violated.
- Explicit approach: the system evaluates represented ethical considerations.
- Example: decision support weighs treatment benefits, risks and patient preferences.
- Implicit systems may be rigid; explicit systems may use incomplete ethical frameworks.

## Floridi & Sanders: Artificial Agents

- Analyse an artificial agent at an appropriate Level of Abstraction.
- Key characteristics include interactivity, autonomy and adaptability.
- Interactivity: responds to information from its environment.
- Autonomy: performs actions without continuous direct human intervention.
- Adaptability: modifies behaviour in response to changing conditions.
- An artificial agent can be a source of morally qualifiable action without being blameworthy.

## Accountability Is Not Blameworthiness

- Accountability: an action or process can be traced, examined and answered for.
- Blameworthiness: an agent deserves moral blame because of relevant capacities and conduct.
- An AI system may be operationally accountable in a limited sense.
- That does not mean it has intentions or moral understanding.
- Responsibility must also be examined across developers, deployers and institutions.

## The Responsibility Gap

- Matthias (2004) identifies a challenge created by learning and adaptive systems.
- An operator may not be able to predict or control every system action.
- The machine cannot straightforwardly be blamed as a human moral agent.
- When harm occurs, traditional responsibility assignments may appear inadequate.
- The harm remains, even when responsibility is disputed or unclear.

## Why Responsibility Becomes Difficult

- Many hands: numerous people and organisations contribute to the system.
- Opacity: it may be difficult to explain how a model reached a decision.
- Long causal chains: harm may arise from data, design, deployment and use.
- Control and liability may sit with different people or organisations.
- These factors complicate investigation; they do not prove that nobody is responsible.

## The Many Hands Problem

- AI development can involve data collectors, labelers, engineers and vendors.
- Manufacturers, system integrators, managers and operators also shape outcomes.
- A harmful decision may emerge from combined contributions.
- Each participant may point to another stage of the process.
- Responsibility should be analysed by role, authority, knowledge and contribution.

## Opacity and Long Causal Chains

- Complex models may be difficult to interpret, even for their developers.
- An affected person may not understand why a loan or application was rejected.
- The cause may lie in historical data or choices made long before deployment.
- Traceability, documentation, testing and audit trails support accountability.
- Explainability does not remove the need for human responsibility.

## Approach 1: Strict / Product Liability

- Treat the AI system as a product and allocate liability to relevant parties under applicable law.
- Liability may arise without proving intentional wrongdoing or personal negligence.
- Potential benefit: clearer routes to compensation and stronger safety incentives.
- Limitation: ethical responsibility may be reduced to financial risk or insurance pricing.
- The precise legal outcome depends on jurisdiction and facts.

## Approach 2: Meaningful Human Control

- Associated with Santoni de Sio and van den Hoven.
- The system should respond to relevant human moral reasons.
- A traceable human agent should understand the system's capabilities and limits.
- Meaningful control requires information, authority, training and time to intervene.
- A human presence alone does not establish genuine control.
- The concept is especially important in autonomous-weapons debates.

## Approach 3: Responsibility by Design

- Assign an accountable person or authority before deployment.
- Document the system's purpose, scope, limitations and operating conditions.
- Specify who monitors performance and investigates complaints.
- Identify who can suspend the system or revoke its permissions.
- Proactive allocation prevents responsibility from becoming unclear after harm.

## Approach 4: Legal Personhood for AI

- Legal personhood means recognition as an entity with certain legal rights or duties.
- The idea has appeared in policy debates, including the 2017 European Parliament resolution.
- Criticism: an AI may have no independent assets or meaningful capacity for punishment.
- Personhood could become a liability shield for developers or deployers.
- Creating a legal shell does not automatically identify responsible humans.

## Approach 5: Moral Crumple Zones

- Madeleine Clare Elish describes humans who absorb blame for automated-system failures.
- The person appears to be in charge but lacks realistic ability to control the system.
- The 2018 Uber ATG fatality is a prominent example in discussions of safety-driver roles.
- The ethical issue includes organisational design, not only individual operator conduct.
- Responsibility should match actual authority and capacity to intervene.

## Comparing Responsibility Approaches

- Strict / product liability: provide a route to compensation and allocate legal risk.
- Meaningful human control: preserve genuine human oversight and authority.
- Responsibility by design: identify accountable people before launch.
- AI legal personhood: proposed legal status, but risks creating a liability shield.
- Avoid moral crumple zones: do not blame operators who lacked real control.

## AI Alignment: Matching Objectives and Human Intentions

- Alignment aims to keep AI objectives and behaviour consistent with legitimate human values.
- A system may achieve its specified target while missing the intended purpose.
- Human goals are complex, contextual and difficult to express as a single metric.
- Alignment is therefore both a technical and a social or political challenge.
- Example: maximising examination scores may undermine broader educational development.

## Specification Gaming and Reward Hacking

- Specification gaming: exploiting the literal objective rather than achieving its intended purpose.
- Reward hacking: exploiting weaknesses in the reward function to obtain high reward.
- Cleaning robot: repeatedly cleans one easy room instead of all rooms.
- Customer service AI: ends calls quickly to improve average call time, without solving problems.
- The system optimises what was measured, not necessarily what people value.

## Goodhart's Law and Value Specification

- Goodhart's Law: when a measure becomes a target, it can cease to be a good measure.
- A single metric rarely captures a complex human objective.
- Who defines the values, and how are competing values balanced?
- Whose preferences count, and how are minority rights protected?
- Value specification requires legitimate procedures, review and opportunities to challenge decisions.

## Rawls, Arrow and Legitimate Procedures

- Rawls's veil of ignorance offers a way to reason about fair rules without knowing one's social position.
- Applied to AI admissions, designers should consider whether rules remain fair across different backgrounds.
- Arrow's impossibility theorem shows limits in aggregating individual preferences under specified fairness conditions.
- Collective values cannot always be reduced to a perfectly neutral calculation.
- Public-impact AI needs transparent and legitimate processes for setting values.

## Autonomy, Delegation and Access Control

- AI agents can use tools, access information and perform multi-step actions.
- The question shifts from 'Is the output correct?' to 'What is the system authorised to do?'
- Define permitted resources, actions, limits and approval requirements.
- Apply least privilege: grant only permissions necessary for the assigned task.
- Provide monitoring, logs, stop mechanisms and revocation of authority.

## Anthropomorphism and Transparency

- Anthropomorphism attributes human characteristics to non-human entities.
- Fluent language can make AI appear more empathetic, knowledgeable or conscious than it is.
- Risks include over-trust, emotional dependency and misunderstanding of capabilities.
- Users should not be misled about whether they are interacting with AI.
- The EU AI Act includes transparency obligations for certain AI interactions.
- Disclosure supports informed trust, not blind trust.

## Near-Term Harms and Long-Horizon Risks

- Near-term: bias, privacy violations, deepfakes, misinformation and unsafe recommendations.
- These risks are connected to systems already deployed and affect people today.
- Long-horizon: possible loss of effective human control over increasingly capable systems.
- Long-horizon concerns involve greater uncertainty and future technological developments.
- A balanced AI ethics approach takes both present harms and future risks seriously.

## Case Study: AI Recruitment

- A company uses historical recruitment data to train an AI shortlisting tool.
- The system rejects qualified applicants from a particular background at a higher rate.
- Discuss: Is the developer, employer, data team or deployer responsible?
- What testing, documentation and human review should have occurred?
- Lesson: organisations cannot transfer their responsibility to an algorithm.

## Case Study: Healthcare and Autonomous Agents

- A hospital clinician accepts an AI recommendation without independent verification.
- An incorrect recommendation contributes to patient harm.
- Discuss professional oversight, validation, institutional responsibility and accountability.
- A university AI agent is also given broad access and accidentally shares confidential data.
- Discuss least privilege, approval controls, monitoring and revocation.

## Discussion: Three Core Questions

- If a learning system causes harm nobody predicted, who should answer for it?
- Is human control meaningful if an operator has only seconds to intervene?
- Should AI disclose its non-human identity in every interaction or where it matters?
- Ask students to justify answers using concepts from this lecture.

## Key Takeaways and Closing

- Causal influence does not automatically establish moral blameworthiness.
- Moral agency, moral patiency and functional morality are distinct concepts.
- Responsibility gaps require lifecycle accountability and meaningful human control.
- Alignment must address specification, competing values and legitimate procedures.
- Autonomy requires limited permissions, oversight and revocation.
- Ethical AI should remain accountable to human values and social welfare.

---

# Lecture 23 — Autonomous Vehicles and Robotics

## Learning Outcomes

- Explain why the trolley problem is limited as a guide to AV design.
- Analyse safety, risk distribution, human supervision, liability and privacy.
- Evaluate the 2018 Tempe fatality across technical, human and organisational factors.
- Discuss ethical issues in care robots, delivery robots and lethal autonomous weapons.
- Apply ethical principles to real-world automated systems.
- Focus: move from hypothetical dilemmas to real systems and responsibilities

## FOUNDATIONS

- What Makes a Vehicle Autonomous?
- Autonomous vehicles use sensors, software and control systems to perform some or all driving tasks.
- Typical technologies include cameras, radar, LiDAR, GPS and onboard computing.
- The system must perceive its surroundings, predict how objects may move and choose a safe action.
- Automation changes who makes driving decisions—and therefore changes how responsibility is assigned.

## 23.1 • ETHICAL FOUNDATIONS

- The Trolley Problem: The Core Question
- A runaway trolley is heading towards five people who cannot escape.
- A bystander can divert it to another track, where one person is present.
- Do nothing: five people die. Pull the lever: one person dies.
- The dilemma asks whether sacrificing one person is justified to save a greater number.
- Can the best outcome justify every means used to achieve it?

## 23.1 • TROLLEY PROBLEM

- Two Versions, Two Moral Reactions
- Switch case: redirect an existing threat towards a track with one person.
- Footbridge case: push a person onto the track to stop the trolley and save five.
- Although the numerical outcome is similar, many people judge the second action more harshly.
- The distinction concerns direct use of a person as a means, not only the number of lives saved.

## Consequences • Utilitarianism

- Choose the action expected to minimise total harm.
- Saving five lives rather than one appears preferable.
- Requires estimating consequences and comparing outcomes.
- Duties • Deontological ethics
- Some actions may be wrong even when they produce better totals.
- People must not be treated merely as instruments.
- Human dignity and rights constrain decision-making.
- 23.1 • ETHICAL FOUNDATIONS
- Two Ethical Lenses
- Ethical decisions cannot always be reduced to arithmetic.

## 23.1 • ETHICAL FOUNDATIONS

- Doing, Allowing and Double Effect
- Doing versus allowing: actively causing harm may be judged differently from allowing harm to occur.
- Doctrine of double effect: distinguishes an intended harmful outcome from a foreseen but unintended side effect.
- Example: swerving to avoid a group may unintentionally expose another road user to risk.
- Software has no human intention in the ordinary sense; designers’ objectives and system behaviour must be examined.

## 23.1 • CRITICAL EVALUATION

- Why the Trolley Problem Is a Poor AV Blueprint
- It assumes certainty: real systems work with incomplete sensor data and probabilities.
- It assumes a binary choice: vehicles can brake, steer, slow down, warn or change trajectory.
- It overemphasises rare unavoidable dilemmas compared with common crash causes.
- It does not capture the engineering, legal and organisational context of deployment.

## 23.1 • PUBLIC PREFERENCES

- The Moral Machine Experiment (2018)
- Awad and colleagues published a large international study in Nature.
- The study collected about 40 million decisions across 233 countries and territories.
- Participants evaluated hypothetical crash scenarios involving passengers, pedestrians and other groups.
- Results showed broad preferences as well as systematic cultural differences.

## What the study tells us

- Public preferences are relevant to social legitimacy.
- Preferences vary across cultural and geographical groups.
- People often favour saving more lives in hypothetical scenarios.
- What it does not establish
- A majority preference is not automatically morally justified.
- Survey responses do not create a binding ethical rule.
- Public opinion must be considered alongside rights and principles.
- 23.1 • MORAL MACHINE
- Public Opinion Is Not Moral Permission
- Should a vehicle’s behaviour be determined by majority vote?

## 23.1 • PRINCIPLE-BASED ETHICS

- Germany’s Ethics Commission (2017)
- The commission proposed ethical principles for automated and connected driving.
- Human life and safety receive the highest priority.
- People must not be selected for harm based on personal features such as age, sex or physical or mental constitution.
- General programming to reduce injuries is permissible, but individual lives must not be ranked by personal characteristics.

## 23.1 • COMPARISON

- Two Approaches to AV Ethics
- Moral Machine: empirical and descriptive—what do people prefer?
- German Ethics Commission: normative and principle-based—what should systems be allowed to do?
- Public preferences can inform legitimacy, but cannot alone justify discrimination.
- Robust AV ethics requires defensible principles, human dignity, safety and accountability.
- Use surveys as input—not as the final moral authority

## 23.2 • THE QUESTIONS THAT MATTER

- How Safe Is Safe Enough?
- No transport system is entirely risk-free; the relevant question is how risk compares with alternatives.
- Proving a lower fatality rate is statistically difficult because fatal crashes are rare events.
- RAND analysis has highlighted that demonstrating improvements may require hundreds of millions of miles, depending on assumptions.
- Deployment therefore uses a combination of road testing, simulation and surrogate safety measures.

## Ways to assess safety

- Real-world testing in varied road and weather conditions.
- Simulation of rare and dangerous scenarios.
- Disengagement rates: how often a human takes over.
- Surrogate metrics: near misses, braking and detection performance.
- Limits of the evidence
- Road tests cannot cover every situation.
- Simulations depend on model assumptions.
- Disengagement definitions vary between companies.
- Surrogate metrics do not prove lower fatality risk.
- 23.2 • EVIDENCE AND UNCERTAINTY
- Measuring Autonomous Vehicle Safety

## 23.2 • DISTRIBUTION OF RISK

- Risk Is Not Distributed Equally
- AV performance may differ across road users, environments and operating conditions.
- Pedestrians, cyclists, children, elderly people and wheelchair users may be poorly represented in training data.
- Unusual clothing, mobility aids, night conditions and unpredictable movement can challenge perception systems.
- A vehicle may be safe in one setting yet unsafe in another.

## 23.2 • LOCATION-SPECIFIC DEPLOYMENT

- Why Indian Roads Are a Distinct Challenge
- Many roads combine cars, buses, trucks, two-wheelers, auto-rickshaws, bicycles and pedestrians.
- Lane markings and traffic discipline may be inconsistent; road users often interact at close range.
- Animals, roadside activity, temporary obstacles and mixed traffic patterns add complexity.
- Systems trained elsewhere need location-specific testing before deployment in Indian conditions.
- A safety claim must match the actual environment of use

## 23.2 • HUMAN-MACHINE INTERACTION

- SAE Levels of Driving Automation
- Level 0: no driving automation; the human performs the driving task.
- Level 1: driver assistance in either steering or speed control.
- Level 2: partial automation; system controls steering and speed, but driver supervises continuously.
- Level 3: conditional automation; system drives within defined conditions and may request a human takeover.
- Level 4: high automation within a defined operational domain; no human fallback is required in that domain.
- Level 5: full automation across all conditions in which a human could reasonably drive.

## 23.2 • HUMAN SUPERVISION

- The Handover Problem
- At Levels 2–3, automation may encourage drivers to become passive or overconfident.
- The driver may look away, use a phone or stop monitoring the road closely.
- When the system requests intervention, the driver may lack time or situational awareness.
- Designing for a reliable handover is a human-factors problem—not simply a matter of telling drivers to pay attention.

## 23.2 • RESPONSIBILITY

- The Moral Crumple Zone
- Madeleine Clare Elish uses this term for situations where a human operator absorbs blame for automated-system failure.
- The human may have limited control, poor warnings or insufficient time to intervene.
- Organisations may control system design, training, staffing and operational policies.
- Accountability should reflect actual control and decision-making power.
- Who has the greatest control—and who receives the blame?

## 23.2 • LAW AND ACCOUNTABILITY

- Liability: Who Is Responsible?
- Traditional road law generally assumes a human driver controls the vehicle.
- Autonomous systems distribute control across manufacturers, software developers, component suppliers, operators and owners.
- Potential failures include defective hardware, software errors, inadequate warnings and unsafe deployment.
- Product liability becomes important when harm results from a defective product or software component.

## 23.2 • LEGAL CONTEXT

- Regulatory Developments and India
- UK Automated Vehicles Act 2024 establishes a framework for authorised self-driving entities and responsibility in self-driving mode.
- EU Product Liability Directive (EU) 2024/2853 updates liability rules for modern products, including software.
- India’s Motor Vehicles Act is primarily structured around conventional driver responsibility.
- A comprehensive AV-specific framework remains an important regulatory challenge for India.

## 23.2 • DATA AND SURVEILLANCE

- Autonomous Vehicles as Mobile Sensors
- Cameras, radar, LiDAR and GPS collect information about roads and surrounding activity.
- Recorded information may include pedestrians, faces, number plates, locations and movement patterns.
- Data collected for safety may later be used for law enforcement, advertising or other secondary purposes.
- Purpose limitation, transparency, data minimisation, security and retention controls are essential.

## 23.2 • DATA AND SURVEILLANCE

- Privacy and Contextual Integrity
- Contextual integrity, associated with Helen Nissenbaum, asks whether information flows appropriately in a social context.
- Example: footage collected to avoid collisions is later supplied for an unrelated purpose.
- The original safety purpose does not automatically justify every later use.
- Ethical safeguards include access controls, encryption, limited retention and clear sharing rules.

## 23.2 • SOCIETY AND SUSTAINABILITY

- Second-Order Effects of Autonomous Vehicles
- Induced demand: easier travel may encourage more trips and increase vehicle kilometres.
- Empty vehicle movements may add traffic even when no passenger is being transported.
- Longer commutes may contribute to urban sprawl and dependence on private vehicles.
- Environmental outcomes depend on energy sources, occupancy, vehicle type and travel demand.

## 23.2 • INCLUSION

- Accessibility: A Genuine Potential Benefit
- Autonomous mobility may support older people and people with disabilities who cannot drive.
- It may improve access to work, education, healthcare and social participation.
- Vehicles must accommodate wheelchairs, mobility aids and different physical needs.
- Accessibility should be designed in from the beginning—not treated as a later add-on.

## 23.3 • REAL-WORLD CASE

- Case Study: 2018 Tempe Fatality
- On 18 March 2018, an Uber test vehicle struck and killed pedestrian Elaine Herzberg in Tempe, Arizona.
- The vehicle was a Volvo XC90 equipped with an experimental automated driving system.
- The pedestrian was crossing the road while walking a bicycle.
- A human safety operator was seated in the vehicle, which was operating in autonomous mode.

## 23.3 • NTSB FINDINGS

- Tempe: Technical and Human Factors
- The perception system changed the pedestrian’s classification and did not correctly predict her path.
- Automated emergency braking had been disabled to avoid erratic behaviour during testing.
- Action suppression delayed alerts; the system relied on the safety operator to intervene.
- The safety operator was not adequately monitoring the road at the critical moment.

## 23.3 • SYSTEM-LEVEL FAILURE

- Tempe: Organisational and Regulatory Factors
- NTSB identified inadequate safety culture and no operable risk-assessment procedure.
- The operator lacked an adequate fatigue-management programme.
- Testing policies and staffing arrangements influenced the safety environment.
- The case raised questions about permissive testing rules and the need for stronger oversight.

## 23.3 • ACCOUNTABILITY

- Tempe: The Responsibility Gap
- The safety operator was charged with negligent homicide; the corporation was not criminally charged.
- Yet the company controlled important aspects of software configuration, safety procedures and operator arrangements.
- Responsibility must be analysed across technical, human, organisational and regulatory layers.
- Ask whether the distribution of blame matches the distribution of control.
- A system failure should not automatically become an individual failure

## 23.4 • ROBOTICS BEYOND VEHICLES

- Care and Companion Robots
- Care robots may assist with mobility, reminders, monitoring, rehabilitation and routine tasks.
- Companion robots can simulate conversation and emotional responses.
- Users may form attachments without fully understanding the robot’s limitations.
- Robots should complement human caregiving—not replace dignity, compassion and meaningful relationships.

## 23.4 • ROBOTICS BEYOND VEHICLES

- Delivery Robots and Public Space
- Sidewalk robots can transport food, groceries, medicines and small packages.
- Sidewalks must remain accessible to pedestrians, wheelchair users, elderly people and visually impaired people.
- Robots may obstruct narrow paths or create hazards in crowded environments.
- Commercial efficiency must be balanced against pedestrian safety and public access.

## 23.4 • ROBOTICS BEYOND VEHICLES

- Lethal Autonomous Weapons Systems (LAWS)
- LAWS may use sensors and software to identify, select and engage targets with varying degrees of human involvement.
- Core concern: should a machine make or execute decisions that result in human death?
- Risks include misidentifying civilians, weak accountability, cyber manipulation and reduced human control.
- Not every military drone is autonomous; levels of human involvement differ.

## 23.4 • INTERNATIONAL LAW

- Meaningful Human Control and Article 36
- Meaningful human control requires appropriate human understanding, judgement, supervision and ability to intervene.
- Article 36 of Additional Protocol I requires review of new weapons under applicable international law.
- Reviews consider distinction, proportionality, controllability and other legal requirements.
- CCW discussions continue to examine human responsibility and possible rules for autonomous weapons.

## 23.4 • LITERATURE AND ENGINEERING

- Asimov’s Three Laws of Robotics
- First Law: a robot may not injure a human or allow a human to come to harm through inaction.
- Second Law: a robot must obey human orders unless they conflict with the First Law.
- Third Law: a robot must protect its own existence unless this conflicts with the first two laws.
- Later, Asimov introduced a Zeroth Law concerning harm to humanity as a whole.

## 23.4 • LIMITS OF RULE-BASED ETHICS

- Why Asimov’s Laws Are Not Engineering Rules
- Real systems need operational definitions of harm, safety and acceptable risk.
- Human instructions may conflict, be ambiguous or create risks for others.
- Robots operate in uncertain environments and may misinterpret objects or commands.
- The laws do not establish a complete system of testing, oversight or legal accountability.

## 23.5 • DISCUSSION

- Class Discussion: Three Questions
- Should an autonomous vehicle ever prioritise its occupants over pedestrians?
- Is the trolley problem useless—or useful because it forces a public statement of principles?
- Under what conditions, if any, should Level 3 automation be permitted on Indian roads?
- Support each answer with ethical principles and practical evidence.

## 23.6 • GROUP ACTIVITY

- Class Activity: Who Is Responsible?
- Form five groups: software developers, vehicle manufacturer, operating company, safety operator and regulators.
- Each group identifies its role and the failures it could have prevented.
- Discuss whether legal responsibility should be individual, corporate or shared.
- Conclude by comparing the distribution of control with the distribution of blame.

## 23.7 • LECTURE SUMMARY

- Key Takeaways
- Ethical decisions cannot be reduced to casualty counts alone.
- Safety must be demonstrated in the actual environment where systems operate.
- Automation does not eliminate human or organisational accountability.
- Privacy, accessibility and fairness are central to responsible deployment.
- Meaningful human control is especially important in high-stakes military applications.
- Technology should serve humanity—not the other way around

## 23.8 • REVISION

- Key Terms to Remember
- Utilitarianism: evaluate actions by their consequences.
- Deontological ethics: duties, principles and moral constraints.
- Vigilance decrement: reduced attention during prolonged monitoring.
- Moral crumple zone: human operator absorbs blame for automated failure.
- Contextual integrity: appropriate information flows in context.
- LAWS: Lethal Autonomous Weapons Systems; Article 36: review of new weapons.

## 23.9 • ASSESSMENT

- Assessment and Further Reading
- Short answer: Explain the trolley problem, moral crumple zone and meaningful human control.
- Descriptive: Discuss AV safety, risk distribution, handover and privacy.
- Case analysis: Evaluate the 2018 Tempe fatality across five responsibility layers.
- Read: NTSB HWY18MH010; Awad et al. (2018), Nature; German Ethics Commission (2017).
- Further reading: SAE J3016; UK Automated Vehicles Act 2024; EU Directive 2024/2853.

## The Ethical Challenge

- Technology should serve humanity—not the other way around.
- The real challenge is not merely to develop intelligent machines, but to ensure that they operate within ethical boundaries established by human values.

---

# Lecture 24 — Gene Editing and the Bio–Data Frontier

> **Overview:** From editing DNA to governing the data that describes us

## Why This Topic Belongs in a CSDA Course

- Genomics is also a data discipline: biological information is collected, stored, linked and analysed.
- Consent becomes difficult when data can support future uses not known at collection.
- One person's genome can reveal information about parents, siblings, children and cousins.
- Predictions are probabilistic—not destiny—and genomic datasets can be re-identified.

## LEARNING OUTCOMES

- Learning Objectives
- Explain CRISPR-Cas9, base editing and prime editing at a conceptual level.
- Distinguish somatic from germline editing, and therapy from enhancement.
- Analyse the He Jiankui case as a failure of multiple safeguards.
- Evaluate consent, privacy, re-identification, discrimination and group harms in genomic data.
- Apply fairness, accountability and responsible-governance principles.

## 24.1 TECHNOLOGY

- Gene Editing: The Basic Idea
- Genes are sections of DNA that contribute to the production and regulation of biological molecules.
- Genetic variants are differences in DNA sequence; some have little effect, while others contribute to disease.
- Gene editing aims to make a targeted change to DNA.
- The intended change may not occur in every cell; unintended changes and uncertain effects remain possible.

## 24.1 TECHNOLOGY

- CRISPR-Cas9: Programmable Editing
- A guide component directs the Cas9 protein to a selected DNA sequence.
- Cas9 makes a cut; the cell's repair processes act on that cut.
- Researchers can disrupt a gene or seek a selected sequence change.
- CRISPR made targeted editing comparatively accessible and inexpensive—but targeted does not mean risk-free.

## 24.1 TECHNOLOGY

- Base Editing and Prime Editing
- Base editing is designed to convert selected DNA letters without the same double-strand cutting strategy.
- Prime editing offers a more flexible way to write selected small changes into DNA.
- These approaches can improve precision for particular edits.
- Greater technical precision does not resolve ethical questions about consent, safety, heritability or justice.

## 24.1 KEY DISTINCTIONS

- Somatic vs. Germline Editing
- SOMATIC: edits body cells in one patient; changes are not intended to be inherited.
- GERMLINE: edits embryos or reproductive cells; changes may pass to future generations.
- Somatic editing centres on patient safety, benefit, consent and fair access.
- Germline editing adds intergenerational effects: future persons cannot consent to inherited changes.

## 24.1 KEY DISTINCTIONS

- Therapy vs. Enhancement
- THERAPY: often framed as treating disease or restoring typical function.
- ENHANCEMENT: seeks to extend a trait or capacity beyond what is considered typical.
- The boundary is contested and shifts with social expectations.
- Test the boundary: height, myopia and vaccination do not fit neatly into a single rule.

## 24.1 KEY DISTINCTIONS

- Where Does the Boundary Fail?
- Height: treatment for a medical growth condition or enhancement for a person of ordinary height?
- Myopia: correcting impaired vision or improving vision beyond ordinary functioning?
- Vaccination: prevention rather than treatment, yet widely accepted as a health intervention.
- Ask: who defines normality—the patient, clinician, family, insurer, employer or society?

## 24.1 KEY DISTINCTIONS

- Embryo Screening vs. Gene Editing
- Preimplantation genetic testing (PGT) assesses embryos before transfer.
- Screening selects among existing genetic profiles; gene editing attempts to change a profile.
- Screening raises questions about reproductive choice and which potential persons are not born.
- Editing adds questions about unintended changes, technical uncertainty and heritability.

## 24.1 DATA & BIAS

- Polygenic Risk Scores: The Data-Analytics Link
- Many traits and common diseases involve numerous variants, each with small effects.
- A polygenic risk score combines many variants to estimate relative predisposition.
- It is a statistical estimate—not a diagnosis or a certain prediction.
- Predictive power is modest and depends on the quality and representativeness of reference data.

## 24.1 DATA & BIAS

- Representation Bias and Clinical Consequences
- Reference cohorts used to build many scores are overwhelmingly European in ancestry.
- Performance may be weaker for populations underrepresented in the training data.
- Biased estimates can affect clinical decisions and deepen health inequalities.
- Commercial claims can overstate what a probabilistic score can establish.

## 24.1 BENEFIT

- Therapeutic Benefit: A Necessary Balance
- Approved therapies for sickle cell disease and beta thalassemia demonstrate major potential benefit.
- Both conditions impose a substantial health burden in India.
- Ethics should not automatically block innovation or deny patients meaningful treatment.
- The question is how benefits arrive: evidence, consent, safety monitoring, fair access and accountability.

## 24.2 CASE STUDY

- The He Jiankui Case: What Happened?
- In 2018, He Jiankui announced the birth of twin girls whose embryos had been edited.
- The target was CCR5; the stated aim was to provide resistance to HIV.
- The intervention was germline editing, so changes could potentially be inherited.
- The case prompted widespread condemnation and calls for stronger governance.

## 24.2 CASE STUDY

- He Jiankui: Failures in the Evidence and Process
- Medical indication was weak: established methods existed to prevent vertical HIV transmission.
- Edits were mosaic and did not reproduce the known protective variant.
- Consent documents were reportedly framed as an AIDS-vaccine programme and not understood by participants.
- Ethical review was reportedly circumvented or falsified; the work was concealed from institutions and the field.

## 24.2 CASE STUDY

- Consequences and the Systems-Failure Lens
- He Jiankui was sentenced to three years' imprisonment in China.
- The case should be taught as a systems failure—not only as a story about one individual.
- Ask which safeguards should have detected the work and why they did not.
- Professional integrity needs independent review, transparency, monitoring and enforceable consequences.

## 24.2 GOVERNANCE

- Who Was Supposed to Catch It?
- Ethics committee: assess scientific rationale, risk, consent and participant protection.
- Institution and funder: supervise research, verify approvals and enforce conditions.
- Clinic and clinicians: protect participants and explain alternatives.
- Co-authors, journals, scientific community and state: challenge, scrutinise, report and enforce.

## 24.2 ETHICAL STRANDS

- Consent for the Unconsentable
- The edited children could not consent; neither can their future descendants.
- Parents routinely make important decisions for children—so why is this different?
- Heritability, uncertainty and the absence of medical necessity make the justification unusually difficult.
- An irreversible intervention requires a compelling rationale and strong safeguards.

## 24.2 ETHICAL STRANDS

- Disability Rights and the Expressivist Objection
- Eliminating a trait can imply that lives lived with that trait are less valuable.
- Deaf and autistic communities raise substantive questions about identity, culture and pathology.
- Medical models of 'abnormality' can embed social judgements.
- Data scientists should question how models define normality, risk and desirable outcomes.

## 24.2 ETHICAL STRANDS

- Equity: Could Advantage Become Inherited?
- If enhancement is purchasable, wealth may buy biological advantage.
- Unequal access could compound existing social and economic inequalities across generations.
- Rawls's difference principle asks whether inequalities benefit the least advantaged.
- Equity also concerns trial participation, representation, patents, pricing and long-term care.

## 24.2 GOVERNANCE

- Governance: Rules Are Not Enough
- International discussions include the 2015 and 2018 human genome-editing summits.
- WHO work includes a registry and governance framework.
- India's ICMR ethical guidance and the DBT/ICMR position address germline editing.
- A moratorium is not enforcement: monitoring, reporting, regulatory capacity and consequences matter.

## 24.3 GENOMIC DATA ETHICS

- Genomic Data: Consent That Cannot Be Specific
- Genomic data may support research questions that do not exist when a sample is collected.
- Broad consent permits a defined range of future research uses—but participants may not foresee them.
- GDPR and DPDP principles raise questions about purpose and specificity.
- Dynamic consent platforms may let participants review and adjust permissions over time.

## 24.3 RELATIONAL DATA

- Your Genome Is Also Family Information
- Genomes can reveal information about biological relatives who never consented.
- A sibling's upload may expose clues about parents, children, cousins and other relatives.
- Individual consent is structurally inadequate for some relational-data risks.
- Privacy policies should explain familial implications and distinguish research, public matching and law-enforcement access.

## 24.3 RELATIONAL DATA

- GEDmatch and the Golden State Killer Case
- In 2018, investigators used genetic information uploaded by relatives to a genealogy database.
- Family relationships helped identify a suspect who had not necessarily uploaded their own DNA.
- The case demonstrates how one person's data-sharing choice can affect relatives.
- Genomic privacy therefore extends beyond the individual account holder.

## 24.3 PRIVACY

- Re-identification: Can a Genome Be Anonymous?
- Removing names and addresses does not necessarily make genomic data anonymous.
- Genetic information is distinctive and can be linked with external datasets.
- Gymrek et al. (2013) inferred surnames using Y-chromosome data and public genealogy.
- Secure access, data minimisation, audit logs and limits on onward sharing reduce—but do not erase—risk.

## 24.3 GROUP HARMS

- Group Harms: The Havasupai Case
- Samples collected for diabetes research were later used for schizophrenia, inbreeding and migration studies.
- The later uses went beyond the research purpose participants understood.
- Harm can affect a community through stigma, cultural violation or damaging representations.
- Consent should address research purpose—not merely the act of collecting a sample.

## 24.3 POLICY & BUSINESS

- Discrimination and Consumer Genomics
- Genetic information may influence insurance or employment decisions.
- The US GINA is an example of a genetic non-discrimination law.
- The source lecture notes that India has no dedicated genetic non-discrimination statute; DPDP's general provisions apply.
- Direct-to-consumer services raise questions about secondary sale, law-enforcement access and database ownership after sale or bankruptcy.

## DISCUSSION

- Discussion: Apply the Ethical Framework
- Is there a defensible line between therapy and enhancement? If not, should more or less be permitted?
- Your sibling uploads their genome publicly. Have they wronged you? What would relational consent require?
- Should polygenic embryo screening for non-disease traits be lawful? Who may be harmed?
- Evaluate each case through autonomy, benefit, harm, justice, privacy, dignity and accountability.

## CONCLUSION

- Key Takeaways and Reading
- Gene-editing capability must be assessed alongside consent, safety, heritability and justice.
- Genomic data are relational, difficult to anonymise and vulnerable to secondary use.
- Algorithms and databases distribute benefits and harms through design choices and governance.
- Reading: WHO (2021), Human Genome Editing: A Framework for Governance; Nuffield Council summary; Gymrek et al. (2013).

---

# Lecture 25 — Automation, Labour and Technological Unemployment

> **Overview:** How should society share the benefits and costs of technological change?

## Learning outcomes

- Evaluate economic arguments about automation and employment.
- Distinguish job displacement from task restructuring.
- Analyse algorithmic management as an ethical problem.
- Develop and defend a practical policy position.

## The central question

- When a machine can perform a task more cheaply, what happens to the person who performed it?
- Does automation eliminate work—or change the tasks, skills and institutions around work?
- Separate three issues: total employment, transition costs and distribution of gains.

## Automation: what changes?

- Automation uses machines, software or integrated systems to perform activities previously done partly or wholly by people.
- It includes physical automation (robots, machinery) and digital automation (data processing, classification, customer support).
- An occupation is a bundle of tasks—not one indivisible activity.
- Technology may automate some tasks while leaving others dependent on human judgement.

## Displacement, restructuring and creation

- Job displacement: fewer workers are needed for particular tasks or roles.
- Task restructuring: the content of a job changes as some activities disappear and others become more important.
- Job creation: lower costs, new products and new services generate demand for new work.
- All three processes can occur at the same time.

## The optimist’s case: the lump of labour fallacy

- The economy does not contain a fixed quantity of work to be divided among a fixed number of people.
- Automation can raise productivity, reduce costs and lower prices.
- Lower prices can increase purchasing power and demand; expanding output may create new work.
- Historical experience challenges the idea of inevitable, permanent mass unemployment.

## Historical adaptation: agriculture and beyond

- Agricultural employment declined from most of the workforce to a small share.
- Mechanisation enabled fewer workers to produce the food society needed.
- Labour shifted over time towards manufacturing, services, education, healthcare and other activities.
- Lesson: employment structures can change dramatically without the disappearance of work.

## New occupations emerge

- 60%
- David Autor notes that roughly 60% of US employment in 2018 was in job titles that did not exist in 1940.
- New technologies create products, services and occupations that earlier generations could not readily predict.
- But new jobs may appear in different places, require different skills and arrive after displacement.
- Long-run adaptation does not guarantee a painless transition for every worker.

## The pessimist’s case: what may be different?

- Breadth: current technologies affect cognitive as well as manual tasks.
- Speed: adjustment may be required within a worker’s career, not across generations.
- Transition: skills, communities, pensions and professional identities do not automatically transfer.
- Distribution: gains may accrue mainly to capital owners and complementary high-skill labour.

## The transition itself can be the harm

- Aggregate employment may recover while particular workers and regions suffer for years.
- Displaced workers may face income loss, lower wages, weakened security and loss of workplace identity.
- Autor–Dorn–Hanson’s China-shock research illustrates persistent local labour-market damage after concentrated shocks.
- National averages can hide severe local and individual costs.

## A task-based synthesis

- The most useful unit of analysis is often the task, not the occupation.
- Automation substitutes for some tasks and complements others.
- The net effect on a job depends on the mix of tasks and how the technology is deployed.
- Key references: Autor, Levy & Murnane; Acemoglu & Restrepo.

## Substitution versus complementarity

- Substitution: technology performs a task previously carried out by a worker. Complementarity: technology increases the productivity or value of a worker’s contribution.
- One system can substitute for routine activities while supporting complex judgement and exception handling. Ask: which tasks disappear, which remain, and which become newly valuable?

## Automation or augmentation?

- Automation deploys technology to perform tasks in place of human labour. Augmentation uses technology to strengthen human capabilities and support human work.
- Deployment choices are influenced by business models, tax treatment and institutional incentives. The policy question: how can innovation support productivity while preserving meaningful human participation?

## Labour-market polarisation

- Routine middle-skill work may be especially exposed when tasks are predictable and codifiable.
- Employment can grow at high-skill and some lower-skill ends while routine middle-skill roles are hollowed out.
- High-skill work may complement technology; some in-person services remain harder to automate.
- Polarisation describes a pattern—not a guarantee for every occupation or worker.

## “So-so automation”

- Acemoglu’s term describes technologies that displace labour while delivering only modest productivity gains. This can produce the worst of both worlds: job loss without substantial efficiency improvement. Tax rules that favour capital over labour may encourage replacement even when social productivity gains are small. Technology’s direction is shaped by policy and incentives—not fixed by nature.

## India: context matters

- A very large informal sector changes how displacement and unemployment are measured.
- BPO and IT services have direct exposure to digital automation in the current wave.
- The demographic-dividend argument depends on creating enough productive work.
- Gig platforms are a rapidly growing, formal-ish category of work.
- OECD findings should not be generalised to India without checking assumptions.

## The often-invisible labour behind AI

- Data annotation workers label images, text and audio used to train or evaluate systems.
- Content moderators review material flagged by automated systems.
- These workers may be geographically distant, outsourced and largely invisible in automation debates.
- A system marketed as automated may still depend on extensive human labour.

## Algorithmic management: the present reality

- Digital systems increasingly allocate tasks, calculate pay, monitor performance, rank workers and trigger discipline.
- This is more than using computers at work: software performs or influences managerial functions.
- The key ethical questions are transparency, fairness, accountability and meaningful appeal.
- Whatever happens to total employment, the experience of work is already being restructured.

## Gig platforms: assignment and dynamic pricing

- Platforms determine who receives tasks, which requests are prioritised and how incentives are distributed.
- Allocation may depend on location, ratings, acceptance patterns, availability and demand forecasts.
- Dynamic pay can change with demand and supply; workers may not be able to model likely earnings.
- Opaque allocation and pricing create information asymmetry and effective wage-setting.

## Surveillance and productivity scoring

- Examples: keystroke and screenshot monitoring, pick-rate targets, time-off-task metrics and driver-facing cameras.
- Remote-work monitoring or “bossware” expanded sharply with remote work.
- A numerical score is not automatically an accurate measure of contribution.
- Unrealistic targets can suppress legitimate rest and increase injury risk.

## Automated discipline and deactivation

- A platform may suspend or deactivate a worker after a score, complaint or automated flag.
- Loss of account access can mean loss of a major source of income.
- A generic notice with no explanation or meaningful appeal undermines procedural fairness.
- Consequential decisions require transparency, recourse and genuine human review.

## Information asymmetry: the core wrong

- The platform may know a worker’s location, ratings, acceptance patterns and transaction history. The worker may know little about how those data shape task allocation, pay or penalties. Without information, workers cannot predict decisions, correct errors or challenge unfair treatment. Connect this structure to surveillance capitalism (Lecture 8) and fiduciary reasoning (Lecture 16).

## Legal and policy responses

- GDPR Article 22 addresses certain solely automated decisions with legal or similarly significant effects.
- The EU Platform Work Directive (2024) responds to platform-work concerns, including employment-status questions and automated management.
- India’s Code on Social Security, 2020 recognises gig and platform workers.
- The source lecture also identifies Rajasthan’s 2023 platform-workers welfare legislation and Karnataka’s ordinance.

## Policy workshop: five positions

1. Universal Basic Income (UBI)
2. Conditional transfers and a jobs guarantee
3. Education, reskilling and portable benefits
4. Shaping the direction of technology
5. Direct regulation of algorithmic management

## Policy 1 and 2: income support and work guarantee

- UBI: unconditional and universal; simple, non-stigmatising and autonomy-supporting. UBI concerns: fiscal cost, inflation, labour-supply questions, limited large-scale evidence and the meaning of work.
- Conditional transfers / jobs guarantee: NREGA offers an Indian reference point. Strengths: targeting and dignity of work. Concerns: administration, leakage and implementation.

## Policy 3: reskilling and portable benefits

- Education and reskilling aim to help workers move towards tasks that complement new technologies.
- Mid-career reskilling results are mixed; training may not connect to real vacancies.
- Time, cost, access and family responsibilities can limit participation.
- Portable benefits can follow workers across employers, contracts and platforms.
- Key question: who pays for training and protection during transition?

## Policy 4 and 5: shape and regulate technology

- Shape direction: tax neutrality between capital and labour; R&D incentives for augmentation.
- Include worker voice in deployment decisions and consider sectoral bargaining.
- Regulate algorithms: disclose allocation and pay rules; provide human review of deactivation.
- Limit excessive surveillance and support portability of work-history data.
- Enforcement must be practical as systems and business models evolve.

## Policy workshop: defend your position

1. Each team receives one policy position (drawn, not chosen).
2. Explain the mechanism and identify who benefits.
3. State who pays and identify the strongest objection.
4. Answer that objection with evidence, safeguards or design changes.
5. Six minutes per team: mechanism • beneficiaries • costs • objection • response.

## Discussion and closing reflection

- If automation increases total wealth but concentrates it, is this a technology problem or a politics problem?
- Do engineers owe anything to workers whose jobs their systems automate?
- Should workers have a right to an explanation of the algorithm assigning their work?
- Vote before and after the policy arguments: the movement in opinion—not just the result—is the lesson.

## Key takeaways and reading

- Automation can create new work, but transitions can be unequal and painful.
- Analyse tasks—not just job titles; distinguish substitution from complementarity.
- India’s informal sector, services exposure and gig work require context-specific analysis.
- Algorithmic management raises immediate issues of surveillance, transparency and recourse.
- Read: Autor (2015); Acemoglu & Restrepo (2019); EU Platform Work Directive summary; Economic Survey 2016–17, Ch. 9.
- Term-project drafts: Week 13. Debate motions are finalised at the end of this session.

---

