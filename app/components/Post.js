'use client'

import { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from 'lucide-react'
import styles from './Post.module.css'

export default function Post({ post }) {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(post.likes)
  const [comment, setComment] = useState('')

  const handleLike = () => {
    setLiked(!liked)
    setLikes(liked ? likes - 1 : likes + 1)
  }

  return (
    <div className={styles.post}>
      <div className={styles.postHeader}>
        <div className={styles.userInfo}>
          <img src={post.userImage} alt={post.username} />
          <span className={styles.username}>{post.username}</span>
          <span className={styles.dot}>•</span>
          <span className={styles.timeAgo}>{post.timeAgo}</span>
        </div>
        <button className={styles.moreBtn}>
          <MoreHorizontal size={24} />
        </button>
      </div>

      <div className={styles.postImage}>
        <img src={post.postImage} alt="Post" />
      </div>

      <div className={styles.postActions}>
        <div className={styles.mainActions}>
          <button onClick={handleLike} className={liked ? styles.liked : ''}>
            <Heart size={24} fill={liked ? 'currentColor' : 'none'} />
          </button>
          <button>
            <MessageCircle size={24} />
          </button>
          <button>
            <Send size={24} />
          </button>
        </div>
        <button>
          <Bookmark size={24} />
        </button>
      </div>

      <div className={styles.postContent}>
        <div className={styles.likes}>{likes.toLocaleString()} likes</div>
        <div className={styles.caption}>
          <span className={styles.username}>{post.username}</span> {post.caption}
        </div>
        <button className={styles.viewComments}>View all {post.comments} comments</button>

        <div className={styles.addComment}>
          <input
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          {comment && <button className={styles.postBtn}>Post</button>}
        </div>
      </div>
    </div>
  )
}
