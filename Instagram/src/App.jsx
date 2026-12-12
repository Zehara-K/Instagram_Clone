
import React from 'react'
import Sidebar from './Sidebar'
import Suggestions from './Suggestions'
import Feed from './Feed'
import StoryViewer from './StoryViewer'
import { Routes, Route, useLocation } from 'react-router-dom'
import './index.css'

function Layout() {
  const location = useLocation()
  const isStoryPage = location.pathname.startsWith('/story/')

  return (
    <>
      {isStoryPage ? (
        <Routes>
          <Route path="/story/:id/:tot" element={<StoryViewer />} />
        </Routes>
      ) : (
        <div className="app-layout">
          <div className="sidebar-column">
            <Sidebar />
          </div>

          <div className="feed-column">
            <Feed />
          </div>

          <div className="suggestions-column">
            <Suggestions />
          </div>
        </div>
      )}
    </>
  )
}

function App() {
  return <Layout />
}

export default App
