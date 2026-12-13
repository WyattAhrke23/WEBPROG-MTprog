import Button from './Button.jsx'
import { stats } from '../data/profile.js'

export default function Hero() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[300px_1fr] md:items-start md:gap-10">
      <figure className="max-w-[300px] border-4 border-line bg-surface shadow-brutal-lg">
        <img
          src={`${import.meta.env.BASE_URL}img/profile.jpg`}
          alt="Portrait of Yisrael Castañares in a blue shirt and black vest"
          width="300" height="400"
          className="block aspect-[3/4] w-full object-cover object-[center_15%]"
        />
      </figure>

      <div>
        <p className="inline-block bg-chip px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-widest text-chip-text">
          Developer in training · BSIT · Asia Pacific College
        </p>
        <h1 className="mb-3 mt-2.5 text-[clamp(2.2rem,7vw,4.2rem)]">Yisrael Wyatt<br />Castañares</h1>
        <p className="mb-5 max-w-xl text-lg">
          BSIT student with a cybersecurity focus. I build small circuits and websites, and I&apos;m
          looking for ways to sharpen both skills.
        </p>

        <dl className="mb-6 grid max-w-2xl grid-cols-2 gap-[3px] border-[3px] border-line bg-line sm:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div key={label} className="bg-surface px-3 py-2.5">
              <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-muted">{label}</dt>
              <dd className="font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-x-5 gap-y-4">
          <Button to="/projects"><span aria-hidden="true">▶</span> View projects</Button>
          <Button to="/contact" variant="dark">Contact me</Button>
        </div>
      </div>
    </div>
  )
}
