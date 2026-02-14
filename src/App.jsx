import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/WelcomeScreen'
import Dashboard from './components/Dashboard'
import OurBeginning from './components/OurBeginning'
import Timeline from './components/Timeline'
import RomanticLetters from './components/RomanticLetters'
import OurSongs from './components/OurSongs'
import SecretMessages from './components/SecretMessages'
import FinalSurprise from './components/FinalSurprise'
import FloatingParticles from './components/FloatingParticles'
import MusicPlayer from './components/MusicPlayer'

function App() {
    const [currentPage, setCurrentPage] = useState('welcome')
    const [showParticles, setShowParticles] = useState(true)

    const pages = {
        welcome: <WelcomeScreen onEnter={() => setCurrentPage('dashboard')} />,
        dashboard: <Dashboard onNavigate={setCurrentPage} />,
        beginning: <OurBeginning onBack={() => setCurrentPage('dashboard')} />,
        timeline: <Timeline onBack={() => setCurrentPage('dashboard')} />,
        letters: <RomanticLetters onBack={() => setCurrentPage('dashboard')} />,
        songs: <OurSongs onBack={() => setCurrentPage('dashboard')} />,
        secrets: <SecretMessages onBack={() => setCurrentPage('dashboard')} />,
        surprise: <FinalSurprise onBack={() => setCurrentPage('dashboard')} />
    }

    return (
        <div className="app">
            {showParticles && <FloatingParticles />}
            <MusicPlayer />

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                >
                    {pages[currentPage]}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}

export default App
