import { useNavigate, useLocation } from 'react-router-dom'
import { Linkedin, Mail, MessageCircle } from 'lucide-react'

const navLinks = [
    { label: 'Início',       id: 'home' },
    { label: 'Sobre',        id: 'aboutme' },
    { label: 'Trajetória',   id: 'trajectory' },
    { label: 'Experiências', id: 'experience' },
    { label: 'Contato',      id: 'contact' },
]

const socials = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ian-mello-b452871a4', icon: Linkedin },
    { label: 'WhatsApp', href: 'https://wa.me/5522997458034', icon: MessageCircle },
]

export default function Footer() {
    const navigate = useNavigate()
    const location = useLocation()

    function goTo(section) {
        if (location.pathname !== '/') {
            navigate('/', { state: { scrollTo: section } })
        } else {
            document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <footer className='bg-navy-dark border-t border-blue-accent/10 text-white'>
            <div className='
                flex flex-col gap-10 px-8 pt-12 pb-10
                md:flex-row md:justify-between md:px-20
                lg:px-40
            '>
                {/* Brand */}
                <div className='flex flex-col gap-3 max-w-xs'>
                    <button
                        onClick={() => goTo('home')}
                        className='text-xl font-bold w-fit cursor-pointer hover:opacity-80 transition-opacity tracking-tight'
                    >
                        <span className='text-gradient'>Ian</span>
                        <span className='text-white/80'> Mello</span>
                    </button>
                    <p className='text-white/40 text-sm leading-relaxed'>
                        Especialista em Relacionamento Estratégico B2B, com foco em gerar valor real e sustentável para as organizações.
                    </p>
                </div>

                {/* Nav */}
                <div className='flex flex-col gap-2.5'>
                    <p className='text-white/25 text-xs font-bold tracking-widest mb-1'>NAVEGAÇÃO</p>
                    {navLinks.map(link => (
                        <button
                            key={link.id}
                            onClick={() => goTo(link.id)}
                            className='text-white/50 text-sm text-left hover:text-white/90
                                transition-colors duration-200 cursor-pointer w-fit'
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                {/* Redes */}
                <div className='flex flex-col gap-2.5'>
                    <p className='text-white/25 text-xs font-bold tracking-widest mb-1'>CONTATO</p>
                    {socials.map(s => (
                        <a
                            key={s.label}
                            href={s.href}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center gap-2 text-white/50 text-sm hover:text-white/90
                                transition-colors duration-200 w-fit'
                        >
                            <s.icon size={14} />
                            {s.label}
                        </a>
                    ))}
                </div>
            </div>

            <div className='
                border-t border-blue-accent/8 px-8 py-4
                flex flex-col gap-1 items-center
                md:flex-row md:justify-between md:px-20
                lg:px-40
            '>
                <p className='text-white/25 text-xs'>© 2026 Ian Mello · (22) 99745-8034</p>
                <p className='text-white/15 text-xs'>React · TailwindCSS · Framer Motion</p>
            </div>
        </footer>
    )
}
