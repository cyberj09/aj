import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Calendar } from 'lucide-react'
import './PageLayout.css'
import './Timeline.css'

const Timeline = ({ onBack }) => {
    const milestones = [
        {
            date: "Childhood Days",
            title: "Where It Started",
            description: "Back when everything was simple. Playing together, laughing together, not knowing that one day you'd mean the world to me.",
            icon: "🧸",
            color: "#FFB6C1"
        },
        {
            date: "Growing Up",
            title: "By Your Side",
            description: "We weren't together every day. Sometimes I just saw you from a distance, sometimes I only heard your name. But even then… you meant more to me than I ever showed.",
            icon: "🌱",
            color: "#98FB98"
        },
        {
            date: "The Hard Times",
            title: "My Mistakes",
            description: "I know I haven't always been the easiest person to love. I've made mistakes and hurt you, even when I didn't mean to.",
            icon: "💔",
            color: "#808080"
        },
        {
            date: "The Healing",
            title: "Your Forgiveness",
            description: "This is what amazes me most. Your heart is so big that you always found space to forgive me. You taught me what unconditional love really means.",
            icon: "❤️‍🩹",
            color: "#FF69B4"
        },
        {
            date: "Realization",
            title: "Why I Love You",
            description: "I love you not just for the happy times, but for staying during the hard times. You are my rock, Ayesha.",
            icon: "💎",
            color: "#87CEEB"
        },
        {
            date: "Today",
            title: "Valentine's Day 2026",
            description: "Celebrating us. Celebrating you. Thank you for never giving up on me/us. I love you, Junaid & Ayesha forever.",
            icon: "🎁",
            color: "#FF1493"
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
                    <Calendar className="inline-icon" size={40} />
                    Timeline of Us
                </motion.h1>

                <div className="timeline">
                    {milestones.map((milestone, index) => (
                        <motion.div
                            key={index}
                            className="timeline-item"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                        >
                            <div className="timeline-content glass" style={{ borderColor: milestone.color }}>
                                <div className="timeline-icon" style={{ background: milestone.color }}>
                                    {milestone.icon}
                                </div>
                                <div className="timeline-date" style={{ color: milestone.color }}>
                                    {milestone.date}
                                </div>
                                <h3 className="timeline-title">{milestone.title}</h3>
                                <p className="timeline-description">{milestone.description}</p>
                            </div>
                            <div className="timeline-dot" style={{ background: milestone.color }}></div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="timeline-end glass"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    <Heart size={40} fill="#FF69B4" color="#FF69B4" className="heartbeat" />
                    <p>And our story continues... ∞</p>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default Timeline
