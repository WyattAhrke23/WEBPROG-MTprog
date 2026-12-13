import { skills } from '../data/skills.js'

export default function SkillsTable() {
  return (
    <div className="overflow-x-auto border-[3px] border-line bg-surface shadow-brutal">
      <table className="w-full border-collapse">
        <caption className="px-3.5 py-2.5 text-left font-extrabold">My current skills</caption>
        <thead>
          <tr>
            {['Skill', 'Level'].map((h) => (
              <th key={h} scope="col" className="border-2 border-line bg-banner px-3.5 py-2.5 text-left font-mono text-xs uppercase tracking-wider text-banner-text">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {skills.map(({ name, level }) => (
            <tr key={name}>
              <td className="border-2 border-line px-3.5 py-2.5">{name}</td>
              <td className="border-2 border-line px-3.5 py-2.5">{level}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
