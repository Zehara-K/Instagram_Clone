
import React, { useState, useEffect } from 'react'
import axios from 'axios'

function Suggestions() {
  const [profile, setProfile] = useState(null)
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    fetch("http://localhost:3000/profile")
      .then(data => data.json())
      .then(data => setProfile(data))
      .catch(err => console.log(err))

    fetch("http://localhost:3000/suggestions")
      .then(data => data.json())
      .then(data => setSuggestions(data))
      .catch(err => console.log(err))
  }, [])

  const handleFollow = (suggestion) => {
    axios.post('http://localhost:3000/followers', {
      id: Date.now(),
      username: suggestion.username,
      profile_pic: suggestion.profile_pic
    })
      .then(() => {
        alert("Followed")

        setSuggestions(prev =>
          prev.filter(item => item.id !== suggestion.id)
        )
      })
      .catch(err => console.log(err))
  }

  return (
    <div className="suggestions-container">

      {/* Current Profile */}
      {profile ? (
        <div className="current-profile">
          <img
            className="suggestion-dp rounded-circle"
            src={profile.profile_pic}
            alt="Profile"
          />

          <div className="profile-details">
            <h6>{profile.username}</h6>
            <small className="text-secondary">Your profile</small>
          </div>

          <span className="text-primary switch-text">Switch</span>
        </div>
      ) : (
        <p>Loading...</p>
      )}

      {/* Suggestions Heading */}
      <div className="suggestions-heading">
        <p>Suggested for you</p>
        <b>See All</b>
      </div>

      {/* Suggested Users */}
      {suggestions.length > 0 ? (
        suggestions.map((suggestion) => (
          <div className="suggestion-user" key={suggestion.id}>

            <img
              className="suggestion-dp rounded-circle"
              src={suggestion.profile_pic}
              alt="Profile"
            />

            <div className="profile-details">
              <h6>{suggestion.username}</h6>
              <small className="text-secondary">Suggested for you</small>
            </div>

            <button
              className="follow-button"
              onClick={() => handleFollow(suggestion)}
            >
              Follow
            </button>

          </div>
        ))
      ) : (
        <p className="text-secondary">No suggestions available</p>
      )}

    </div>
  )
}

export default Suggestions
