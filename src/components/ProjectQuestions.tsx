import { useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Calculator, CircleHelp, ClipboardList,
  FileSpreadsheet, Hammer, Layers3, ListChecks, MessageSquare, ReceiptText, ScanLine,
  Smartphone, Sparkles, Timer, Trophy, Wallet, type LucideIcon,
} from 'lucide-react';
import './project-questions.css';

const stories = {
  'health-points': {
    project: 'Health Points System',
    outcome: 'From receipt messages to automatic points',
    evidence: 'Retail workflow automation',
    tone: 'violet',
    questions: [
      ['Why did the old process need to change?', 'Send receipt. Wait for points.', 'Customers sent receipts through social messaging and waited for staff to calculate and record points. Without a bill-level ledger, it was hard to see which purchase earned which points.'],
      ['What did I build?', 'POS bill → points → ledger', 'I automated bill imports, points calculation and posting from POS sales records. Each entry traces back to its bill, with duplicate prevention and an exception queue for staff. I also set up encrypted backups and tested recovery.'],
      ['What changed for staff and customers?', 'Less manual work and less back-and-forth', 'For covered purchases, customers no longer have to submit receipts to earn points. Staff can spend less time calculating points and handling paid WhatsApp exchanges. I built a website for members to view their points and purchase history; the member experience was verified in UAT, not fully rolled out.'],
    ],
  },
  invoicegather: {
    project: 'InvoiceGather',
    outcome: 'Manual POS entry: 26+ hours to about 1 hour per month',
    evidence: 'Manual POS data entry',
    tone: 'cyan',
    questions: [
      ['What was slowing the team down?', 'Orders and payouts lived in different places', 'Staff manually consolidated marketplace orders and re-entered product information into the POS. Following a payout back to individual orders and fees meant checking separate reports.'],
      ['What did I build?', 'Marketplace records → POS-ready summaries', 'I built a system that consolidates order data and generates POS-ready summaries with quantities, discounts and barcodes. I also built order-level reconciliation to connect sales with fees and settlements.'],
      ['What did the team get back?', 'About 96% less manual POS entry time', 'The POS entry workflow went from more than 26 hours to about 1 hour per month. The finance team could also review order statuses, fees, payouts and discrepancies in one place.'],
    ],
  },
  'smart-pocket': {
    project: 'Smart Pocket',
    outcome: 'Two ways to manage money, one app',
    evidence: 'Gold Award · Best of the Best',
    tone: 'gold',
    questions: [
      ['Why build two modes?', 'Not everyone wants to track every detail', 'Some people want to see where their money goes at a glance. Others want to manage individual accounts and transactions. I designed for both instead of making everyone use the same workflow.'],
      ['How did I make both modes work together?', 'Quick overview or account-level control', 'I built Lazy Mode for a simple view of spending, savings and investments, and Detailed Mode for accounts, transactions and budgets. I also designed how tagged balances stay consistent when users switch modes.'],
      ['What came out of it?', 'An award-winning final-year project', 'I delivered a Flutter app backed by Firebase, with budgeting, analytics and PDF reporting. Smart Pocket received Gold and Best of the Best at the final-year project exhibition.'],
    ],
  },
} as const;

const icons = [CircleHelp, Hammer, Sparkles];
const labels = ['The problem', 'What I built', 'What changed'];

