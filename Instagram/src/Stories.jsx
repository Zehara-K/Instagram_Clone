import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_URL from './api'
function Stories() {

  const [stories, setStories] = useState([])
  const navigate = useNavigate()

  useEffect(() => {

    fetch(`${API_URL}/story`)
      .then(response => response.json())
      .then(data => setStories(data))
      .catch(err => console.log(err))

  }, [])

  return (
    <div className="story-container">

      {stories.length > 0 ? (

        stories.map((story) => (

          <div
            key={story.id}
            className="story-item"
            onClick={() => navigate(`/story/${story.id}/${stories.length}`)}
          >

            <div className="gradient-border">

              <img
                src={story.user.profile_pic}
                alt="Profile"
                className="story-dp rounded-circle"
              />

            </div>

            <p className="story-username">
              {story.user.username}
            </p>

          </div>

        ))

      ) : (

        <p>Loading stories...</p>

      )}

    </div>
  )
}

export default Stories
