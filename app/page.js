import Link from 'next/link'

export default function Page() {
  return (
    <main>
      <h1 className="text-white">CPRG 306: Web Development 2 - Assignments</h1>
      <li>
        <Link href="/week-2" className="text-white">Week 2 Assignment</Link>
      </li>
      <li>
        <Link href="/week-3" className="text-white">Week 3 Assignment</Link>
      </li>
      <li>
        <Link href="/week-4" className="text-white">Week 4 Assignment</Link>
      </li>
      <li>
        <Link href="/week-5" className="text-white">Week 5 Assignment</Link>
      </li>
      <li>
        <Link href="/week-6" className="text-white">Week 6 Assignment</Link>
      </li>
    </main>
  )
}