type Picture = { label: string; nodes: ReadonlyArray<readonly [LucideIcon, string]> };
const pictures: Record<keyof typeof stories, readonly [Picture, Picture, Picture]> = {
  'health-points': [
    { label: 'Old workflow', nodes: [[MessageSquare, 'Receipt messages'], [Calculator, 'Manual points']] },
    { label: 'Automated workflow', nodes: [[ReceiptText, 'POS sales bill'], [ListChecks, 'Points ledger']] },
    { label: 'For members', nodes: [[Smartphone, 'Member portal'], [BadgeCheck, 'Purchase and points history']] },
  ],
  invoicegather: [
    { label: 'Old workflow', nodes: [[ClipboardList, 'Marketplace orders'], [Calculator, 'Manual POS entry']] },
    { label: 'New workflow', nodes: [[FileSpreadsheet, 'Order data'], [ScanLine, 'POS-ready summaries']] },
    { label: 'Manual entry per month', nodes: [[Timer, '26+ hours before'], [Timer, '~1 hour after']] },
  ],
  'smart-pocket': [
    { label: 'Two ways to manage money', nodes: [[Wallet, 'Quick overview'], [ListChecks, 'Account-level detail']] },
    { label: 'A shared foundation', nodes: [[Layers3, 'Lazy and Detailed Mode'], [Wallet, 'Consistent balances']] },
    { label: 'Final-year project recognition', nodes: [[Smartphone, 'Smart Pocket app'], [Trophy, 'Gold and Best of the Best']] },
  ],
};

function CaseVisual({ picture }: { picture: Picture }) {
  return (
    <figure className="case-deck-visual" role="img" aria-label={picture.label + ': ' + picture.nodes.map(([, label]) => label).join(' → ')}>
      <figcaption aria-hidden="true">{picture.label}</figcaption>
      <div className="case-deck-visual-flow" aria-hidden="true">
        {picture.nodes.map(([VisualIcon, label], i) => (
          <div className="case-deck-visual-stage" key={label}>
            {i > 0 && <ArrowRight className="case-deck-visual-arrow" size={17} />}
            <div className="case-deck-visual-node">
              <span className="case-deck-visual-icon"><VisualIcon size={23} strokeWidth={1.75} /></span>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}



export function ProjectQuestions({ id }: { id: string }) {
  if (!Object.hasOwn(stories, id)) return null;
  const key = id as keyof typeof stories;
  return <QuestionDeck key={key} id={key} story={stories[key]} />;
}

function QuestionDeck({ id, story }: { id: keyof typeof stories; story: (typeof stories)[keyof typeof stories] }) {
  const [index, setIndex] = useState(0);
  const count = story.questions.length;
  const [question, takeaway, answer] = story.questions[index];
  const Icon = icons[index];
  const go = (direction: number) => setIndex(current => (current + direction + count) % count);
  return (
    <section className={`case-questions case-questions--${story.tone}`} aria-labelledby={`case-story-${id}`}>
      <div className="case-questions-heading">
        <div>
          <p className="case-questions-eyebrow">THE PROJECT IN 3 QUESTIONS</p>
          <h3 id={`case-story-${id}`}>{story.outcome}</h3>
        </div>
        <span className="case-questions-evidence"><ArrowUpRight size={15} aria-hidden="true" />{story.evidence}</span>
      </div>
      <div className="case-deck-stack">
        <div className="case-deck-card">
          <div className="case-deck-live" aria-live="polite" aria-atomic="true">
            <div className="case-deck-content" key={index}>
              <div className="case-deck-copy">
                <p className="case-deck-label"><Icon size={17} aria-hidden="true" />{labels[index]}</p>
                <h4>{question}</h4>
                <p className="case-deck-takeaway">{takeaway}</p>
                <p className="case-deck-answer">{answer}</p>
              </div>
              <CaseVisual picture={pictures[id][index]} />
            </div>
          </div>
          <div className="case-deck-controls" aria-label="Browse questions" role="group">
            <div className="case-deck-marker">
              <span>Question {index + 1} of {count}</span>
              <span className="case-deck-dots" aria-hidden="true">
                {Array.from({ length: count }, (_, i) => <span key={i} className={index === i ? 'is-active' : undefined} />)}
              </span>
            </div>
            <div className="case-deck-arrows">
              <button type="button" aria-label="Previous question" onClick={() => go(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
              <button type="button" aria-label="Next question" onClick={() => go(1)}><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
