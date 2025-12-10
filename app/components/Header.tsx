'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()

  return (
    <header>
      <h3>
        Gabriel Louise Guerrero / <span>Portfolio</span>
      </h3>
      <nav>
        <ul>
          <li>
            <Link href="/" className={pathname === '/' ? 'active' : ''}>
              Portfolio
            </Link>
          </li>
          <li>
            <Link href="/about" className={pathname === '/about' ? 'active' : ''}>
              About Me
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
