import type { ReactNode } from 'react'

export function Verse({ text, cite }: { text: string; cite: string }) {
  return (
    <section className="px-6 py-16 text-center">
      <p className="mx-auto max-w-xl font-serif text-xl italic leading-relaxed md:text-2xl">“{text}”</p>
      <p className="mt-3 font-serif text-xs tracking-[0.3em] text-ink/60">— {cite}</p>
    </section>
  )
}

function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10">
      <h2 className="font-serif text-4xl font-light md:text-6xl">{title}</h2>
      {sub && <p className="mt-3 font-serif text-xs tracking-[0.35em] text-ink/60">{sub}</p>}
    </div>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="mb-2 font-serif text-sm tracking-[0.3em] text-rose uppercase">{title}</h3>
      <div className="font-serif text-lg leading-relaxed">{children}</div>
    </div>
  )
}

const lines = (xs: string[]) => xs.map((x) => <p key={x}>{x}</p>)

const ninong = ['Mr. Ruel Ditan', 'Mr. Ramon Angeles', 'Mr. Jonathan Quinagon', 'Mr. Raph Quinagon', 'Mr. Raymond Tulipan', 'Mr. Jojo Balondo']
const ninang = ['Mrs. Emilia Arceta', 'Mrs. Elenita Angeles', 'Mrs. Dina Quinagon', 'Mrs. Rubirosa Cruz', 'Mrs. Rosanna Tulipan', 'Mrs. Merlita Reciproco']
const secondary = [
  ['To Light Our Path (Candle)', 'Mrs. Ericka Mae Peregrino', 'Mr. Rolando Santiago Jr.'],
  ['To Clothe Us as One (Veil)', 'Ms. Jessica Premacio', 'Mr. Jay Primavera'],
  ['To Bind Us Together (Cord)', 'Mrs. Alyssa Guariña', 'Mr. John Carlo Guariña'],
]

export function Entourage() {
  return (
    <section id="entourage" className="mx-auto max-w-3xl px-6 py-20 text-center">
      <Heading title="the entourage" sub="the Ditan–Miranda nuptials" />
      <div className="grid gap-x-10 md:grid-cols-2">
        <Group title="Bride’s Parents">{lines(['Mr. Cornelio L. Ditan', 'Mrs. Fe V. Ditan'])}</Group>
        <Group title="Groom’s Parents">{lines(['Mr. Elmerito D. Miranda', 'Mrs. Maria Azucena Q. Miranda'])}</Group>
      </div>
      <Group title="Life Godparents">
        <div className="grid grid-cols-2 gap-x-6">
          <div><p className="mb-1 italic text-ink/60">Ninong</p>{lines(ninong)}</div>
          <div><p className="mb-1 italic text-ink/60">Ninang</p>{lines(ninang)}</div>
        </div>
      </Group>
      <div className="grid gap-x-10 md:grid-cols-2">
        <Group title="Groom’s Best">{lines(['Mr. Romerlzon Reciproco'])}</Group>
        <Group title="Bride’s Best">{lines(['Ms. Jazmine Roca'])}</Group>
      </div>
      <Group title="Secondary Sponsors">
        {secondary.map(([role, a, b]) => (
          <div key={role} className="mb-3">
            <p className="italic text-ink/60">{role}</p>
            <p>{a} · {b}</p>
          </div>
        ))}
      </Group>
      <div className="grid gap-x-10 md:grid-cols-2">
        <Group title="Groomsmen">{lines(['Mr. Cyd Dorado', 'Mr. Robinhood Jevons Martirez'])}</Group>
        <Group title="Bridesmaid">{lines(['Ms. Ashley Higayon'])}</Group>
        <Group title="Flower Grandmas">{lines(['Mrs. Estelita Ditan', 'Mrs. Bienvenida Quinagon'])}</Group>
        <Group title="Ring Bearer">{lines(['Euan Caleb Pajarillo'])}</Group>
        <Group title="Coin Bearer">{lines(['Mark Cronielle Ditan'])}</Group>
        <Group title="Bible Bearer">{lines(['Ma. Angeli Clarisse Miranda'])}</Group>
      </div>
    </section>
  )
}

// Swatch hex values are approximations; match them to page 3 of the printed invitation.
const attire = [
  { title: 'Wedding Guests', items: ['Gentlemen: long-sleeved polo or barong', 'Ladies: long dress or gown'],
    palette: [['dusty rose', '#C9A3A0'], ['mocha', '#8B6B5A'], ['caramel', '#B8865B'], ['terracotta', '#B5654A'], ['sage green', '#9CAF94']] },
  { title: 'Principal Sponsors', items: ['Ninong: barong', 'Ninang: champagne or beige gown'],
    palette: [['champagne', '#E8D7B9'], ['ivory', '#F6F0E1']] },
  { title: 'Entourage', items: ['Gentlemen: barong', 'Ladies: chocolate brown gown'],
    palette: [['chocolate brown', '#5A3A2A'], ['dark chocolate', '#3E2A20']] },
]

export function DressCode() {
  return (
    <section id="dress-code" className="mx-auto max-w-3xl px-6 py-20 text-center">
      <Heading title="attire guide" sub="formal / semi-formal" />
      <p className="body-copy mx-auto mb-10 max-w-md text-lg">
        we kindly ask our guests to come in light, elegant attire in the colors of our wedding palette.
      </p>
      {attire.map((g) => (
        <Group key={g.title} title={g.title}>
          {lines(g.items)}
          <div className="mt-3 flex justify-center gap-3">
            {g.palette.map(([name, hex]) => (
              <span key={name} title={name} aria-label={name}
                className="h-8 w-8 rounded-full border border-ink/15" style={{ background: hex }} />
            ))}
          </div>
        </Group>
      ))}
    </section>
  )
}

export function GiftGuide() {
  return (
    <section id="gifts" className="mx-auto max-w-xl px-6 py-20 text-center">
      <Heading title="gift guide" />
      <p className="body-copy text-lg">
        with all that we have, we are truly blessed. your presence and prayers are all we ask for as we begin this new chapter of our lives.
      </p>
      <p className="body-copy mt-4 text-lg">
        should you wish to give a gift, a monetary gift would be warmly appreciated as we build our future together.
      </p>
    </section>
  )
}
