import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Gavel,
  Scale,
  ShieldAlert,
  FileWarning,
  Link2,
} from 'lucide-react';

const PUBPEER_URL = 'https://pubpeer.com/publications/0F2D310A80EA8BE3615B12B5A031FB';
const BLUESKY_URL = 'https://bsky.app/profile/academic-integrity.bsky.social/post/3n5xlpwrxzc2r';

const RETRACTION_NOTICE_QUOTE = `This article has been retracted at the request of the Editor.

An investigation conducted on behalf of the journal by Elsevier’s Research Integrity & Publishing Ethics team found that 17 citations were added to this paper which are not relevant to the topic of the paper and benefit author, Dan Zhao. Elsevier’s Research Integrity & Publishing Ethics team reached out to the authors for an explanation, but they were unable to provide a satisfactory explanation. The Editor has lost confidence in the results and conclusions of the article and has determined that it should be retracted.

The authors disagree with the retraction and dispute the grounds for it.`;

const FULL_ARTICLE_MARKDOWN = `# Formalism Over Logic: Why Retracting a Paper for 17 Self-Citations Exposes Editorial Double Standards and the Collapse of Peer Review

**By Yue Liu (刘跃)**  
Source Links:  
- PubPeer Record: ${PUBPEER_URL}  
- Bluesky Post: ${BLUESKY_URL}

---

## Author’s Statement of Independence

I do **not** know the authors of the retracted paper, and I am **not** writing to defend them or vouch for their work. My starting point is a principle far more fundamental to the health of science: **editorial offices and publishers must be held to a strictly higher, more exacting standard than the authors they judge.**

When an editor demands rigor, transparency, and logical consistency from researchers, the publisher’s own retraction notice cannot afford to be vague, formally mechanical, or internally contradictory.

---

## The Retraction Notice Under Scrutiny

According to the public record linked on PubPeer and discussed on Bluesky, the retraction notice reads verbatim:

> “This article has been retracted at the request of the Editor.
>
> An investigation conducted on behalf of the journal by Elsevier’s Research Integrity & Publishing Ethics team found that 17 citations were added to this paper which are not relevant to the topic of the paper and benefit author, Dan Zhao. Elsevier’s Research Integrity & Publishing Ethics team reached out to the authors for an explanation, but they were unable to provide a satisfactory explanation. The Editor has lost confidence in the results and conclusions of the article and has determined that it should be retracted.
>
> The authors disagree with the retraction and dispute the grounds for it.”

What kind of retraction is this? By any rigorous scholarly standard, **the grounds given here are fundamentally insufficient.**

---

## 1. A Logical Non Sequitur: Irrelevant Citations Do Not Invalidate Conclusions

The notice asserts two things without ever bridging the gap between them:
1. Seventeen citations deemed irrelevant to the paper’s topic were added and benefited author Dan Zhao.
2. Therefore, “the Editor has lost confidence in the results and conclusions of the article.”

How does the first premise logically entail the second? A citation list is not a mathematical proof, nor is it an experimental dataset. If a paper’s core derivations, experiments, and conclusions are flawed, the editor must show *where* and *why* they are flawed. Simply declaring a “loss of confidence” in the results and conclusions because of citation choices substitutes administrative authority for scientific reasoning.

---

## 2. Commercial Promotion vs. Author Self-Promotion: An Unjustified Double Standard

Even assuming for the sake of argument that all 17 cited papers by the author are tangential or unrelated to the narrow topic of the article, why should an author be barred from citing their own work to help readers systematically discover the broader body of research they have conducted?

Consider the glaring double standard inside modern academic publishing:
- When a **commercial agency or publisher** is paid to promote a paper—via press releases, paid visibility tools, curated collections, or advertising—it is treated as perfectly normal, respectable, and legitimate.
- When an **author promotes their own work for free** inside a reference list, it is suddenly treated as an ethics violation serious enough to erase the paper from the scientific record.

Why does an act become morally acceptable the moment it is commercialized, yet become a retractable offense the moment an author performs it without paying a middleman?

---

## 3. Unresolved Contradiction and Lack of Rigor in the Notice Itself

Read the final two statements side by side:
- *“Elsevier’s Research Integrity & Publishing Ethics team reached out to the authors for an explanation, but they were unable to provide a satisfactory explanation.”*
- *“The authors disagree with the retraction and dispute the grounds for it.”*

That closing line looks superficially balanced and fair, as if the journal were dutifully recording dissent. In reality, it **never tells the reader why the authors disagree or what grounds they disputed**. Did the authors offer a substantive justification that the publisher deemed “unsatisfactory” behind closed doors? If so, why is the scientific community not allowed to see both sides and judge for itself?

Science relies on making disputes clear and verifiable. Leaving behind a terse, self-contradictory notice that neither publishes the authors’ rebuttal nor defines what “satisfactory” means is itself a failure of scholarly rigor. Editorial departments routinely reject manuscripts for lacking clarity and precision—yet publish retraction notices that would fail their own basic standards.

---

## 4. Formalism Over Substance: What a Real Retraction Should Look Like

Relying on “excessive self-citation” as a pretext for retraction reflects a deep sickness in modern academia: **formalism has replaced substantive scientific judgment.**

Sadly, almost all modern retractions follow this exact shallow template. Even in cases involving **data fabrication**, merely writing “the data are unreliable” is an intellectually lazy retraction ground. Unreliable data or fabrication is only the **trigger** that prompts closer inspection—it is not, by itself, the scientific explanation of why a paper fails.

A truly rigorous editorial investigation must **follow the thread from the trigger to the core argument**—examining the paper’s reasoning, assumptions, and deductions to determine whether its **logic and conclusions actually collapse**. In principle, once that logical breakdown is identified, a retraction notice can stand entirely on the invalidity of the paper’s conclusions and logic—without even needing to rely on the initiating allegation of fabrication as its primary rationale.

When editors stop at surface-level triggers (like citation counts or generic “loss of confidence” boilerplate), they are admitting they prefer procedural policing over genuine scientific analysis.

---

## 5. What This Exposes About Modern Editorial Competence and Peer Review

A journal that claims the expertise to review, validate, and publish an article—yet proves incapable of formulating a logically rigorous scientific reason when retracting it—reveals two uncomfortable truths about contemporary academia:

1. **The theoretical level of editorial gatekeeping is alarmingly low.** It is easy to count citations or issue template ethics notices; it is far harder to engage with the actual science and prove a conclusion wrong.
2. **This phenomenon is direct evidence that peer review is fundamentally unreliable.** A system that cannot articulate *why* a paper’s conclusions fail after the fact has very little claim to having rigorously validated those conclusions before publication.

Until publishers stop hiding behind formalism and hold their own editorial decisions to a standard strictly higher than that demanded of authors, retractions will remain exercises in institutional power rather than scientific self-correction.

---

## References & Public Record
1. PubPeer record: ${PUBPEER_URL}
2. Bluesky post (\`@academic-integrity.bsky.social\`): ${BLUESKY_URL}
`;

