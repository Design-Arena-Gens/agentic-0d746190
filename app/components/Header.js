'use client'

import { Home, Search, PlusSquare, Heart, Menu } from 'lucide-react'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <svg width="103" height="36" viewBox="0 0 103 36" fill="none">
            <path d="M51.4 14.9h6.9v16.7h-2.3V17.3h-4.6v14.3h-2.3V14.9h2.3zm13.5 0h8.3v2.4h-6v4.8h5.6v2.4h-5.6v4.7h6.2v2.4h-8.5V14.9zm14.8 0h2.4l4.4 13.2 4.4-13.2h2.4l-5.6 16.7h-2.4l-5.6-16.7zm22.3 0h2.3v16.7h-2.3V14.9z" fill="currentColor"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M15.7 31.6c8.8 0 15.9-7.1 15.9-15.9S24.5-.2 15.7-.2-.2 6.9-.2 15.7s7.1 15.9 15.9 15.9zm0-2.9c7.2 0 13-5.8 13-13s-5.8-13-13-13-13 5.8-13 13 5.8 13 13 13z" fill="currentColor"/>
            <path d="M11.3 15.7c0-2.4 2-4.4 4.4-4.4s4.4 2 4.4 4.4-2 4.4-4.4 4.4-4.4-2-4.4-4.4z" fill="currentColor"/>
          </svg>
        </div>

        <div className={styles.searchBar}>
          <Search size={16} />
          <input type="text" placeholder="Search" />
        </div>

        <nav className={styles.nav}>
          <button><Home size={24} /></button>
          <button><PlusSquare size={24} /></button>
          <button><Heart size={24} /></button>
          <button className={styles.avatar}>
            <img src="https://i.pravatar.cc/150?img=68" alt="Profile" />
          </button>
        </nav>
      </div>
    </header>
  )
}
