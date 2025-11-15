'use client'

import styles from './Sidebar.module.css'

const suggestions = [
  { id: 1, username: 'creative_design', name: 'Creative Design', image: 'https://i.pravatar.cc/150?img=12' },
  { id: 2, username: 'code_master', name: 'Code Master', image: 'https://i.pravatar.cc/150?img=13' },
  { id: 3, username: 'photo_studio', name: 'Photo Studio', image: 'https://i.pravatar.cc/150?img=14' },
  { id: 4, username: 'digital_art', name: 'Digital Art', image: 'https://i.pravatar.cc/150?img=15' },
  { id: 5, username: 'urban_style', name: 'Urban Style', image: 'https://i.pravatar.cc/150?img=16' }
]

export default function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.profile}>
        <img src="https://i.pravatar.cc/150?img=68" alt="Profile" />
        <div className={styles.profileInfo}>
          <span className={styles.username}>your_username</span>
          <span className={styles.name}>Your Full Name</span>
        </div>
        <button className={styles.switchBtn}>Switch</button>
      </div>

      <div className={styles.suggestions}>
        <div className={styles.suggestionsHeader}>
          <span>Suggestions For You</span>
          <button>See All</button>
        </div>

        <div className={styles.suggestionsList}>
          {suggestions.map(user => (
            <div key={user.id} className={styles.suggestion}>
              <img src={user.image} alt={user.username} />
              <div className={styles.suggestionInfo}>
                <span className={styles.username}>{user.username}</span>
                <span className={styles.followedBy}>Followed by user + 2 more</span>
              </div>
              <button className={styles.followBtn}>Follow</button>
            </div>
          ))}
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <a href="#">About</a>
          <a href="#">Help</a>
          <a href="#">Press</a>
          <a href="#">API</a>
          <a href="#">Jobs</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
        <div className={styles.copyright}>© 2024 INSTAGRAM CLONE</div>
      </footer>
    </div>
  )
}
