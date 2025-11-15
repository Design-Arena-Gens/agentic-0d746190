'use client'

import styles from './Stories.module.css'

const stories = [
  { id: 1, username: 'your_story', image: 'https://i.pravatar.cc/150?img=68', isYourStory: true },
  { id: 2, username: 'tech_world', image: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, username: 'art_daily', image: 'https://i.pravatar.cc/150?img=6' },
  { id: 4, username: 'music_vibes', image: 'https://i.pravatar.cc/150?img=7' },
  { id: 5, username: 'pet_lovers', image: 'https://i.pravatar.cc/150?img=8' },
  { id: 6, username: 'travel_more', image: 'https://i.pravatar.cc/150?img=9' },
  { id: 7, username: 'book_club', image: 'https://i.pravatar.cc/150?img=10' },
  { id: 8, username: 'photo_gram', image: 'https://i.pravatar.cc/150?img=11' }
]

export default function Stories() {
  return (
    <div className={styles.container}>
      <div className={styles.storiesWrapper}>
        {stories.map(story => (
          <div key={story.id} className={styles.story}>
            <div className={styles.storyRing}>
              <img src={story.image} alt={story.username} />
            </div>
            <span className={styles.username}>{story.isYourStory ? 'Your story' : story.username}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
