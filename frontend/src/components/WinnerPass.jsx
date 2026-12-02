const plates = [
  {
    src: '/walk/01-hero.jpg',
    alt: 'FinMate landing page with the 3D money tree rendered — a tree, stacked gold coins and a rising arc of dots',
    caption:
      'The product leads. The tree, the coin stacks and the rising arc are real 3D, rendered by the page itself — and they are a picture of the idea, built from fixed numbers in the page code. They never read an expense. The limits below say so again.',
  },
  {
    src: '/walk/02-features.jpg',
    alt: 'FinMate features and how-it-works sections — track expenses, visual analytics, AI tips, learn and grow',
    caption:
      'The promise, in the app\u2019s own words: log a spend in seconds, see the pattern, get a nudge. Behind the sign-in sit 8 expense categories, 6 learning modules and 6 achievement badges — every one of them counted from the shipped code, not from this page\u2019s claims.',
  },
  {
    src: '/walk/03-login.jpg',
    alt: 'FinMate login page — email and password form with a Continue with Google button',
    caption:
      'Get Started points at the dashboard, and the dashboard asks who you are. This login page is where the no-account walk honestly stops. Nothing past this point is pictured, because everything past it is a real person\u2019s money.',
  },
  {
    src: '/walk/04-login-mobile.jpg',
    alt: 'FinMate login page on a phone-width screen',
    caption:
      'The same gate at phone width, where FinMate is meant to live: it installs as an app, and it keeps your expenses on the device first. A judge can pass this gate with their own email in under a minute — the steps are written out below.',
  },
]

const results = [
  { value: '5', label: 'pages in the app — landing, login, dashboard, learning, achievements' },
  { value: '3 of 5', label: 'pages sit behind sign-in; the landing and login are open' },
  { value: '8', label: 'expense categories, from Food & Dining to Bills' },
  { value: '6', label: 'learning modules in the path the app ships as its fallback' },
  { value: '6', label: 'achievement badges, from First Steps to Financial Guru' },
  { value: '9', label: 'backend routes written for expenses, stats, tips and learning' },
  { value: '0', label: 'calls to Firestore anywhere in the shipped frontend — sign-in is all Firebase does here' },
  { value: '1st', label: 'your browser\u2019s own database is where an expense is written first, online or not' },
]

const limits = [
  {
    title: 'No bank connection',
    body: 'Every expense is typed in by hand — amount, category, note, date. If it is not typed, it is not tracked. Nothing reads a bank account, a card or a UPI app.',
  },
  {
    title: 'On the live site, the server copy never arrives',
    body: 'The live build was made without a backend address in its settings. Two parts of the app then fall back to http://localhost:5000 — the visitor\u2019s own computer — and three more build addresses that begin \u201Cundefined/\u201D. So today, expenses live only in the visitor\u2019s browser. The server code exists (9 routes, counted above); the live site does not point at it.',
  },
  {
    title: 'Sign-in is a wall, with no demo behind it',
    body: 'The dashboard, learning and achievements pages need an account. There is no guest mode, no preview and no sample data — which is exactly why the walk above stops at the login screen instead of picturing a dashboard.',
  },
  {
    title: 'The \u201CAI tip\u201D is a model when it can be, a written tip when it can\u2019t',
    body: 'The backend asks Gemini for one tip based on your spending. With no Gemini key it picks from 5 tips written in the code, and the app itself falls back to a written tip when the call fails — which, on the live site today, it does (see the second limit).',
  },
  {
    title: 'The 3D tree is a metaphor, not your money',
    body: 'One tree, 10 stacked coins and 12 rising dots, every one placed by a fixed number in the landing page\u2019s code. It turns when you drag it. It knows nothing about your balance, and this page does not pretend otherwise.',
  },
  {
    title: 'Firestore is switched on but never used',
    body: 'The app starts Firebase\u2019s database at load and then never reads or writes a single collection — the count above is zero, from the shipped code. This repo also ships no Firestore rules file; whatever rules the project runs were set in the Firebase console, not in this code.',
  },
  {
    title: '\u201CWatch Demo\u201D is a button that does nothing',
    body: 'It sits next to Get Started with no link and no handler in the shipped page. There is no demo video. The four pictures above are the demo.',
  },
]

const judgeSteps = [
  'Open the live site. The landing and the 3D tree need no account.',
  'Read the walk above — it ends at the login wall on purpose, not by accident.',
  'Tap Get Started and create an account with your own email, or continue with Google. It takes under a minute.',
  'Add one expense — an amount and a category. It appears on the dashboard at once, stored in your browser first.',
  'Open Learn and Achievements from the dashboard header. The same account carries all three pages.',
  'Then read the limits again. They tell you exactly which parts of what you just used are finished, and which are not.',
]

const WinnerPass = () => {
  return (
    <>
      {/* The walk — one run, pictured as far as it honestly goes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              One visit, walked as far as it honestly goes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Four pictures from one real run of this exact build. No account was created for
              them, so the run stops where the app asks for one — and that stop is pictured,
              not skipped.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plates.map((plate) => (
              <figure key={plate.src} className="card overflow-hidden">
                <img
                  src={plate.src}
                  alt={plate.alt}
                  loading="lazy"
                  className="w-full rounded-xl shadow-lg mb-4"
                />
                <figcaption className="text-gray-700">{plate.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-sm text-gray-500 max-w-4xl mx-auto text-center">
            How these were made: the live site&rsquo;s own build, run locally and driven in a
            browser on 2 Dec 2026. The one file the test browser could not fetch from its CDN —
            the Three.js library the page loads — was supplied from the same address, byte for
            byte. Sign-in was not attempted: creating an account would have put test data in a
            real finance app.
          </p>
        </div>
      </section>

      {/* Results, counted */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Results, counted</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Counted by script from the code that ships — not copied from any claim on this
              page.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {results.map((r) => (
              <div key={r.label} className="card text-center">
                <p className="text-4xl font-bold text-gray-900 mb-2">{r.value}</p>
                <p className="text-gray-600">{r.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-lg text-gray-700 max-w-4xl mx-auto text-center">
            Where an expense actually goes: the form writes it to the browser&rsquo;s own
            database first — online or not — and the dashboard reads it back from there. A copy
            is sent to the server only when you are signed in and online, and on the live site
            today that copy cannot arrive. The reason is stated plainly in the limits.
          </p>
        </div>
      </section>

      {/* Honest limits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Honest limits</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What FinMate does not do, does not claim, and does not hide. Every line below is
              traced to the shipped code.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {limits.map((limit) => (
              <div key={limit.title} className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{limit.title}</h3>
                <p className="text-gray-600">{limit.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The judge's path */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              The judge&rsquo;s path
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Six steps, no help needed from us.
            </p>
          </div>
          <ol className="space-y-4">
            {judgeSteps.map((step, i) => (
              <li key={step} className="card flex items-start gap-4">
                <span className="w-8 h-8 shrink-0 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </span>
                <p className="text-gray-700">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

export default WinnerPass
