"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import { Plus } from "lucide-react";
import { Burst, StartButton } from "./Shared";
import { RevealTitle } from "./PageMotion";

const questions = [
  ["How much will my project cost?", "I’ll ask about the pages, features and content you need, then send a fixed quote with milestones. I’ll list hosting and other ongoing costs separately so you can plan for them."],
  ["What do I need before we start?", "A rough goal and a few examples you like are enough for a first conversation. If you already have copy, brand guidelines or site analytics, bring those along too."],
  ["Can you work with my existing website?", "Yes. I’ll review the current setup and identify what can stay. We can tackle a single flow, redesign key templates or move the site to a new platform."],
  ["How often will I see progress?", "You’ll get a link to the work in progress and a weekly check-in. We’ll agree on a single place for feedback so decisions stay easy to find."],
  ["Can I make edits after launch?", "Yes. I’ll set up the sections you need to change, then show you how to publish a new page, update a product or swap an image."],
  ["Do you offer ongoing support?", "You can book regular care for updates and monitoring, or get in touch when you need a specific improvement. We’ll agree on hours and response times before we start."],
];

export function FaqAccordion() {
  const [opened, setOpened] = useState<number | null>(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, i: number) {
    const n = questions.length;
    const destinations: Record<string, number> = {
      ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1,
    };
    if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      buttons.current[destinations[event.key]]?.focus();
    }
  }
  return (
    <section className="wrap faq grid" id="faq" aria-labelledby="faq-heading">
      <div>
        <p className="eyebrow"><Burst className="burst" /> FAQ</p>
        <RevealTitle id="faq-heading" text="Good to know." italic />
        <StartButton label="Ask a question" />
      </div>
      <div>
        {questions.map(([question, answer], i) => (
          <div key={question} className="question">
            <h3>
              <button aria-expanded={opened === i} aria-controls={`answer-${i}`} id={`question-${i}`}
                ref={button => { buttons.current[i] = button; }}
                onKeyDown={e => navigate(e, i)} onClick={() => setOpened(opened === i ? null : i)}>
                {question} <Plus size={21} strokeWidth={1.65} aria-hidden />
              </button>
            </h3>
            <div className="answer" id={`answer-${i}`} role="region"
              aria-labelledby={`question-${i}`} aria-hidden={opened !== i}>
              <div className="overflow-hidden"><p>{answer}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
