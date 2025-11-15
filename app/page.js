'use client'

import { useState } from 'react'
import Header from './components/Header'
import Stories from './components/Stories'
import Post from './components/Post'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import styles from './page.module.css'

const mockPosts = [
  {
    id: 1,
    username: 'travel_explorer',
    userImage: 'https://i.pravatar.cc/150?img=1',
    postImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop',
    likes: 1234,
    caption: 'Amazing sunset in the mountains! 🌄',
    comments: 45,
    timeAgo: '2 hours ago'
  },
  {
    id: 2,
    username: 'foodie_paradise',
    userImage: 'https://i.pravatar.cc/150?img=2',
    postImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop',
    likes: 892,
    caption: 'Delicious homemade pasta 🍝',
    comments: 23,
    timeAgo: '5 hours ago'
  },
  {
    id: 3,
    username: 'fitness_guru',
    userImage: 'https://i.pravatar.cc/150?img=3',
    postImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=600&fit=crop',
    likes: 2156,
    caption: 'Morning workout motivation 💪 #fitness',
    comments: 67,
    timeAgo: '8 hours ago'
  },
  {
    id: 4,
    username: 'nature_lover',
    userImage: 'https://i.pravatar.cc/150?img=4',
    postImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=600&fit=crop',
    likes: 3421,
    caption: 'Into the wild 🌲',
    comments: 89,
    timeAgo: '12 hours ago'
  }
]

export default function Home() {
  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.main}>
        <div className={styles.feed}>
          <Stories />
          {mockPosts.map(post => (
            <Post key={post.id} post={post} />
          ))}
        </div>
        <Sidebar />
      </div>
      <MobileNav />
    </div>
  )
}
