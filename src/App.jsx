import { Component } from 'preact';

const { Button, Chip, DayMarks, DisclosureRow, IconButton, ListGroup, ListRow, Logo, QuestRow, SectionLabel, SegmentedControl, Select, StreakLink, SunMark, SunProgress, TextField } = window.Ember;

const up = (risen) => `translateY(${Math.round((1 - risen) * 1000) / 10}%)`;

// Hero: three quests, one sun
const TRIES = [['Up by 07:00', 'Routine', 20], ['20 minute walk', 'Cardio + Calm', 30], ['Read 10 pages', 'Learn', 20]];
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const LISTS = {
  Body: [['20 minute walk', 'Cardio + Calm, every day', 30], ['Yoga class', 'Flexibility + Calm, once a week', 40], ['Sleep 7 hours', 'Care, every day', 30], ['3 sets of press-ups', 'Strength, 3 times a week', 10], ['Drink 2 litres of water', 'Care, every day', 10], ['Stretch for 5 minutes', 'Flexibility, every day', 10]],
  Mind: [['Read 10 pages', 'Learn, every day', 20], ['Meditate for 10 minutes', 'Calm, every day', 20], ['5 minute sketch', 'Create, every day', 10], ['10 minute language lesson', 'Learn, every day', 20], ['25 minutes of focus', 'Focus, 3 times a week', 30], ['Journal three lines', 'Calm, every day', 10]],
  Discipline: [['Up by 07:00', 'Routine, every day', 20], ['Phone away by 22:00', 'Limits, every day', 30], ['No alcohol', 'Limits, every day', 30], ['Make the bed', 'Routine, every day', 10], ['Tidy for 10 minutes', 'Upkeep, every day', 20], ['No takeaway', 'Limits, every day', 20]],
  Social: [['Call a friend or family', 'Connect, once a week', 20], ['Volunteer for 2 hours', 'Give, once a week', 60], ['Family dinner, phones away', 'Connect, once a week', 40], ['Pay a compliment', 'Give, 3 times a week', 10], ['Check in on someone', 'Give, once a week', 20], ['See a friend', 'Connect, once a week', 40]]
};
const QUESTS = { All: [LISTS.Body[0], LISTS.Mind[0], LISTS.Discipline[1], LISTS.Social[0], LISTS.Discipline[3], LISTS.Body[1]], ...LISTS };

const RANKS = [['Spark', 1], ['Kindled', 5], ['Steady Flame', 10], ['Bright Flame', 15], ['Blaze', 20], ['Beacon', 30], ['Sunrise', 40], ['High Sun', 50]];

// Options shown in the example phones
const whens = ['Morning', 'Lunch', 'Evening', 'All day'], often = ['Every day'], fors = ['30 days'];
const paths = ['Step up', 'Extend'], lens = ['7 days', '14 days', '30 days', '60 days'];

export class App extends Component {
  state = { tries: [false, false, false], week: [1, 1, 0, 1, 1, 0, 1], cat: 'All', menu: false, low: false };

