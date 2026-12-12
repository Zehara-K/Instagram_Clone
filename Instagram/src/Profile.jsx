import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'

function Profile() {

    const [profile, setProfile] = useState(null)
    const [followers, setFollowers] = useState([])
    const [followingCount, setFollowingCount] = useState(null)
    const [posts, setPosts] = useState([])
    const [editProfile, setEditProfile] = useState(false)
    const [deleteTarget, setDeleteTarget] = useState(null)
    const longPressTimer = useRef(null)
    // Fetch Profile, Followers and Posts
    useEffect(() => {

        axios.get('http://localhost:3000/profile')
            .then(res => {
                setProfile({
                    full_name: '',
                    username: '',
                    profile_pic: '',
                    bio: '',
                    website: '',
                    ...res.data
                })
            })
            .catch(err => console.log(err))

        fetchFollowers()

        axios.get('http://localhost:3000/posts')
            .then(res => setPosts(res.data))
            .catch(err => console.log(err))

        // Optional Following API
        axios.get('http://localhost:3000/following')
            .then(res => setFollowingCount(res.data.length))
            .catch(() => setFollowingCount(null))

        return () => clearTimeout(longPressTimer.current)

    }, [])

    // Fetch Followers
    const fetchFollowers = () => {

        axios.get('http://localhost:3000/followers')
            .then(res => setFollowers(res.data))
            .catch(err => console.log(err))
    }
    // Update Profile Input
    const handleOnChange = (e) => {

        setProfile(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    // Upload Profile Picture
    const handleImageUpload = (e) => {

        const file = e.target.files[0]

        if (!file) return

        if (!file.type.startsWith('image/')) {
            alert('Please select an image file')
            return
        }

        const reader = new FileReader()
        reader.onloadend = () => {
            setProfile(prev => ({
                ...prev,
                profile_pic: reader.result
            }))
        }

        reader.readAsDataURL(file)
    }

    // Save Profile
    const handleUpdate = async () => {

        try {

            await axios.put(
                'http://localhost:3000/profile',
                profile
            )

            alert('Profile Updated Successfully!')

            setEditProfile(false)

        }
        catch (err) {
            console.log(err)
            alert('Unable to update profile')
        }
    }

    // Long Press Start
    const startLongPress = (id) => {

        clearTimeout(longPressTimer.current)

        longPressTimer.current = setTimeout(() => {
            setDeleteTarget(id)
        }, 600)
    }

    // Long Press Stop
    const stopLongPress = () => {
        clearTimeout(longPressTimer.current)
    }

    // Unfollow / Delete Follower
    const handleUnfollow = async (id) => {

        try {

            await axios.delete(
                `http://localhost:3000/followers/${id}`
            )

setFollowers(prev =>
    prev.filter(f => f.id !== id)
)

setDeleteTarget(null)

alert('Unfollowed Successfully!')

        }
        catch (err) {
    console.log(err)
    alert('Unable to unfollow')
}
    }

// Posts belonging to this profile
const myPosts = posts.filter(post =>
    post.user?.username === profile?.username
)
if (!profile) {
    return <div>Loading Profile...</div>
}

return (

    <div className="profile-page">

        {/* Profile Header */}
        <div className="profile-card">

            <div className="profile-header">

                <img
                    src={profile.profile_pic}
                    className="profile rounded-circle"
                    alt="Profile"
                />


                <div className="profile-details">

                    {/* Username and Edit Button */}
                    <div className="profile-top-row">

                        <h4>{profile.username}</h4>

                        <button
                            className="btn btn-outline-secondary"
                            onClick={() => setEditProfile(!editProfile)}
                        >
                            {editProfile ? 'Close Edit' : 'Edit Profile'}
                        </button>

                    </div>

                    {/* Profile Statistics */}
                    <div className="profile-stats">

                        <span>
                            <b>{myPosts.length}</b> Posts
                        </span>

                        <span>
                            <b>{followers.length}</b> Followers
                        </span>

                        <span>
                            <b>{followingCount ?? '—'}</b> Following
                        </span>

                    </div>

                </div>


            </div>

            {/* Edit Profile Section */}
            {editProfile && (

                <div className="profile-edit">

                    <h5>Edit Profile</h5>

                    {/* Upload Image */}
                    <label className="form-label">
                        Change Profile Picture
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        className="form-control mb-3"
                        onChange={handleImageUpload}
                    />

                    {/* Full Name */}
                    <input
                        type="text"
                        name="full_name"
                        value={profile.full_name}
                        placeholder="Full Name"
                        className="form-control my-2"
                        onChange={handleOnChange}
                    />

                    {/* Username */}
                    <input
                        type="text"
                        name="username"
                        value={profile.username}
                        placeholder="Username"
                        className="form-control my-2"
                        onChange={handleOnChange}
                    />

                    {/* Bio */}
                    <textarea
                        name="bio"
                        value={profile.bio}
                        placeholder="Write your bio..."
                        className="form-control my-2"
                        rows="3"
                        onChange={handleOnChange}
                    />

                    {/* Website */}
                    <input
                        type="text"
                        name="website"
                        value={profile.website}
                        placeholder="Website"
                        className="form-control my-2"
                        onChange={handleOnChange}
                    />

                    {/* Save */}
                    <button
                        className="btn btn-primary w-100 my-2"
                        onClick={handleUpdate}
                    >
                        Save Changes
                    </button>

                </div>

            )}

        </div>

        {/* Followers Section */}
        <div className="followers-section">

            <h5>Followers</h5>

            {followers.length > 0 ? (

                followers.map(follower => (

                    <div
                        key={follower.id}
                        className="follower-card"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px',
                            borderBottom: '1px solid #ddd'
                        }}
                    >

                        {/* Follower Picture and Username */}
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                            }}
                        >

                            <img
                                src={
                                    follower.profile_pic ||
                                    "https://i.pravatar.cc/150?img=1"
                                }
                                alt="Profile"
                                className="rounded-circle"
                                style={{
                                    width: '45px',
                                    height: '45px',
                                    objectFit: 'cover'
                                }}
                            />

                            <span
                                onMouseDown={() => startLongPress(follower.id)}
                                onMouseUp={stopLongPress}
                                onMouseLeave={stopLongPress}
                                onTouchStart={() => startLongPress(follower.id)}
                                onTouchEnd={stopLongPress}
                                onTouchMove={stopLongPress}
                            >
                                {follower.username}
                            </span>

                        </div>

                        {/* Delete Icon / Unfollow */}
                        {deleteTarget === follower.id ? (

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleUnfollow(follower.id)}
                            >
                                <i className="bi bi-trash"></i>
                            </button>

                        ) : (

                            <button
                                className="btn btn-outline-secondary btn-sm"
                                onClick={() => handleUnfollow(follower.id)}
                            >
                                Unfollow
                            </button>

                        )}

                    </div>

                ))

            ) : (

                <div>No followers found</div>

            )}

        </div>

        {/* Profile Posts */}
        <div className="profile-posts">

            <h5 className="my-3">My Posts</h5>

            <div className="profile-post-grid">

                {myPosts.length > 0 ? (

                    myPosts.map(post => (

                        <div key={post.id} className="profile-post-item">

                            <img
                                src={post.image}
                                alt="My post"
                            />

                        </div>

                    ))

                ) : (

                    <p>No posts yet</p>

                )}

            </div>

        </div>

    </div>
)
}

export default Profile