import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, X, Heart } from 'lucide-react'
import './PageLayout.css'
import './MemoryGallery.css'

const MemoryGallery = ({ onBack }) => {
    const [selectedImage, setSelectedImage] = useState(null)

    const memories = [
        {
            id: 1,
            title: "Childhood Days",
            description: "Remember when we were little? Innocent and happy. I didn't know then, but my heart had already chosen you.",
            mood: "Nostalgic 🧸",
            color: "#FFB6C1"
        },
        {
            id: 2,
            title: "Growing Up",
            description: "Watching you turn into the beautiful woman you are today. Every year with you has been a blessing.",
            mood: "Beautiful 🌹",
            color: "#FF69B4"
        },
        {
            id: 3,
            title: "My Mistakes",
            description: "There were times I messed up. Times I wasn't the best version of myself. But you never gave up on me.",
            mood: "Grateful 🙏",
            color: "#E6E6FA"
        },
        {
            id: 4,
            title: "Your Forgiveness",
            description: "The way you forgive is magical. It heals everything. You taught me what real love looks like.",
            mood: "Pure ❤️",
            color: "#FFD700"
        },
        {
            id: 5,
            title: "Best Friends",
            description: "More than lovers, we are best friends who grew up together. That bond is unbreakable.",
            mood: "Eternal ∞",
            color: "#FFC0CB"
        },
        {
            id: 6,
            title: "Our Future",
            description: "I can't wait to grow old with you, just like we grew up together. Junaid & Ayesha forever.",
            mood: "Hopeful ✨",
            color: "#C71585"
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
                    Our Memories
                </motion.h1>

                <div className="gallery-grid">
                    {memories.map((memory, index) => (
                        <motion.div
                            key={memory.id}
                            className="memory-card glass"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10, boxShadow: `0 15px 40px ${memory.color}40` }}
                            onClick={() => setSelectedImage(memory)}
                        >
                            <div className="memory-placeholder" style={{ background: `linear-gradient(135deg, ${memory.color}40, ${memory.color}80)` }}>
                                <Heart size={60} color={memory.color} />
                            </div>
                            <div className="memory-info">
                                <div className="memory-mood" style={{ color: memory.color }}>
                                    {memory.mood}
                                </div>
                                <h3 className="memory-title">{memory.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            className="lightbox-content glass"
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
                                <X size={24} />
                            </button>

                            <div className="lightbox-image" style={{ background: `linear-gradient(135deg, ${selectedImage.color}40, ${selectedImage.color}80)` }}>
                                <Heart size={100} color={selectedImage.color} />
                            </div>

                            <div className="lightbox-info">
                                <div className="lightbox-mood" style={{ color: selectedImage.color }}>
                                    {selectedImage.mood}
                                </div>
                                <h2 className="lightbox-title">{selectedImage.title}</h2>
                                <p className="lightbox-description">{selectedImage.description}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default MemoryGallery
