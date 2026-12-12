import React from 'react'
import Stories from './Stories'
import Posts from './Posts'

function Feed() {
  return (
    <div className="feed">
      <div className="stories-section">
        <Stories />
      </div>

      <div className="posts-section">
        <Posts />
      </div>
    </div>
  )
}

export default Feed
