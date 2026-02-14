import { motion } from 'framer-motion'
import { ArrowLeft, Music, Play, Pause, Heart } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import './PageLayout.css'
import './OurSongs.css'

const OurSongs = ({ onBack }) => {
    const [playingId, setPlayingId] = useState(null)
    const audioRef = useRef(new Audio())

    const songs = [
        {
            id: 'hindi-1',
            title: "Jeene Laga Hoon",
            artist: "Atif Aslam",
            url: "/jeene_laga_hoon.mp3",
            reason: "This song perfectly captures how my life truly began when you walked into it. Every breath feels different since I've known you.",
            color: "#FF69B4"
        },
        {
            id: 'hindi-2',
            title: "Kahani Suno",
            artist: "Kaifi Khalil",
            url: "/kahani_suno.mp3",
            reason: "It's our story, Ayesha. A story of love, patience, and a beautiful future that we're building together day by day.",
            color: "#E6E6FA"
        },
        {
            id: 'hindi-3',
            title: "Aashiq Tera",
            artist: "Altamash Faridi",
            url: "/aashiq_tera.mp3",
            reason: "Because I am, and always will be, your greatest admirer. You're the inspiration behind every romantic thought I have.",
            color: "#FFD700"
        }
    ]

    useEffect(() => {
        const audio = audioRef.current;

        const handleEnd = () => setPlayingId(null);
        audio.addEventListener('ended', handleEnd);

        return () => {
            audio.pause();
            audio.removeEventListener('ended', handleEnd);
        };
    }, []);

    const togglePlay = (song) => {
        if (playingId === song.id) {
            audioRef.current.pause();
            setPlayingId(null);
        } else {
            audioRef.current.src = song.url;
            audioRef.current.play().catch(e => console.log("Playback error:", e));
            setPlayingId(song.id);
        }
    }

    return (
        <div className="page-container">
            <button className="back-button glass" onClick={() => {
                audioRef.current.pause();
                onBack();
            }}>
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
                    <Music className="inline-icon" size={40} />
                    Our Songs
                </motion.h1>

                <div className="songs-list">
                    {songs.map((song, index) => (
                        <motion.div
                            key={song.id}
                            className={`song-card glass ${playingId === song.id ? 'is-playing' : ''}`}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            style={{ borderColor: song.color }}
                        >
                            <div className="song-icon" style={{ background: song.color }}>
                                <Music size={30} color="white" />
                            </div>

                            <div className="song-info">
                                <h3 className="song-title">{song.title}</h3>
                                <p className="song-artist">{song.artist}</p>
                                <p className="song-reason">{song.reason}</p>
                            </div>

                            <button
                                className="play-button"
                                style={{ background: song.color }}
                                onClick={() => togglePlay(song)}
                            >
                                {playingId === song.id ? <Pause size={20} /> : <Play size={20} />}
                            </button>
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
                        Every song reminds me of you, Ayesha. You're the melody in my life. 🎵
                    </p>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default OurSongs

