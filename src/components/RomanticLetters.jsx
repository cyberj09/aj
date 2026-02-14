import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Book, Heart, Mail, Sparkles, Star, ShieldCheck } from 'lucide-react'
import './PageLayout.css'
import './RomanticLetters.css'

const RomanticLetters = ({ onBack }) => {
    const [selectedLetter, setSelectedLetter] = useState(null)

    const letters = [
        {
            id: 1,
            title: "A Letter of Praise",
            emoji: "✨",
            icon: Sparkles,
            content: `Dearest Ayesha,

I find myself constantly in awe of the person you are. There aren't enough words in any language to truly describe your beauty—not just the way your eyes light up when you're happy, but the incredible beauty of your soul. You are the most intelligent, kind, and graceful woman I have ever known. Thank you for being exactly who you are.

With all my admiration,
Junaid`,
            theme: "#FFB6C1"
        },
        {
            id: 2,
            title: "My Greatest Support",
            emoji: "🛡️",
            icon: ShieldCheck,
            content: `My Love,

I wanted to take a moment to tell you how much your support means to me. Through every challenge, every doubt, and every long day, you have been my rock. You believe in me even when I find it hard to believe in myself. Knowing you are in my corner makes me feel like I can take on the world. You aren't just my partner; you're my strength.

Always yours,
Junaid`,
            theme: "#E6E6FA"
        },
        {
            id: 3,
            title: "Through Every Condition",
            emoji: "🤝",
            icon: Heart,
            content: `Ayesha,

Life isn't always easy, but it's always beautiful because you're in it. Whether we're celebrating our highest highs or navigating the toughest lows, you have never once left my side. Your loyalty and your presence through every condition we've faced mean more to me than I can ever express. Thank you for being my constant.

Forever grateful,
Junaid`,
            theme: "#FFC0CB"
        },
        {
            id: 4,
            title: "To My Better Half",
            emoji: "🌹",
            icon: Star,
            content: `To my dearest Ayesha,

You complement me in ways I never thought possible. You bring balance to my chaos and light to my darkest moments. I've realized that the best version of me is the one that is with you. Thank you for choosing me every day and for being the heart of my life.

With eternal love,
Junaid`,
            theme: "#FFD700"
        },
        {
            id: 5,
            title: "The Little Things",
            emoji: "💝",
            icon: Mail,
            content: `Hey Ayesha,

It's the small things you do that make me fall for you over and over again. The way you handle my daily mistakes with so much patience, the way you remember the little details I mention, and the warmth you bring into our home. These quiet moments are my favorite memories. I am so lucky to experience life with you.

Love you always,
Junaid`,
            theme: "#C71585"
        },
        {
            id: 6,
            title: "Our Journey Together",
            emoji: "🧸",
            icon: Book,
            content: `My Ayesha,

When I think of us, I don’t think of a grand beginning.
I think of those Eids when I would see you after months, and somehow it always felt different.

I think of Jeddah — the days we played, laughed, and grew up around each other without even realizing how special those moments were becoming.

We didn’t plan anything.
But somewhere between those childhood memories… it became you.

And maybe, in some quiet way —
it was always you.

Forever yours,
Junaid`,
            theme: "#FF1493"
        },
        {
            id: 7,
            title: "Our Eternal Promise",
            emoji: "💍",
            icon: Heart,
            content: `My Dearest Ayesha,

As we look toward the future, I want you to know one thing: my commitment to you is unwavering. I promise to keep loving you, to keep supporting you, and to keep being the man you deserve. No matter where life takes us, as long as I have your hand in mine, I have everything I need.

Yours forever,
Junaid`,
            theme: "#FF69B4"
        }
    ]

    return (
        <div className="page-container">
            <button className="back-button glass" onClick={onBack}>
                <ArrowLeft size={20} />
                <span>Back</span>
            </button>

            <motion.div
                className="letters-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <div className="letters-header">
                    <motion.h1
                        className="letters-title"
                        initial={{ y: -20 }}
                        animate={{ y: 0 }}
                    >
                        Letters from Junaid
                    </motion.h1>
                    <p className="letters-subtitle">Tokens of my love for you, Ayesha ❤️</p>
                </div>

                <div className="letters-grid">
                    {letters.map((letter, index) => {
                        const Icon = letter.icon
                        return (
                            <motion.div
                                key={letter.id}
                                className="letter-card glass"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                onClick={() => setSelectedLetter(letter)}
                            >
                                <div className="letter-card-icon" style={{ background: letter.theme }}>
                                    <Icon size={24} color="white" />
                                </div>
                                <h3 className="letter-card-title">{letter.title}</h3>
                                <p className="letter-card-preview">{letter.content.substring(0, 60)}...</p>
                                <span className="read-more">Read Letter {letter.emoji}</span>
                            </motion.div>
                        )
                    })}
                </div>
            </motion.div>

            <AnimatePresence>
                {selectedLetter && (
                    <motion.div
                        className="letter-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedLetter(null)}
                    >
                        <motion.div
                            className="letter-modal glass"
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="letter-modal-header">
                                <div className="modal-icon" style={{ background: selectedLetter.theme }}>
                                    <selectedLetter.icon size={30} color="white" />
                                </div>
                                <h2>{selectedLetter.title}</h2>
                                <button className="close-modal" onClick={() => setSelectedLetter(null)}>×</button>
                            </div>
                            <div className="letter-modal-body">
                                <div className="letter-paper">
                                    <p className="letter-text">{selectedLetter.content}</p>
                                </div>
                            </div>
                            <div className="letter-modal-footer">
                                <p>With all my love, always. ❤️</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default RomanticLetters
