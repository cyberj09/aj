import { motion } from 'framer-motion'
import { Heart, Clock, Mail, Music, Gift, BookOpen } from 'lucide-react'
import './Dashboard.css'

const Dashboard = ({ onNavigate }) => {
    const menuItems = [
        { id: 'beginning', icon: BookOpen, title: 'Our Beginning', desc: 'How it all started', color: '#FFB6C1' },
        { id: 'timeline', icon: Clock, title: 'Timeline of Us', desc: 'Our journey together', color: '#E6E6FA' },
        { id: 'letters', icon: Mail, title: 'Romantic Letters', desc: 'Letters from Junaid', color: '#FFD700' },
        { id: 'songs', icon: Music, title: 'Our Songs', desc: 'Melodies of us', color: '#FFC0CB' },
        { id: 'secrets', icon: Heart, title: 'Secret Messages', desc: 'Hidden love notes', color: '#C71585' },
        { id: 'surprise', icon: Gift, title: 'Final Surprise', desc: 'Something special awaits', color: '#FF1493' }
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <div className="dashboard">
            <motion.div
                className="dashboard-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="dashboard-title">Our Memory Universe</h1>
                <p className="dashboard-subtitle">Explore the world of us ❤️</p>
            </motion.div>

            <motion.div
                className="menu-grid"
                variants={containerVariants}
                initial="hidden"
                animate="show"
            >
                {menuItems.map((item) => {
                    const Icon = item.icon
                    return (
                        <motion.div
                            key={item.id}
                            className="menu-card glass"
                            variants={itemVariants}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: `0 10px 40px ${item.color}40`,
                                y: -10
                            }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onNavigate(item.id)}
                            style={{ '--card-color': item.color }}
                        >
                            <div className="menu-card-icon" style={{ color: item.color }}>
                                <Icon size={40} />
                            </div>
                            <h3 className="menu-card-title">{item.title}</h3>
                            <p className="menu-card-desc">{item.desc}</p>
                            <div className="menu-card-glow" style={{ background: item.color }}></div>
                        </motion.div>
                    )
                })}
            </motion.div>
        </div>
    )
}

export default Dashboard
