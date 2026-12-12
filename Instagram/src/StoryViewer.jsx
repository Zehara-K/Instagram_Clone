import React, { useEffect, useState } from 'react'
import API_URL from './api'
import { useNavigate, useParams } from 'react-router-dom'
import './index.css'
function StoryViewer() {

    const { id } = useParams()
    const navigate = useNavigate()

    const [stories, setStories] = useState([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [paused, setPaused] = useState(false)

    // Fetch all stories
    useEffect(() => {

        fetch(`${API_URL}/story`)
            .then(response => response.json())
            .then(data => {

                setStories(data)

                const index = data.findIndex(
                    story => String(story.id) === String(id)
                )

                if (index === -1) {
                    navigate('/', { replace: true })
                    return
                }

                setCurrentIndex(index)

            })
            .catch(err => console.log(err))

    }, [id, navigate])

    const currentStory = stories[currentIndex]

    // Next Story
    const nextStory = () => {

        if (currentIndex < stories.length - 1) {
            setCurrentIndex(prev => prev + 1)
        } else {
            navigate('/')
        }

    }

    // Previous Story
    const previousStory = () => {

        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1)
        }

    }

    // Automatically move after 5 seconds
    useEffect(() => {

        if (!stories.length || paused) return

        const timer = setTimeout(() => {

            if (currentIndex < stories.length - 1) {
                setCurrentIndex(prev => prev + 1)
            } else {
                navigate('/')
            }

        }, 5000)

        return () => clearTimeout(timer)

    }, [currentIndex, stories.length, paused, navigate])

    // Tap left or right side
    const handleStoryClick = (e) => {

        const width = e.currentTarget.clientWidth
        const clickPosition = e.nativeEvent.offsetX

        if (clickPosition < width / 2) {
            previousStory()
        } else {
            nextStory()
        }

    }

    if (!currentStory) {
        return <div>Loading story...</div>
    }

    return (

        <div className="story-viewer">

            <div className="story-screen">

                {/* Progress Bars */}
                <div className="story-progress-container">

                    {stories.map((story, index) => (

                        <div className="story-progress-bg" key={story.id}>

                            <div
                                key={`${story.id}-${currentIndex}-${paused}`}
                                className={`story-progress-fill ${index < currentIndex ? 'completed' : ''
                                    }`}
                                style={{
                                    animation:
                                        index === currentIndex && !paused
                                            ? 'storyProgress 5s linear forwards'
                                            : 'none',

                                    width:
                                        index < currentIndex ? '100%' : '0%'
                                }}
                            />

                        </div>

                    ))}

                </div>

                {/* Header */}
                <div className="story-viewer-header">

                    <div className="story-user">

                        <img
                            src={currentStory.user.profile_pic}
                            alt="Profile"
                        />

                        <span>
                            {currentStory.user.username}
                        </span>

                    </div>

                    <button
                        className="story-close"
                        onClick={() => navigate('/')}
                    >
                        ×
                    </button>

                </div>

                {/* Story Image */}
                <img
                    src={currentStory.image}
                    alt="Story"
                    className="story-main-image"
                    onClick={handleStoryClick}
                    onPointerDown={() => setPaused(true)}
                    onPointerUp={() => setPaused(false)}
                    onPointerCancel={() => setPaused(false)}
                    onPointerLeave={() => setPaused(false)}
                    draggable="false"
                />

                {/* Bottom Actions */}
                <div className="story-bottom">

                    <input
                        type="text"
                        placeholder={`Reply to ${currentStory.user.username}...`}
                        onFocus={() => setPaused(true)}
                        onBlur={() => setPaused(false)}
                    />

                    <button
                        className="story-heart"
                        onClick={() => alert("Liked story")}
                    >
                        <i className="bi bi-heart"></i>
                    </button>

                    <button
                        className="story-send"
                        onClick={() => alert("Share story")}
                    >
                        <i className="bi bi-send"></i>
                    </button>

                </div>

            </div>

        </div>
    )
}

export default StoryViewer
