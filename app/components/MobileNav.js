'use client'

import { Home, Search, PlusSquare, Heart, User } from 'lucide-react'
import styles from './MobileNav.module.css'

export default function MobileNav() {
  return (
    <nav className={styles.mobileNav}>
      <button className={styles.active}>
        <Home size={24} />
      </button>
      <button>
        <Search size={24} />
      </button>
      <button>
        <PlusSquare size={24} />
      </button>
      <button>
        <Heart size={24} />
      </button>
      <button className={styles.avatar}>
        <img src="https://i.pravatar.cc/150?img=68" alt="Profile" />
      </button>
    </nav>
  )
}
