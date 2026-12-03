// English (US). Placeholders: {nome} = client name; {advisor} / {Advisor} = "your {nome} advisor" (lower / capitalized); {cur} = currency.
// Strings with <b> are trusted HTML (only from this file). Targets are reference objectives net of fees, NOT guarantees: compliance must approve before real use.
// Translation drafted for review by a native speaker and by compliance before client use.
window.I18N = {
  lang: "en", htmlLang: "en", locale: "en-US", currency: "$",
  ui: {
    nav: "Main", activeItem: "{nome} USA", activeShort: "USA",
    heroBtn1: "Discover my profile", heroBtn2: "See the strategies",
    estr: { eyebrow: "Three portfolios, one combination for each client", title: "Three portfolios that combine for your risk number.", sub: "Each portfolio can be invested on its own or combined with the others. Take the Risk Number scan and test to discover the combination that fits your profile." },
    card: { goal: "Reference net objective", vol: "Volatility", risk: "Risk number", pick: "I want this strategy" },
    info: { gestaoCard: "Understand how this strategy is managed", vol: "Understand why the portfolio rotates", perfis: "See the portfolios by profile", gestao: "See the management inside",
            arq: "See the note's architecture", deposito: "See how money flows in and who does what", terminal: "See what the firm monitors" },
    como: { eyebrow: "How it works", title: "From your profile to your investment, in three steps.",
            s1: ["Discover your profile", "Scan and get your Risk Number to see how much of your wealth makes sense abroad."],
            s2: ["Choose and allocate", "Pick the strategy and how much to allocate. You see everything before you decide."],
            s3: ["Invest with your advisor", "Purchase, monitoring and rebalancing with {advisor}."] },
    risk: { eyebrow: "Your international allocation profile", title: "Scan, answer and discover your Risk Number.",
            sub: "A short questionnaire made to explore: change your answers and watch your number change. With it, the conversation about how much to take abroad and which strategy to choose becomes concrete.",
            l1: "<b>Scan</b> the QR code with your phone camera.", l2: "<b>Answer</b> the questionnaire on the official platform and discover your Risk Number.", l3: "<b>Talk</b> to {advisor}, who receives your result.",
            consent: "When you finish, your result is sent to {advisor} for review, so they can guide your allocation. The Risk Number® is calculated on the platform of Nitrogen Wealth, Inc., owner of the trademark and the algorithm.",
            qrPlaceholder: "Risk Number QR code<br>(to be added)", qrAria: "Placeholder for the Risk Number QR code", qrAlt: "QR code to discover your Risk Number" },
    agir: { eyebrow: "Act now", title: "Choose, allocate, buy, refer and rebalance.",
            tabsAria: "Actions", tabs: { escolher: "Choose product", alocar: "Allocation", comprar: "Buy", indicar: "Refer", rebalancear: "Rebalance" },
            escolher: { qual: "Which strategy?", perfil: "Profile", email: "I want to receive this strategy's material", emailPh: "you@email.com", btn: "Get the material" },
            alocar: { rn: "My Risk Number (optional)", rnPh: "e.g. the number from the questionnaire", pat: "Financial assets ({cur})", pct: "How much abroad?", pctAria: "Percentage abroad", val: "Amount abroad:", btn: "Save simulation" },
            comprar: { estr: "Strategy", valor: "Investment amount ({cur})", valorPh: "e.g. 250000", nome: "Your name", btn: "Ask {advisor}" },
            indicar: { nome: "Name of the person you refer", contato: "Email or phone", btn: "Send referral" },
            rebal: { estr: "Strategy", peso: "Desired weight in the portfolio", pesoAria: "Desired weight", btn: "Request rebalancing" },
            demo: "Demonstration: the forms do not send or store any data.", toast: "Demonstration: nothing was sent." },
    advisor: { eyebrow: "Service", title: "Talk to {advisor}.", sub: "They follow your profile, your allocation and the next steps.", btn: "Talk now" },
    porTras: { eyebrow: "Behind it all", title: "How all of this works inside.",
               sub: "The architecture, the management and the firm's terminal, in a short presentation. On any topic of this page, the <b>i</b> button opens the right section, and inside it there is always a way back.", btn: "Open the presentation" },
    legal: "Demonstration page for discussion. Objectives are reference figures net of management and performance fees; they are not a guarantee or a promise of returns; past performance does not guarantee future results. Targets, products and operating flow are subject to legal and compliance review. Investing involves risks, including loss of capital and currency risk.",
    overlayAria: "Presentation: behind this page", frameTitle: "Presentation"
  },
  content: {
    advisorLabel: "your {nome} advisor",
    hero: { title: "Your wealth in dollars too, with the {nome} signature.", lead: "Three U.S. strategies, designed for each profile, followed by your {nome} advisor." },
    products: [
      { id: "fi", name: "{nome} US Fixed Income", profile: "Conservative", invests: "Treasuries, bonds and fixed-income ETFs, including from other countries.", goal: "Treasury + 2 to 3 p.p.", vol: 1, volLabel: "Very low", risk: 28, volNote: null },
      { id: "etf", name: "{nome} US ETFs", profile: "Moderate", invests: "Sector strategies with thematic ETFs, rotating across sectors.", goal: "Around 8% to 10% per year", vol: 2, volLabel: "Low", risk: 35, volNote: "Objective: volatility well below that of an S&P 500 ETF." },
      { id: "stk", name: "{nome} US Stocks", profile: "Aggressive", invests: "Selected U.S. stocks, with active rotation of positions.", goal: "S&P 500 + 5 p.p.", vol: 4, volLabel: "Medium-high", risk: 52, volNote: "Objective: volatility below that of the S&P 500." }
    ],
    gestao: { eyebrow: "How management decides", title: "The portfolio rotates between offense and defense, with the manager in command.",
      sub: "This rotation is what seeks to reduce volatility relative to the market. The machine reads the data; the final decision is the manager's and is recorded.",
      cards: [
        { t: "Offense", p: "In a favorable regime, the portfolio seeks momentum leaders within each sector, with prices inside the fundamental range and healthy vital signs." },
        { t: "Defense", p: "When the regime turns, the portfolio moves out of risk into defensive ETFs (Treasuries, bonds, TIPS, gold) and returns when the regime improves." },
        { t: "The manager's decision", p: "The manager decides whether to buy or not, and whether to build the portfolio or not. Every decision records who decided, when and with which data." } ] },
    nota: { eyebrow: "What you buy", title: "A {nome} note, listed, with daily pricing and liquidity.",
      sub: "A single security, with its own ISIN, listed in Vienna and settled via Euroclear. The issuer is independent: it issues the note and does not manage the money. Issuance, custody, execution, audit and pricing sit with different institutions.",
      cards: [
        { t: "Succession", p: "A listed security, simple to transfer and to leave as an inheritance." },
        { t: "Tax at redemption*", p: "Deferral thesis: the gain shows up when the note is sold or redeemed." },
        { t: "Liquidity", p: "T+3 to T+4 to execute and settle; at most 5 business days, no lock-up." },
        { t: "Daily pricing", p: "Unit value calculated every day and visible on Bloomberg." },
        { t: "Reports", p: "All portfolio reports, on demand." },
        { t: "Monitoring", p: "{Advisor} follows positions, decisions and risks, with a dedicated terminal." } ],
      rodape: "* Thesis, not a guarantee: depends on the classification of the instrument and on each investor's jurisdiction; this material is not legal, tax or accounting advice. The note is a limited-recourse obligation of the issuer and carries market, issuer and structure risk." }
  }
};