export default function FormalismRetractionCritique() {
  const [copiedArticle, setCopiedArticle] = useState(false);

  const handleCopyArticle = () => {
    navigator.clipboard.writeText(FULL_ARTICLE_MARKDOWN);
    setCopiedArticle(true);
    setTimeout(() => setCopiedArticle(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
        {/* Header */}
        <div className="border-b border-slate-800 pb-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/30">
              <Gavel className="w-3.5 h-3.5" />
              Editorial Critique · English Essay
            </span>
            <button
              onClick={handleCopyArticle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition"
            >
              {copiedArticle ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedArticle ? 'Copied Full Article!' : 'Copy Full English Article (Markdown)'}
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Formalism Over Logic: Why Retracting a Paper for 17 Self-Citations Exposes Editorial Double Standards and the Collapse of Peer Review
          </h1>

          <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-4xl">
            I do not know the authors and am not defending them. The premise of this critique is simple: editorial offices must be held to a strictly higher, more exacting standard than the authors they judge.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
            <span className="font-medium text-slate-300">Author: Yue Liu (刘跃)</span>
            <a
              href={PUBPEER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 underline underline-offset-4 transition"
            >
              <Link2 className="w-3.5 h-3.5" />
              PubPeer Record
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={BLUESKY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 underline underline-offset-4 transition"
            >
              <Link2 className="w-3.5 h-3.5" />
              Bluesky Post
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Independence Disclaimer */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs md:text-sm text-amber-100/90 leading-relaxed">
          <Scale className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p>
            <strong>Author’s Statement of Independence:</strong> I do not know the authors of the retracted article, and this essay is not written to defend or vouch for them. Its starting point is institutional accountability: when editorial offices wield the power to publish or erase scholarship, they must be held to standards of rigor, clarity, and logic <em>even stricter</em> than those imposed on authors.
          </p>
        </div>

        {/* Quoted Retraction Notice */}
        <section className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2">
              <FileWarning className="w-4 h-4" />
              Public Retraction Notice Under Scrutiny
            </h2>
            <a
              href={PUBPEER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 transition"
            >
              View on PubPeer
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <blockquote className="border-l-4 border-rose-500/70 pl-4 py-1 text-sm text-slate-300 whitespace-pre-line leading-relaxed italic">
            {RETRACTION_NOTICE_QUOTE}
          </blockquote>
        </section>

        {/* Core Argument Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Logical Gap
            </p>
            <h3 className="text-base font-bold text-white">
              Irrelevant Citations ≠ Invalid Conclusions
            </h3>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              Declaring a “loss of confidence in the results and conclusions” solely because 17 citations were judged irrelevant leaves the actual scientific claim completely unexamined.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Double Standard
            </p>
            <h3 className="text-base font-bold text-white">
              Paid Promotion vs. Free Self-Promotion
            </h3>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              Commercialized promotion is normalized as legitimate marketing. Why does an author pointing readers to their own body of work without paying a middleman suddenly warrant retraction?
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Notice Contradiction
            </p>
            <h3 className="text-base font-bold text-white">
              Omitted Rebuttal &amp; Unanswered Questions
            </h3>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              Stating that authors “were unable to provide a satisfactory explanation” alongside “disagree with the retraction and dispute the grounds for it”—without disclosing the dispute—fails basic rigor.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Formalism Crisis
            </p>
            <h3 className="text-base font-bold text-white">
              Triggers Mistaken for Scientific Grounds
            </h3>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              Even data fabrication is merely a <em>trigger</em> for inquiry. A rigorous retraction must trace the thread to show why the paper’s <strong>logic and conclusions</strong> actually fail.
            </p>
          </div>
        </div>

        {/* Full Essay Sections */}
        <div className="space-y-7 text-sm md:text-base text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              1. A Logical Non Sequitur: Insufficient Grounds for Retraction
            </h2>
            <p>
              What kind of retraction is this? By any serious standard of scientific reasoning, the grounds stated in the notice are manifestly insufficient. The notice jumps straight from identifying 17 citations deemed irrelevant to the paper’s topic to announcing that “the Editor has lost confidence in the results and conclusions of the article.”
            </p>
            <p>
              A reference list is neither a mathematical proof nor a primary experimental dataset. If the results and conclusions of a paper are wrong, the editor bears the burden of demonstrating precisely where the reasoning or evidence breaks down. Substituting a boilerplate “loss of confidence” for substantive proof treats authority as a replacement for logic.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
              <Scale className="w-5 h-5 text-amber-400" />
              2. Commercial Promotion vs. Author Self-Promotion
            </h2>
            <p>
              Even granting for the sake of argument that the author’s cited papers are tangential or unrelated to the narrow subject of this article, authors have a legitimate interest in referencing their own prior work so that readers can systematically understand the broader body of research they have built.
            </p>
            <p>
              Modern publishing operates under a striking double standard: when promotion is <strong>commercialized</strong>—when money is paid to commercial services or publishers to boost visibility—it is applauded as standard dissemination. Yet when an author promotes their own work <strong>for free</strong> inside their own bibliography, it suddenly becomes an offense worthy of retraction. Why does an identical motive become ethical once monetized, and punishable when unpaid?
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
              <ShieldAlert className="w-5 h-5 text-sky-400" />
              3. Self-Contradiction and Lack of Rigor in the Retraction Notice
            </h2>
            <p>
              Little wonder the authors refuse to accept the decision: <em>“The authors disagree with the retraction and dispute the grounds for it.”</em> On the surface, that sentence reads like impartial editorial reporting. Yet the notice completely omits <strong>why</strong> the authors disagree or what grounds they actually contested.
            </p>
            <p>
              Worse still, that closing sentence sits in unresolved contradiction with the earlier claim that the integrity team “reached out to the authors for an explanation, but they were unable to provide a satisfactory explanation.” What constitutes a “satisfactory” explanation, and why is the reader denied access to the authors’ response? Academic scholarship demands making disagreements crystal clear, yet this notice leaves only opaque ambiguity. Editorial offices demand rigor from authors while publishing retraction statements that fail their own standards.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              4. Formalism Over Substance: Triggers vs. True Retraction Grounds
            </h2>
            <p>
              Reaching for “too many self-citations” as grounds for retraction lays bare how severely <strong>formalism</strong> dominates contemporary science. In fact, nearly all retractions today follow this same superficial pattern.
            </p>
            <p>
              Consider even a case of <strong>data fabrication</strong>. Stating merely that “the data are unreliable” is still not a fully rigorous scientific ground for retraction. Unreliable data or fabrication is only the <strong>initiating trigger</strong>. A serious editorial investigation must follow that trigger upstream—tracing the thread along the chain of evidence and argument—to show whether and how the paper’s <strong>logic and conclusions do not hold</strong>. Indeed, once the logical failure is exposed, a retraction rationale could stand entirely on the invalidity of the paper’s conclusions and logic, even without resting on the initiating fabrication allegation itself.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
              <Gavel className="w-5 h-5 text-rose-400" />
              5. What This Reveals About Editorial Level and Peer Review
            </h2>
            <p>
              When a journal claims the authority and competence to decide that a paper deserves publication, yet proves unable to articulate a logically sound, substantive scientific reason when retracting it, the conclusion is unavoidable:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-300">
              <li>
                <strong>The theoretical level of modern academic gatekeeping is remarkably low</strong>—preferring procedural bean-counting over real intellectual adjudication.
              </li>
              <li>
                <strong>The phenomenon itself is direct evidence that peer review is fundamentally unreliable</strong>—incapable of rigorously verifying logic before publication and unwilling or unable to confront it honestly afterward.
              </li>
            </ul>
            <p className="text-slate-200 font-medium pt-1">
              Editors and publishers must be held to a higher standard than authors. Retractions built on formalism rather than logic do not protect scientific integrity—they expose how badly it has eroded.
            </p>
          </section>
        </div>

        {/* Source Links Footer */}
        <section className="border-t border-slate-800 pt-6 space-y-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Source Links &amp; Public Record
          </h3>
          <div className="flex flex-col gap-2 text-xs md:text-sm">
            <a
              href={PUBPEER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 transition break-all"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>PubPeer: {PUBPEER_URL}</span>
            </a>
            <a
              href={BLUESKY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 transition break-all"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>Bluesky (@academic-integrity.bsky.social): {BLUESKY_URL}</span>
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