  componentDidMount() {
    // The ranks rise once, the first time they scroll into view. They wait below the horizon only if they start off screen.
    const el = document.getElementById('ranks'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still && 'IntersectionObserver' in window && el.getBoundingClientRect().top > innerHeight) {
      this.setState({ low: true });
      const seen = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { this.setState({ low: false }); seen.disconnect(); } }, { threshold: 0.4 });
      seen.observe(el);
    }
  }

  render(_, s) {
    const n = s.tries.filter(Boolean).length, any = n > 0;
    const xp = TRIES.reduce((sum, quest, i) => sum + (s.tries[i] ? quest[2] : 0), 0);
    const sky = n === 3 ? 'light' : 'dark', sunAt = up([0.5, 0.67, 0.84, 1][n]), glint = `scaleX(${[1, 1.12, 1.24, 1.28][n]})`;
    const again = () => this.setState({ tries: [false, false, false] });
    const tries = TRIES.map(([title, kind, xp], i) => ({ title, kind, xp, done: s.tries[i], toggle: (v) => this.setState((o) => ({ tries: o.tries.map((t, j) => (j === i ? v : t)) })) }));
    const dayNote = n === 3 ? 'Full day. That’s 90 XP, with 20 of it for finishing everything.' : any ? `${n} of 3 done, ${xp} XP so far` : '0 of 3 done';

    // Missed days: a 7 day quest needs 4
    const did = s.week.filter(Boolean).length;
    const week = WEEK.map((label, i) => ({ label, on: !!s.week[i], flip: () => this.setState((o) => ({ week: o.week.map((w, j) => (j === i ? 1 - w : w)) })) }));
    const marks = s.week.join(''), kept = `${did * 30} XP`, verdict = did >= 4 ? 'Quest complete' : 'Quest not finished';
    const verdictNote = did >= 4
      ? `${did === 7 ? 'All 7 days.' : `You did ${did} of 7 days, and 4 was enough.`} Step up to 40 minutes or go again.`
      : `You did ${did} of 7 days, ${4 - did} short. Extend it by 7 days to make ${did === 3 ? 'it' : 'them'} up, or try again.`;

    const chips = Object.keys(QUESTS).map((label) => ({ label, on: s.cat === label, pick: () => this.setState({ cat: label }) }));
    const rows = QUESTS[s.cat].map(([name, hint, xp]) => ({ name, hint, xp: `+${xp} XP` }));
    const rankClass = s.low ? 'w-ranks is-low' : 'w-ranks';
    const ranks = RANKS.map(([name, level], i) => ({ name, level, at: up(0.16 + i * 0.12), wait: s.low ? '0ms' : `${i * 60}ms` }));
    const menu = s.menu, menuLabel = menu ? 'Close' : 'Menu', toggleMenu = () => this.setState({ menu: !menu }), closeMenu = () => this.setState({ menu: false });

    return (
      <div class="em-root" data-theme="light" style="min-height: 100%; overflow-x: clip">
      <a class="w-skip" href="#main">Skip to the main content</a>
      <header id="top" class="w-sky" data-theme={sky} style="border: 0">
      <div class="w-wrap" style="position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; min-height: 88px">
        <a href="#top" class="w-link" aria-label="Halfsun, back to the top"><Logo size={36} /></a>
        <nav aria-label="Main" class="w-only-l" style="display: flex; align-items: center; gap: 32px">
          <a class="w-link" href="#how">How it works</a>
          <a class="w-link" href="#missed">Missed days</a>
          <a class="w-link" href="#quests">Quests</a>
          <a class="w-link" href="#questions">Questions</a>
        </nav>
        <button type="button" class="em-btn em-btn--secondary w-menu w-only-s" aria-expanded={menu} aria-controls="w-menu" onClick={toggleMenu}>{menuLabel}</button>
      </div>
      {menu && <>
      <nav id="w-menu" aria-label="Main" class="w-only-s w-in" style="position: relative; z-index: 2; flex-direction: column; padding: 0 20px 16px" onClick={closeMenu}>
          <a class="w-link" style="min-height: 48px; font-size: 17px; border-bottom: 1px solid var(--line)" href="#how">How it works</a>
          <a class="w-link" style="min-height: 48px; font-size: 17px; border-bottom: 1px solid var(--line)" href="#missed">Missed days</a>
          <a class="w-link" style="min-height: 48px; font-size: 17px; border-bottom: 1px solid var(--line)" href="#quests">Quests</a>
          <a class="w-link" style="min-height: 48px; font-size: 17px; border-bottom: 1px solid var(--line)" href="#questions">Questions</a>
      </nav>
      </>}
      </header>
      <main id="main">
      <div class="w-sky" data-theme={sky}>
      <div class="w-wrap w-hero">
        <div class="w-intro">
          <h1 class="w-h1">90 days<br />of small<br />quests</h1>
          <p class="w-lead" style="max-width: 27em">Halfsun turns the habits you keep meaning to start into daily quests. Tick them off and the sun comes up.</p>
          <div class="w-actions"><Button size="lg" href="#how">See how it works</Button><span class="body">Coming soon to iPhone</span></div>
        </div>
        <div class="w-track" aria-hidden="true"><div class="w-first"><div class="w-sun" style={`transform: ${sunAt}`} /></div></div>
      </div>
      </div>
      <div class="w-wrap w-water" style="padding-bottom: 24px">
        <section aria-labelledby="try" style="padding-top: 20px">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 44px">
            <h2 id="try" class="subhead">Try it: tick off a quest</h2>
            {any && <><div><Button variant="quiet" size="sm" onClick={again}>Start again</Button></div></>}
          </div>
          <div role="list" aria-label="Quests to try">
            {tries.map((q) => <QuestRow key={q.title} title={q.title} attribute={q.kind} xp={q.xp} done={q.done} onToggle={q.toggle} />)}
          </div>
          <p role="status" class="body" style="margin: 16px 0 0; color: var(--ink-muted)">{dayNote}</p>
        </section>
        <div class="w-glints" aria-hidden="true"><span style={`width: 78%; transform: ${glint}`} /><span style={`width: 50%; transform: ${glint}`} /><span style={`width: 22%; transform: ${glint}`} /></div>
      </div>
      <section id="how" class="w-sec" aria-labelledby="how-h"><div class="w-wrap">
      <h2 id="how-h" class="w-h2" style="max-width: 11em">Pick&nbsp;it, do&nbsp;it, step&nbsp;it&nbsp;up</h2>
      <ol class="w-phones" style="margin: 56px 0 0; padding: 0; list-style: none">
        <li class="w-step">
          <div class="w-phone" style="height: 360px" aria-hidden="true" inert=""><div class="w-screen">
            <div style="display: flex; justify-content: space-between; align-items: center; min-height: 44px"><span class="title">New quest</span><IconButton icon="close" label="Close" /></div>
            <div style="display: flex; flex-direction: column; gap: 16px; margin-top: 16px">
              <TextField label="Quest name" value="20 minute walk" id="p-name" />
              <SegmentedControl options={whens} value="Morning" fullWidth showLabel label="When" />
              <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
                <Select label="How often" options={often} value="Every day" />
                <Select label="For" options={fors} value="30 days" />
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center"><span class="subhead" style="color: var(--streak)">+30 XP each time</span><span class="body-sm" style="color: var(--ink-muted)">Cardio 20, Calm 10</span></div>
            </div>
          </div></div>
          <div style="border-top: 1px solid var(--ink); margin: 0 calc(clamp(24px, 4vw, 56px) / -2); padding: 24px calc(clamp(24px, 4vw, 56px) / 2) 0">
            <h3 class="title"><span style="color: var(--ink-muted); font-variant-numeric: tabular-nums">1</span>&ensp;Pick a quest and a length</h3>
            <p class="body" style="margin: 8px 0 0; line-height: 26px; color: var(--ink-muted); max-width: 30em">Choose from 190, or base your own on one of them. Each lasts 7, 14, 30 or 60 days.</p>
          </div>
        </li>
        <li class="w-step">
          <div class="w-phone" style="height: 440px" aria-hidden="true" inert=""><div class="w-screen">
            <div style="display: flex; justify-content: space-between; align-items: center"><span class="label" style="color: var(--ink-muted)">Day 12 of 90</span><StreakLink days="12" href="#how" /></div>
            <SunProgress title="Today" total={5} done={2} xp={40} note="Level 9, 60 XP to go" />
            <div style="margin-top: 8px">
              <QuestRow title="20 minute walk" attribute="Cardio + Calm" when="Morning" xp="30" done={false} />
              <QuestRow title="Phone away by 22:00" attribute="Limits" when="Evening" xp="30" done={false} />
              <QuestRow title="Journal three lines" attribute="Calm" when="Evening" xp="10" done={false} />
              <QuestRow title="Up by 07:00" attribute="Routine" when="From Apple Health" xp="20" done={true} />
              <QuestRow title="Read 10 pages" attribute="Learn" when="Lunch" xp="20" done={true} />
            </div>
          </div></div>
          <div style="border-top: 1px solid var(--ink); margin: 0 calc(clamp(24px, 4vw, 56px) / -2); padding: 24px calc(clamp(24px, 4vw, 56px) / 2) 0">
            <h3 class="title"><span style="color: var(--ink-muted); font-variant-numeric: tabular-nums">2</span>&ensp;Tick it off each day</h3>
            <p class="body" style="margin: 8px 0 0; line-height: 26px; color: var(--ink-muted); max-width: 30em">Today keeps what’s left at the top. Harder quests earn more XP.</p>
          </div>
        </li>
        <li class="w-step">
          <div class="w-phone" style="height: 512px" aria-hidden="true" inert=""><div class="w-screen">
            <div style="display: flex; justify-content: center; margin-top: 28px"><SunMark size={72} /></div>
            <div style="text-align: center; margin-top: 24px"><div class="display-lg">Quest complete</div><p class="body" style="margin: 8px 0 0; color: var(--ink-muted); text-wrap: balance">20 minute walk, 7 of 7 days. That’s 140 minutes and 210 XP.</p></div>
            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 24px">
              <SectionLabel>What’s next</SectionLabel>
              <SegmentedControl options={paths} value="Step up" fullWidth label="What’s next" />
              <ListGroup><ListRow label="40 minute walk" hint="Every day, Cardio 30, Calm 10" value="+40 XP" /></ListGroup>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 24px">
              <SectionLabel>For</SectionLabel>
              <SegmentedControl options={lens} value="14 days" fullWidth label="For how many days" />
            </div>
          </div></div>
          <div style="border-top: 1px solid var(--ink); margin: 0 calc(clamp(24px, 4vw, 56px) / -2); padding: 24px calc(clamp(24px, 4vw, 56px) / 2) 0">
            <h3 class="title"><span style="color: var(--ink-muted); font-variant-numeric: tabular-nums">3</span>&ensp;Finish it, then step up</h3>
            <p class="body" style="margin: 8px 0 0; line-height: 26px; color: var(--ink-muted); max-width: 30em">A 20 minute walk becomes 40. Or keep the one you’ve got and go again.</p>
          </div>
        </li>
      </ol>
      </div></section>
      <section id="missed" class="w-sec em-root" data-theme="dark" aria-labelledby="missed-h"><div class="w-wrap w-half">
        <div style="display: flex; flex-direction: column; gap: 24px">
          <h2 id="missed-h" class="w-h2">Miss a day,<br />keep the quest</h2>
          <p class="w-lead">You need half the days to complete a quest, not all of them. Fall short and you can extend it or try again. The XP you earned stays yours.</p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 24px">
          <div role="group" aria-labelledby="week-l">
            <h3 id="week-l" class="subhead" style="color: var(--ink-muted); margin-bottom: 12px">Which days did you get out for a walk?</h3>
            <div class="w-week" style="display: flex; flex-wrap: wrap; gap: 8px 4px">
              {week.map((d) => <div key={d.label}><Chip selected={d.on} onClick={d.flip}>{d.label}</Chip></div>)}
            </div>
          </div>
          <div><ListGroup><DayMarks label="20 minute walk" note="Needs 4 to complete" days={marks} /><ListRow label="You keep" value={kept} /></ListGroup></div>
          <div role="status" style="min-height: 92px">
            <p class="display-md">{verdict}</p>
            <p class="body" style="margin: 8px 0 0; line-height: 26px; color: var(--ink-muted); max-width: 34em">{verdictNote}</p>
          </div>
        </div>
      </div></section>
      <section id="quests" class="w-sec" aria-labelledby="quests-h"><div class="w-wrap">
      <h2 id="quests-h" class="w-h2" style="max-width: 12em">190 quests, and only some are exercise</h2>
      <div class="w-kinds" role="group" aria-label="Filter quests by category" style="display: flex; flex-wrap: wrap; gap: 8px; margin: 40px 0 16px">
        {chips.map((c) => <div key={c.label}><Chip selected={c.on} onClick={c.pick}>{c.label}</Chip></div>)}
      </div>
        <div class="w-list" role="list" aria-label="Example quests">
          {rows.map((r) => <div key={r.name} role="listitem"><ListRow label={r.name} hint={r.hint} value={r.xp} /></div>)}
        </div>
      <p class="w-lead" style="margin-top: 32px">39 of them can tick themselves off from Apple Health, including walks from an Apple Watch or a Fitbit that shares with it.</p>
      </div></section>
      <section class="w-sec" aria-labelledby="ranks-h" style="padding-top: 0"><div class="w-wrap">
      <div class="w-half w-uneven" style="align-items: end">
        <h2 id="ranks-h" class="w-h2">Start as a Spark,<br />end as High Sun</h2>
        <p class="w-lead">Every quest earns XP for the time it takes and how hard it is. Levels add up to eight ranks, and a missed day never takes XP away.</p>
      </div>
      <ol id="ranks" class={rankClass} style="margin-top: 56px">
        {ranks.map((r) => <li key={r.name}>
          <div class="w-rank" aria-hidden="true"><i style={`transform: ${r.at}; transition-delay: ${r.wait}`} /></div>
          <div style="display: flex; flex-direction: column; gap: 4px; padding: 16px 4px 0; text-align: center"><span class="subhead">{r.name}</span><span class="label" style="color: var(--ink-muted)">Level {r.level}</span></div>
        </li>)}
      </ol>
      </div></section>
      <section class="w-sec" aria-labelledby="quiet-h" style="padding-top: 0"><div class="w-wrap">
        <h2 id="quiet-h" class="w-h2">Nobody’s watching</h2>
        <dl style="margin: 32px 0 0; border-top: 1px solid var(--ink)">
          <div class="w-fact"><dt class="title">Your account keeps your progress</dt><dd class="body" style="margin: 0; line-height: 26px; color: var(--ink-muted)">You sign up once, and your quests come with you to a new phone.</dd></div>
          <div class="w-fact"><dt class="title">Health data stays on your phone</dt><dd class="body" style="margin: 0; line-height: 26px; color: var(--ink-muted)">Backups and leaderboards never include it.</dd></div>
          <div class="w-fact"><dt class="title">Leaderboards are off until you join</dt><dd class="body" style="margin: 0; line-height: 26px; color: var(--ink-muted)">If you do, other people see a made-up name, never yours.</dd></div>
        </dl>
      </div></section>
      <section id="why" class="w-sec em-root" data-theme="dark" aria-labelledby="why-h"><div class="w-wrap w-half">
        <div style="display: flex; flex-direction: column; gap: 24px">
          <h2 id="why-h" class="w-h2">Why it isn’t<br />all free</h2>
          <p class="w-lead">Halfsun will never have ads, and we’ll never sell your data. But an app costs money to run long after it’s built, and more as more people use it. So five quests at a time are free, and there’s a paid version too.</p>
        </div>
        <div>
          <h3 id="why-l" class="subhead" style="color: var(--ink-muted); margin-bottom: 12px">What any app like this has to pay for</h3>
          <dl aria-labelledby="why-l" style="margin: 0; border-top: 1px solid var(--ink)">
            <div class="w-cost"><dt class="body" style="font-weight: 600; line-height: 26px">With every sale</dt><dd class="body" style="margin: 0; line-height: 26px; color: var(--ink-muted)">App stores keep a share, usually 15% or 30%. VAT comes out of the price too.</dd></div>
            <div class="w-cost"><dt class="body" style="font-weight: 600; line-height: 26px">Every month</dt><dd class="body" style="margin: 0; line-height: 26px; color: var(--ink-muted)">Servers for things like backups and leaderboards, and a service to send emails such as sign-in codes.</dd></div>
            <div class="w-cost"><dt class="body" style="font-weight: 600; line-height: 26px">Every year</dt><dd class="body" style="margin: 0; line-height: 26px; color: var(--ink-muted)">Apple’s fee for keeping an app on the App Store, plus data protection, legal advice and bookkeeping.</dd></div>
            <div class="w-cost"><dt class="body" style="font-weight: 600; line-height: 26px">All the time</dt><dd class="body" style="margin: 0; line-height: 26px; color: var(--ink-muted)">Phones and their software keep changing, so an app needs updates and testing just to keep working. Someone has to fix bugs and answer questions as well.</dd></div>
          </dl>
        </div>
      </div></section>
      <section id="questions" class="w-sec" aria-labelledby="q-h"><div class="w-wrap w-half">
        <h2 id="q-h" class="w-h2">Questions</h2>
        <div style="border-top: 1px solid var(--line)">
          <DisclosureRow label="When is it out?"><p class="body" style="margin: 0; padding-right: 32px; line-height: 26px; color: var(--ink-muted); max-width: 34em">There’s no date yet. This page will say when it’s on the App Store.</p></DisclosureRow>
          <DisclosureRow label="What will it cost?"><p class="body" style="margin: 0; padding-right: 32px; line-height: 26px; color: var(--ink-muted); max-width: 34em">Halfsun is free with up to five quests on the go. Halfsun Plus takes off that limit and adds Patterns, which shows the days and times you get your quests done. It’s £1.99 a month, £14.99 a year or £49.99 once. These are launch prices and will go up later for new customers.</p></DisclosureRow>
          <DisclosureRow label="Is there an Android version?"><p class="body" style="margin: 0; padding-right: 32px; line-height: 26px; color: var(--ink-muted); max-width: 34em">iPhone comes first. An Android version is planned.</p></DisclosureRow>
          <DisclosureRow label="What happens after 90 days?"><p class="body" style="margin: 0; padding-right: 32px; line-height: 26px; color: var(--ink-muted); max-width: 34em">That’s the end of a chapter. Your quests and XP carry on into the next one.</p></DisclosureRow>
          <DisclosureRow label="Can I add my own quests?"><p class="body" style="margin: 0; padding-right: 32px; line-height: 26px; color: var(--ink-muted); max-width: 34em">Yes. Start from the closest one on the list so Halfsun knows what it’s worth, then set your own name, length and time.</p></DisclosureRow>
        </div>
      </div></section>
      <section id="launch" aria-labelledby="launch-h" style="position: relative; overflow: hidden; border-top: 1px solid var(--line); border-bottom: 1px solid var(--ink)">
        <div class="w-wrap" style="position: relative; z-index: 1; padding-top: clamp(80px, 9vw, 128px); padding-bottom: 48px">
          <h2 id="launch-h" class="w-h2" style="max-width: 11em">Halfsun isn’t out yet</h2>
          <p class="w-lead" style="margin-top: 20px">It’s coming to iPhone first. There’s no date yet, but this page will say when it’s on the App Store.</p>
        </div>
        <div aria-hidden="true" style="position: relative; height: clamp(136px, 19vw, 272px)"><div class="w-sun" style="inset: auto; left: 50%; top: 0; width: clamp(300px, 46vw, 640px); height: clamp(300px, 46vw, 640px); margin-left: calc(clamp(300px, 46vw, 640px) / -2); transform: translateY(14%)" /></div>
      </section>
      </main>
      <footer class="w-wrap" style="padding-bottom: 48px">
        <div class="w-glints" aria-hidden="true"><span style="width: min(36%, 420px)" /><span style="width: min(22%, 260px)" /><span style="width: min(10%, 110px)" /></div>
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; margin-top: 48px">
          <Logo size={36} />
          <nav aria-label="Footer"><a class="w-link" href="mailto:halfsun@asteriskcollective.co.uk">Contact</a></nav>
        </div>
        <p class="body-sm" style="margin: 16px 0 0; color: var(--ink-muted); max-width: 60em">Apple Health and Apple Watch are trademarks of Apple Inc. Fitbit is a trademark of Google LLC.</p>
      </footer>
      </div>
    );
  }
}
