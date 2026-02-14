import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Heart } from 'lucide-react'
import './PageLayout.css'
import './MemoryMap.css'

const MemoryMap = ({ onBack }) => {
    const locations = [
        {
            id: 1,
            name: "Where We First Met",
            description: "This place will forever hold a special place in my heart. It's where our story began.",
            icon: "✨",
            color: "#FFB6C1"
        },
        {
            id: 2,
            name: "Our Favorite Café",
            description: "All those conversations over coffee, all those laughs - this place is filled with our memories.",
            icon: "☕",
            color: "#FF69B4"
        },
        {
            id: 3,
            name: "The Park",
            description: "Walking with you, talking about everything and nothing - simple moments that mean everything.",
            icon: "🌳",
            color: "#E6E6FA"
        },
        {
            id: 4,
            name: "Special Place",
            description: "Every place becomes special when I'm with you. You make ordinary locations extraordinary.",
            icon: "🌟",
            color: "#FFD700"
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
                    <MapPin className="inline-icon" size={40} />
                    Places We've Been
                </motion.h1>

                <div className="map-container glass">
                    <div className="map-placeholder">
                        <MapPin size={80} color="var(--rose-pink)" />
                        <p>Our special locations marked with love ❤️</p>
                    </div>
                </div>

                <div className="locations-list">
                    {locations.map((location, index) => (
                        <motion.div
                            key={location.id}
                            className="location-card glass"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            whileHover={{ scale: 1.02, boxShadow: `0 10px 30px ${location.color}40` }}
                            style={{ borderColor: location.color }}
                        >
                            <div className="location-icon" style={{ background: location.color }}>
                                {location.icon}
                            </div>
                            <div className="location-info">
                                <h3 className="location-name">{location.name}</h3>
                                <p className="location-description">{location.description}</p>
                            </div>
                            <MapPin size={24} color={location.color} />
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
                        Every place we've been together is now a part of our story. Here's to discovering many more. 🗺️
                    </p>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default MemoryMap
