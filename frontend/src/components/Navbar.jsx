import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Linkedin, MessageCircle } from 'lucide-react'

const LINKEDIN = 'https://www.linkedin.com/in/ian-mello-b452871a4'
const WHATSAPP = 'https://wa.me/5522997458034'

const navLinks = [
    { label: 'Início',       id: 'home' },
    { label: 'Sobre',        id: 'aboutme' },
    { label: 'Trajetória',   id: 'trajectory' },
    { label: 'Experiências', id: 'experience' },
]

export default function Navbar({ className }) {
    const [show, setShow] = useState(false)
    const [showMenu, setShowMenu] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()

    function goTo(section) {
        setShowMenu(false)
        if (location.pathname !== '/') {
            navigate('/', { state: { scrollTo: section } })
        } else {
            document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    useEffect(() => {
        if (location.state?.scrollTo) {
            const id = location.state.scrollTo
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
            navigate(location.pathname, { replace: true, state: {} })
        }
    }, [location.state])

    useEffect(() => {
        const handleScroll = () => setShow(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav className={`
            flex justify-between items-center
            text-white w-dvw h-15 px-8
            fixed z-50
            border-b transition-all duration-300
            lg:px-40 lg:h-20
            ${show
                ? 'bg-navy-dark/85! backdrop-blur-md border-blue-accent/15'
                : `${className} border-transparent`
            }
        `}>

            {/* LOGO */}
            <button
                onClick={() => goTo('home')}
                className='text-xl font-bold cursor-pointer hover:opacity-80 transition-opacity tracking-tight'
            >
                <span className='text-gradient'>Ian</span>
                <span className='text-white/80'> Mello</span>
            </button>

            {/* HAMBURGER */}
            <button
                onClick={() => setShowMenu(prev => !prev)}
                className='flex lg:hidden text-white focus:outline-none'
                aria-label={showMenu ? 'Fechar menu' : 'Abrir menu'}
            >
                {showMenu ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* MOBILE MENU */}
            <div className={`
                absolute top-full left-0 w-full
                bg-navy-dark border-t border-blue-accent/10 shadow-2xl
                flex flex-col overflow-hidden
                transition-all duration-300
                lg:hidden
                ${showMenu ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
            `}>
                <div className='px-6 pt-4 pb-3 flex flex-col gap-1'>
                    {navLinks.map(link => (
                        <button
                            key={link.id}
                            onClick={() => goTo(link.id)}
                            className='px-4 py-3.5 rounded-xl text-left
                                text-white/70 font-semibold hover:text-white hover:bg-blue-accent/8
                                transition-all duration-200 cursor-pointer'
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                <div className='px-6 pb-4'>
                    <a
                        href={LINKEDIN}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='
                            flex items-center justify-center gap-2 w-full
                            py-3.5 rounded-xl font-semibold text-sm
                            bg-blue-accent hover:bg-blue-mid
                            transition-all duration-300
                        '
                    >
                        <Linkedin size={16} />
                        Conectar no LinkedIn
                    </a>
                </div>

                <div className='flex items-center gap-5 px-8 py-4 border-t border-blue-accent/8'>
                    <span className='text-white/30 text-xs'>Ian Mello · Especialista B2B</span>
                </div>
            </div>

            {/* DESKTOP MENU */}
            <div className='hidden lg:flex gap-7 items-center'>
                {navLinks.map(link => (
                    <button
                        key={link.id}
                        onClick={() => goTo(link.id)}
                        className='text-white/70 font-semibold hover:text-white
                            transition-colors duration-200 cursor-pointer'
                    >
                        {link.label}
                    </button>
                ))}
                <div className='w-px h-5 bg-white/10'/>
                <a
                    href={LINKEDIN}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='
                        flex items-center gap-2
                        bg-blue-accent hover:bg-blue-mid
                        hover:scale-105
                        transition-all duration-300
                        px-6 py-2 rounded-full font-semibold text-sm
                    '
                >
                    <Linkedin size={15} />
                    Conectar
                </a>
            </div>
        </nav>
    )
}
