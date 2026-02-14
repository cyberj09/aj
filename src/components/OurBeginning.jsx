import { motion } from 'framer-motion'
import { ArrowLeft, Heart } from 'lucide-react'
import './PageLayout.css'

const OurBeginning = ({ onBack }) => {
    const story = [
        {
            title: "Childhood Sweethearts",
            content: "Most people search their whole lives for love, but I was lucky enough to grow up with mine. From our innocent childhood days to who we are now, you've always been there.",
            emoji: "🧸"
        },
        {
            title: "Growing Up Together",
            content: "Watching you grow has been the greatest privilege of my life. We've changed so much over the years, but my feelings for you have only grown stronger.",
            emoji: "🌱"
        },
        {
            title: "My Mistakes & Your Grace",
            content: "I know I'm not perfect. I've made so many mistakes along the way. But every single time, you met my flaws with forgiveness and understanding.",
            emoji: "❤️‍🩹"
        },
        {
            title: "Unconditional Love",
            content: "Your ability to forgive and love me despite my imperfections is what makes you an angel. You are my safe place, my home, and my heart.",
            emoji: "🏠"
        }
    ]

    return (
        <div className="page-container">
            <button className="back-button glass" onClick={onBack}>
                <ArrowLeft size={20} />
                <span>Back</span>
            </button>

            <motion.div
                className="page-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <motion.h1
                    className="page-title"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    Our Beginning
                </motion.h1>

                <div className="story-sections">
                    {story.map((section, index) => (
                        <motion.div
                            key={index}
                            className="story-card glass"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.2, duration: 0.8 }}
                        >
                            <div className="story-emoji">{section.emoji}</div>
                            <h2 className="story-title">{section.title}</h2>
                            <p className="story-content">{section.content}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="love-note glass"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <Heart size={30} fill="#FF69B4" color="#FF69B4" className="heartbeat" />
                    <p className="love-note-text">
                        Ayesha, strictly speaking, you are not just my girlfriend. You are my childhood best friend, my soulmate, and the love of my life.
                    </p>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default OurBeginning
