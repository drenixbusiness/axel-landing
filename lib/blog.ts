// Blog posts. Plain data, rendered by app/blog. Each post is tied to one service, which the article
// page links to at the end. Dates are ISO (yyyy-mm-dd); the newest post is featured on /blog.
import type { IconName } from "./services";

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "quote"; text: string }
  | { t: "tip"; title: string; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  art: IconName;
  /** slug of the service in lib/services.ts this post leads to */
  service: string;
  body: Block[];
};

const p = (text: string): Block => ({ t: "p", text });
const h2 = (text: string): Block => ({ t: "h2", text });
const ul = (...items: string[]): Block => ({ t: "ul", items });
const ol = (...items: string[]): Block => ({ t: "ol", items });
const quote = (text: string): Block => ({ t: "quote", text });
const tip = (title: string, text: string): Block => ({ t: "tip", title, text });

const POSTS: Post[] = [
  {
    slug: "where-do-your-leads-go",
    title: "Where do your leads go? The quiet leak in Telegram-first businesses",
    excerpt:
      "Messages in three chats, calls on two phones, a notebook on the manager's desk. Most businesses don't lose customers to competitors. They lose them between conversations.",
    date: "2026-12-08",
    category: "CRM",
    art: "crm",
    service: "crm-systems",
    body: [
      p("Here's a scene that plays out in a lot of growing businesses. A customer writes on Telegram on Friday evening asking about prices. The manager who usually answers is off. On Monday the message is buried under forty others. By Tuesday the customer has bought from someone who replied first."),
      p("Nobody did anything wrong, exactly. There just wasn't a system. And that's the leak: not a dramatic failure, but a steady trickle of people who were ready to buy and simply got forgotten."),
      h2("Do the maths with your own numbers"),
      p("Take an ordinary week. Count the enquiries that came in through Telegram, Instagram, the website form and phone calls. Now count how many got a reply within an hour, and how many turned into a sale."),
      p("A simple example: 50 enquiries a week, and one in five slips through the cracks. That's 10 people a week, around 40 a month, who wanted something from you. Even if only a few of them would have bought, that's real money lost to disorganisation rather than to competition."),
      h2("Signs you've outgrown chats and spreadsheets"),
      ul(
        "Nobody can say, without searching, how many new enquiries came in this week",
        "Two managers sometimes answer the same customer, or nobody does",
        "Follow-ups depend on someone remembering",
        "When a manager goes on holiday, their customers go quiet too",
        "You can't tell which channel brings the customers who actually pay",
      ),
      h2("What a CRM actually does"),
      p("Forget the enterprise image. For a small business, a CRM is simply one place where every enquiry lands, gets an owner and moves through clear stages: new, contacted, offer sent, paid."),
      p("The useful part is what happens on its own:"),
      ul(
        "Telegram messages, website forms and calls create a card automatically",
        "The right manager is notified and the clock starts",
        "If nobody replies within, say, 15 minutes, someone gets a reminder",
        "Customers receive confirmations and reminders without anyone typing them",
        "You see the week's numbers on one screen instead of asking around",
      ),
      tip("Start with the pipeline, not the software", "Before choosing any tool, write down on paper the stages a customer goes through with you. If the process is unclear on paper, software will only make the confusion faster."),
      h2("Off-the-shelf or custom?"),
      p("Ready-made CRMs are fine when your process looks like everyone else's. A custom one starts to make sense when you need deep Telegram integration, local payments such as Payme or Click, Uzbek and Russian interfaces for your team, or a workflow that is specific to you: a clinic's appointments, a logistics company's shipments, a school's enrolments."),
      p("The right answer depends on your process and your volume, not on fashion. A good partner will tell you honestly when a ready-made tool is enough."),
      h2("A first step you can take this week"),
      p("Pick one channel, usually Telegram, and for seven days log every enquiry in a single shared table: time in, who answered, how long it took, what happened. At the end of the week you'll know exactly how big your leak is. Then you can decide how much it's worth to fix it."),
    ],
  },
  {
    slug: "your-website-has-five-seconds",
    title: "Your website has five seconds. Here's what visitors decide in them",
    excerpt:
      "Before anyone reads your About page, they have already judged three things: what you do, whether they can trust you, and what to do next. Here is how to win those five seconds.",
    date: "2026-12-03",
    category: "Websites",
    art: "code",
    service: "web-development",
    body: [
      p("Open your website on your phone, on mobile data, and count to five. That's roughly how long a new visitor gives you before deciding whether to stay or go back to the search results. They don't read in those seconds. They scan, and they answer three questions without noticing they're asking them."),
      h2("Question one: is this what I'm looking for?"),
      p("The top of your homepage has one job: say what you do, for whom, in the words a customer would use. “Innovative solutions for your success” tells a visitor nothing. “Same-day courier delivery across Tashkent” tells them everything."),
      p("A quick test: cover your logo and show the first screen to someone who has never heard of you. If they can't say what you sell in one sentence, neither can your customers."),
      tip("Write it the way customers search", "If people type “dentist near Chilonzor” or “buy coffee beans online”, those words belong on your page. It helps people, and it helps Google."),
      h2("Question two: can I trust them?"),
      p("Trust is built from small signals that add up: real photos instead of stock images, prices or at least price ranges, a phone number that's easy to tap, an address, reviews with names. Each one removes a reason to leave."),
      p("Speed is a trust signal too. A slow site feels neglected, the way a shop with a dusty window does. Usually the cause is ordinary: oversized photos, too many plugins, a cheap overloaded server. All of it is fixable."),
      ul(
        "A phone number and a Telegram link in the header or footer",
        "Real photos of your team, your premises or your work",
        "Prices, or “from” prices, for your main services",
        "Reviews or client names, shared with their permission",
        "Pages that open in a couple of seconds on mobile data",
      ),
      h2("Question three: what do I do now?"),
      p("The most common mistake we see isn't bad design. It's a page that ends without telling the visitor what to do. Every page should lead to one main action: call, message on Telegram, book, buy, request a quote. Make that button visible without scrolling, and repeat it at the bottom."),
      p("Then make the action easy. A contact form with twelve fields is a small wall. A name, a phone number and an optional message are enough to start a conversation."),
      h2("Most of your visitors are on a phone"),
      p("It's tempting to approve a new website on a big office monitor. Your customers won't see it that way. Check every page on an ordinary phone: can you read the text without zooming, tap buttons without hitting the wrong one, reach the phone number with your thumb?"),
      quote("A website isn't finished when it looks good on the designer's screen. It's finished when a customer can use it on a bus, with one hand."),
      h2("The five-second fix list"),
      ol(
        "Rewrite the headline so a stranger understands what you do",
        "Put one clear call to action on the first screen",
        "Replace stock photos with real ones, even good phone photos",
        "Compress images and test the speed on mobile data",
        "Put your phone number and Telegram where thumbs can reach them",
      ),
      p("None of this needs a full redesign. A week of focused work on an existing site often makes a bigger difference than a new one. If you'd like a second pair of eyes, send us your link and we'll tell you what we'd change first."),
    ],
  },
  {
    slug: "small-automations-that-save-a-day",
    title: "Five small automations that give your team back a day every week",
    excerpt:
      "Copying orders into spreadsheets, sending the same reminder for the hundredth time, chasing payments by hand. Small, boring tasks quietly eat hours. Here are five you can hand over to software this month.",
    date: "2026-11-28",
    category: "Automation",
    art: "briefcase",
    service: "business-support",
    body: [
      p("Ask any team where their time goes and you'll hear about big projects. Watch them work for a day and you'll see something else: copying data from one place to another, writing the same message again, checking whether something has been paid. Each task takes two minutes. Done fifty times a week by four people, they add up to days."),
      p("Automation sounds like a big IT project. Often it's the opposite: small connections between tools you already use. Here are five that pay off quickly in almost any business."),
      h2("1. Enquiries that file themselves"),
      p("Every website form, Telegram message and missed call becomes a record in one place, with the source noted and a manager assigned. No more copying from chats into a spreadsheet at the end of the day, and no more “I thought you answered that one”."),
      h2("2. Reminders customers actually read"),
      p("Appointments, deliveries, payment dates: send the reminders automatically, by Telegram or SMS, at the right moment. Clinics and salons get fewer no-shows, shops get fewer “where is my order?” calls, and nobody on the team has to remember to send anything."),
      h2("3. Invoices and payment tracking"),
      p("Generate invoices from a template with the customer's details already filled in, send them with a payment link, and mark them paid when the money arrives. The weekly “who still owes us?” meeting becomes a glance at a list."),
      h2("4. Reports that write themselves"),
      p("If someone spends Monday morning building last week's sales report, that's a job for software. Connect the data once, and the report is waiting in your inbox or Telegram every Monday at nine, in the same format every time."),
      h2("5. Stock and order alerts"),
      p("Get a message when a popular item runs low, when a large order comes in, or when an order has been sitting untouched for too long. Problems get caught while they're still small."),
      tip("How to pick the first one", "Ask your team which task they'd most like to never do again. The one with the loudest answer, done most often, is your first automation."),
      h2("What it takes"),
      p("Most of these use tools you already have: your CRM, Telegram, Google Sheets, your accounting software, joined together with small scripts or integrations. The real work is understanding the process properly. The code is usually the easy part."),
      h2("Start with a time log"),
      ol(
        "For one week, have everyone note their repetitive tasks and how long they take",
        "Add up the hours for each task",
        "Automate the biggest one, measure the time saved, then move to the next",
      ),
      p("Saving four people two hours a week each gives the team a full working day back, every week. That's a day for customers, for sales, or simply for going home on time."),
    ],
  },
  {
    slug: "app-or-website",
    title: "App or website? Five questions to answer before you spend a cent",
    excerpt:
      "A mobile app feels like the grown-up move. Sometimes it is. Sometimes a fast mobile website does the same job for a fraction of the cost. Here's how to tell which one you need.",
    date: "2026-11-24",
    category: "Mobile apps",
    art: "phone",
    service: "mobile-apps",
    body: [
      p("“We need an app” is one of the most common things we hear in a first meeting. Fair enough: apps feel serious, they sit on the customer's home screen, and competitors seem to have them. But an app is a product you'll maintain for years, not a one-off purchase. So before building one, it's worth answering five honest questions."),
      h2("1. How often will people use it?"),
      p("Apps earn their place through repeat use. Ordering lunch, booking a weekly class, tracking a delivery, checking a loyalty balance: things people do again and again. If customers come to you twice a year, they won't keep your app installed, and a good mobile website will serve them better."),
      h2("2. Does it need the phone itself?"),
      p("Push notifications, the camera, location, offline mode, Face ID, Bluetooth devices: this is where native apps shine. If your idea depends on them, an app makes sense. If it's mostly information, a catalogue and a contact button, a website does the job without asking anyone to download anything."),
      h2("3. Will people find it?"),
      p("A website can be found on Google by someone who has never heard of you. An app has to be discovered, downloaded and opened, and every step loses people. Apps work best for customers you already have, websites for the ones you're still looking for. That's why most businesses need the website first."),
      h2("4. Who will look after it?"),
      p("Phones get new operating systems every year, app stores change their rules, and bugs appear on devices nobody tested. Plan for regular updates from day one, with a budget to match. An app that worked perfectly at launch and was never touched again usually stops working well within a year or two."),
      h2("5. What does success look like in numbers?"),
      p("“Having an app” isn't a goal. “A third of repeat orders coming through the app within six months” is. Write down the number you want to move, and it will tell you which features matter and which are decoration."),
      tip("The middle road", "Many projects start as a fast, mobile-first website that can be saved to the home screen, and become a full app once the usage numbers say it's worth it. You learn what customers want before paying for both."),
      h2("When an app is clearly right"),
      ul(
        "Customers use your service weekly or more often",
        "You need notifications, location or the camera",
        "You run bookings, orders or a loyalty programme that repeat",
        "You already have loyal customers to bring to it",
      ),
      h2("When to start with a website"),
      ul(
        "People find you through Google, maps or ads",
        "Most visits are one-off: a question, a quote, a booking",
        "The budget is limited and you need to start selling soon",
      ),
      p("Not sure which side you're on? Tell us what your customers do most often and we'll help you choose, even if the answer is “not an app yet”."),
    ],
  },
  {
    slug: "domain-hosting-ssl-basics",
    title: "The expired domain problem: boring IT that can take your business offline",
    excerpt:
      "Domains, hosting and SSL certificates are invisible until the day they stop working. Then your website, your email and your customers' trust go with them. A plain-language guide to owning them properly.",
    date: "2026-11-19",
    category: "Hosting",
    art: "globe",
    service: "domains-hosting",
    body: [
      p("It usually starts with an email nobody reads: “Your domain will expire in 30 days.” It lands in the inbox of a freelancer who built the site three years ago, or a former employee, or a spam folder. A month later the website shows an error, the company email bounces, and someone spends a frantic week trying to prove who owns the name."),
      p("The frustrating part is that it's entirely preventable. Here's what every business owner should know about the three things that keep a website online."),
      h2("The domain: your address"),
      p("Your domain, yourcompany.uz or yourcompany.com, is rented rather than bought, usually by the year. Whoever's name is on the registration controls it. So the first rule is simple: the domain must be registered to your company, with an email address you control, not to the developer or a former manager."),
      ul(
        "Check who the registered owner is, today",
        "Turn on auto-renewal and keep a valid payment method on file",
        "Send renewal notices to a shared company address, not a personal inbox",
        "If you sell locally, secure your .uz name as well as the .com",
      ),
      h2("Hosting: the building your site lives in"),
      p("Hosting is the server that stores your website and shows it to visitors. Cheap shared hosting puts hundreds of sites on one machine: fine for a small brochure site, painful for an online store at the end of the month. Signs you've outgrown yours: slow pages at busy times, unexplained downtime, and a support team you can't reach."),
      p("Whatever you use, ask two questions. Where are the backups, and how quickly can the site be restored from them? If nobody can answer, you don't have backups. You have hope."),
      h2("SSL: the padlock"),
      p("The padlock in the address bar means the connection is encrypted. Without it, browsers warn visitors that your site is “Not secure”, and forms can expose what people type. Certificates are often free now and can renew automatically. When one expires anyway, the warning page appears instantly, and it scares customers away fast."),
      h2("Email on your own domain"),
      p("Writing from name@yourcompany.uz instead of a free mailbox looks more professional, and more importantly, the mailboxes belong to the company: when someone leaves, their correspondence stays. Set up the records that prove your emails are genuine (SPF, DKIM and DMARC), so your offers don't end up in spam."),
      tip("Keep a one-page IT passport", "Write down where your domain, hosting, email and DNS are managed, who has access, and when each renews. Keep it somewhere safe. If your developer disappears tomorrow, this page saves you weeks."),
      h2("A ten-minute check you can do today"),
      ol(
        "Look up when your domain expires and who it's registered to",
        "Make sure renewal reminders go to an address someone reads",
        "Click the padlock on your site and check when the certificate expires",
        "Ask your developer or host where the latest backup is",
        "Write the answers down in one place",
      ),
      p("If any of these steps ends in “I'm not sure”, start there. It's the least exciting part of having a website, and the part that hurts most when it fails."),
    ],
  },
  {
    slug: "a-logo-is-not-a-brand",
    title: "A logo is not a brand. What a small business really needs on day one",
    excerpt:
      "You can spend weeks choosing a logo and still look inconsistent everywhere else. Here's the short list of brand basics that make a small company look established from the start.",
    date: "2026-11-14",
    category: "Branding",
    art: "pen",
    service: "logo-branding",
    body: [
      p("Think of a business you trust without ever having thought about why. You probably couldn't draw its logo from memory. What you remember is how it feels: the colours on the sign, the tone of its messages, the way everything looks like it belongs together. That feeling is the brand. The logo is just its signature."),
      p("This matters for small companies because the logo is where most of the budget goes, while the things customers actually notice stay improvised: a different font on every flyer, five shades of “our blue”, a Telegram channel that sounds nothing like the website."),
      h2("The day-one brand kit"),
      p("You don't need a hundred-page brand book. You need a handful of decisions, written down and used every time:"),
      ul(
        "A logo in a few versions: full, compact, and an icon that works as a profile picture",
        "Two or three colours with exact codes, so print and screens match",
        "One or two fonts, with simple rules for headings and text",
        "A short note on tone: how you talk to customers, and what you never say",
        "Templates for what you make every week: social posts, price lists, invoices",
      ),
      h2("Test the logo where it will actually live"),
      p("Logos are designed on big screens, but people meet them as a small circle in a Telegram chat, a stamp on a receipt, a sign seen from across the street. Before approving one, look at it small, in a single colour, on light and dark backgrounds. If it falls apart at the size of a profile photo, it will fall apart where it matters most."),
      tip("The squint test", "Shrink the logo to the size of a fingernail and squint. If you can still recognise it, it's strong. If it turns into a smudge, simplify."),
      h2("Consistency beats brilliance"),
      p("A modest logo used the same way everywhere builds more recognition than a brilliant one used differently each time. Every time a customer sees the same colours, the same voice and the same layout, the memory gets a little stronger. Every inconsistency resets it a little."),
      p("That's why templates are worth more than they look. When your team posts on Instagram or prints a price list, they shouldn't have to make design decisions. The template has already made them."),
      h2("A name and a story, in one sentence"),
      p("The best small brands can explain themselves in one sentence: who they help and what makes them different. Write yours down before you brief a designer. The logo will be better for it, because the designer will know what it has to say."),
      h2("Where to start"),
      ol(
        "Gather everything you use today: signs, cards, posts, the website",
        "Lay it all out side by side and circle what doesn't match",
        "Decide on colours, fonts and tone, then redo the most-seen items first",
      ),
      p("Branding isn't about looking expensive. It's about looking like the same company every time someone meets you, and that alone puts you ahead of much of the market."),
    ],
  },
  {
    slug: "test-a-startup-idea-in-six-weeks",
    title: "Build less, learn faster: testing a startup idea in six weeks",
    excerpt:
      "Most new products don't fail because the code was bad. They fail because nobody wanted them. Here's a six-week plan to find out before you spend your savings.",
    date: "2026-11-10",
    category: "Startups",
    art: "rocket",
    service: "startup-support",
    body: [
      p("A founder comes to a first meeting with a fifty-page specification: dozens of screens, an admin panel, three user roles, a recommendation engine. It's a year of work. The first question worth asking is always the same: what do we need to learn before building any of it?"),
      p("The biggest risk for a new product isn't technical. It's spending a year building something people politely ignore. An MVP, a minimum viable product, exists to test that risk as cheaply and quickly as possible."),
      h2("Week 1: name your riskiest assumption"),
      p("Every idea rests on a few beliefs. “Clinics will pay monthly for online booking.” “Parents will order school lunches through an app.” Find the one that, if it's wrong, sinks everything. That is what your first six weeks should test, and nothing else."),
      h2("Week 2: talk to real people"),
      p("Have ten conversations with people who would be your customers. Don't pitch. Ask about the problem: how they handle it today, what it costs them, what they've already tried. If nobody cares enough to have tried anything, that's important news, and it cost you nothing."),
      tip("The question that cuts through", "Instead of “Would you use this?”, ask “When did you last deal with this problem, and what did you do?” Past behaviour is honest. Predictions about the future are polite."),
      h2("Week 3: a landing page with a real offer"),
      p("Describe the product as if it already existed, with a price and one button: pre-order, join the waiting list, book a demo. Send some traffic to it through ads, communities or your own network. Clicks and sign-ups are cheap signals compared with months of development."),
      h2("Weeks 4 and 5: build the smallest thing that delivers value"),
      p("Not the platform, the core. If your product is a booking system, the MVP might be a simple booking page and a Telegram bot that notifies the clinic, with you doing some steps by hand behind the scenes. Customers don't care how it works yet. They care whether it solves their problem."),
      ul(
        "One type of user, not three",
        "One main flow, done well",
        "Manual work behind the scenes wherever it saves weeks of code",
        "Basic analytics, so you can see what people actually do",
      ),
      h2("Week 6: measure and decide"),
      p("Put the product in front of the people who signed up. Watch what they use, where they get stuck, and whether anyone pays or comes back. Then decide: keep going, change direction, or stop. All three are good outcomes compared with finding out a year later."),
      quote("An MVP isn't a cheap version of your product. It's the fastest honest answer to the question: should this product exist?"),
      h2("What to build next"),
      p("If the signals are good, you now have something more valuable than a specification: evidence. Real usage shows which features to build next, and it makes conversations with investors and partners much easier. The fifty-page document can wait. Most of it will change anyway."),
    ],
  },
];

/** Newest first. */
export const posts: Post[] = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/** About 220 words a minute, never under two. */
export function readMinutes(post: Post) {
  const text = post.body
    .map((b) => (b.t === "ul" || b.t === "ol" ? b.items.join(" ") : b.t === "tip" ? `${b.title} ${b.text}` : b.text))
    .join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 220));
}

/** "8 Dec 2026": fixed locale, so server and client agree. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[m - 1]} ${y}`;
}
