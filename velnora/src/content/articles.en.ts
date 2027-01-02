import type { Article, ArticleKey } from "./types";

export const articlesEn: Record<ArticleKey, Article> = {
  cost: {
    title: "What does a business website cost?",
    metaDescription: "Which factors determine the price of a business website, which running costs come on top and how to compare quotes.",
    lead: "Two quotes for the same website can be far apart. Usually they don't describe the same thing. Here's how to tell what you're paying for.",
    minutes: 4,
    sections: [
      { h: "What determines the price", p: ["It isn't the number of pages that matters but the number of different pages. Ten service pages with the same structure are quicker to build than three completely different ones.", "Copy and images are often underestimated. If both are ready, the effort drops noticeably. If both are missing, they should be listed explicitly in the quote."], list: ["Number of different page types", "Copywriting and image production", "Special features such as booking, multiple languages or calculators", "Migrating old content and redirects", "Feedback rounds and number of people involved"] },
      { h: "Separate one-off and running costs", p: ["Domain, hosting, licences and maintenance recur every year. High monthly fees can make a cheap start more expensive than a larger one-off payment.", "So project every quote over three years. Then they become comparable."] },
      { h: "Questions to ask every supplier", p: ["Good suppliers answer these without hesitation:"], list: ["In whose name are domain and hosting registered?", "Which usage rights do I receive?", "What does a small change cost after launch?", "What happens if I want to switch supplier?", "Which third-party costs come on top?"] },
      { h: "Conclusion", p: ["A good price is one you can follow. It's better to start smaller on an extendable basis than with a large package whose features you don't use."] },
    ],
    related: ["pricing", "configurator", "services/webdesign"],
  },
  chatbot: {
    title: "AI assistant or chatbot: which suits your business?",
    metaDescription: "The difference between a rule-based chatbot and an AI assistant, typical use cases, limits and the duty to disclose.",
    lead: "Both sit at the bottom right of the website and answer questions. Behind them are different technologies with different consequences for cost and upkeep.",
    minutes: 4,
    sections: [
      { h: "The rule-based chatbot", p: ["It follows fixed paths and gives prepared answers. That's predictable, cheap to run and easy to check. With free wording it quickly reaches its limits.", "It fits if your customers have a few clearly distinct concerns, such as opening hours, an appointment request or directions."] },
      { h: "The AI assistant", p: ["It understands freely worded questions and composes its own answers. For these to be right it needs a maintained knowledge base and clear limits.", "It fits if questions vary widely, several languages are involved or enquiries should be completed in conversation."] },
      { h: "What to settle before you start", p: ["Technically, an assistant is quickly embedded. The work comes before that."], list: ["Which topics are off limits, such as legal or health questions?", "Who maintains the knowledge base?", "When is a human brought in?", "Where is input processed, and how long is it stored?", "What cost ceiling applies?"] },
      { h: "Disclosure is mandatory", p: ["Under Article 50 of the EU AI Act, people must be able to recognise that they are talking to an AI system unless that is obvious. This duty has applied since August 2026. A clear notice in the chat window is the fair solution anyway.", "This article is general information, not legal advice."] },
    ],
    related: ["services/assistants", "ai", "services/consulting"],
  },
  automation: {
    title: "Which processes are suitable for automation",
    metaDescription: "A simple method for finding suitable workflows: frequency, clarity of rules, consequences of errors. With a checklist and typical mistakes.",
    lead: "Not everything that annoys you should be automated. Four questions are enough for a good first selection.",
    minutes: 3,
    sections: [
      { h: "Four questions for choosing", p: ["Keep pen and paper handy for a week and note recurring tasks. Then check each one against these questions:"], list: ["How often does the task occur?", "Does it follow clear rules you could write down?", "What happens if something goes wrong?", "Is the necessary data available digitally?"] },
      { h: "Good first candidates", p: ["Frequent, rule-based and with minor consequences if something fails: receipts, appointment reminders, transferring form entries to a customer list.", "Less suitable to begin with are pricing decisions, complaints and anything that needs tact. A system can prepare these; a person should decide."] },
      { h: "The most common mistake", p: ["Automation doesn't make an unclear workflow clearer, only faster. So remove unnecessary steps first.", "The second most common mistake is missing oversight. Every automation needs a person who is told when it stops."] },
      { h: "Does it pay off?", p: ["A rough estimate: hours saved per month times hourly cost, minus running system costs. The AI ROI calculator does exactly that and discloses its assumptions. The result is a model calculation, not a promise."] },
    ],
    related: ["roi", "services/automation", "services/crm"],
  },
  localseo: {
    title: "Local SEO in Hannover: the basics",
    metaDescription: "How local businesses in and around Hannover can be found more easily: business profile, consistent data, location pages and reviews.",
    lead: "People who search “near me” usually want to buy, book or call soon. A few careful basics make you easier to find.",
    minutes: 4,
    sections: [
      { h: "Consistent business data", p: ["Name, address and phone number should be written the same way everywhere: on the website, in map apps and in directories. Differences confuse people and search systems."] },
      { h: "Maintain business profiles", p: ["The Google Business Profile is free and central to local search. You need to receive customers at your location or visit them. If you don't receive customers at the address, you state a service area instead of publishing the address.", "For Apple Maps you manage your listing through Apple Business, which replaced Apple Business Connect in 2026."] },
      { h: "Pages that truly deserve a location", p: ["One page for the List district, one for Linden, one for Laatzen, all with the same text: that helps nobody. A separate location page is only worthwhile if there's something specific to say, such as a project, a site or special conditions."] },
      { h: "Collect reviews fairly", p: ["Ask real customers for honest feedback after the job. Don't buy reviews and don't offer anything in return. Reply factually, even to criticism, and never mention customer data."] },
      { h: "Allow time", p: ["Changes don't take effect immediately, and nobody can guarantee a ranking. Review enquiries, calls and search terms every few months instead of checking your position daily."] },
    ],
    related: ["services/visibility", "check", "industries/trades"],
  },
};
