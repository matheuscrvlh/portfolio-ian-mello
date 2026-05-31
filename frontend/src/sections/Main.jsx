import { motion } from 'framer-motion'
import { Linkedin, Mail, ArrowDown, MessageCircle } from 'lucide-react'

const LINKEDIN = 'https://www.linkedin.com/in/ian-mello-b452871a4'
const WHATSAPP = 'https://wa.me/5522997458034'

import ianHero from '../assets/images/home.PNG'

export default function Main() {
    return (
        <section
            id='home'
            className='
                relative overflow-hidden
                flex flex-col gap-12 w-full min-h-dvh
                justify-center items-center text-white px-[10vw] pt-28 pb-16
                lg:flex-row lg:justify-between lg:gap-0 lg:pt-0
            '
            style={{ background: 'radial-gradient(ellipse at 60% 30%, #0f2a50 0%, #050D1A 65%)' }}
        >
            {/* Luz de fundo */}
            <div
                className='absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none'
                style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(29,78,216,0.10) 0%, transparent 100%)' }}
            />

            {/* Texto principal */}
            <motion.div
                className='relative z-10 flex flex-col gap-5 w-full max-w-xl md:gap-8'
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
                {/* Chip de role */}
                <div className='flex items-center gap-2 w-fit'>
                    <span className='w-2 h-2 rounded-full bg-blue-mid animate-pulse shrink-0'/>
                    <span className='text-sm text-white/55 font-medium tracking-wide'>Especialista em Relacionamento Estratégico B2B</span>
                </div>

                {/* Headline */}
                <div className='flex flex-col gap-3'>
                    <h2 className='text-2xl font-semibold text-white/75 md:text-3xl'>
                        Olá, sou Ian Mello
                    </h2>
                    <h1 className='text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl'>
                        <span className='text-blue-light'>Relacionamento </span>
                        <span className='text-gradient'>que Gera Valor.</span>
                    </h1>
                </div>

                {/* Quote */}
                <p className='text-white/50 text-base leading-relaxed max-w-md md:text-lg border-l-2 border-blue-accent/40 pl-4 italic'>
                    "Empresas não se conectam com empresas. Pessoas se conectam com pessoas, e é esse elo que transforma uma interação em parceria."
                </p>

                {/* CTAs + redes */}
                <div className='flex flex-col gap-4'>
                    <div className='flex items-center gap-3 flex-wrap'>
                        <a
                            href={LINKEDIN}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='
                                flex items-center gap-2
                                bg-blue-accent text-white
                                px-5 py-2.5 rounded-full font-semibold text-sm
                                hover:bg-blue-mid
                                transition-all duration-200
                                sm:px-7 sm:py-3 sm:text-base
                            '
                        >
                            <Linkedin size={16} />
                            Conectar no LinkedIn
                        </a>
                        <button
                            onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                            className='
                                border border-white/20 text-white/70
                                px-5 py-2.5 rounded-full cursor-pointer text-sm
                                hover:border-white/40 hover:text-white
                                transition-all duration-200
                                sm:px-7 sm:py-3 sm:text-base
                            '
                        >
                            Ver Experiências
                        </button>

                        {/* Ícones sociais — desktop */}
                        <div className='hidden sm:flex items-center gap-4 ml-1'>
                            <div className='w-px h-5 bg-white/15'/>
                            {[
                                { href: LINKEDIN, Icon: Linkedin,       alt: 'LinkedIn'  },
                                { href: WHATSAPP, Icon: MessageCircle,  alt: 'WhatsApp'  },
                            ].map(s => (
                                <a
                                    key={s.alt}
                                    href={s.href}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='
                                        flex items-center justify-center w-9 h-9 rounded-xl
                                        border border-white/10 bg-white/5
                                        hover:border-blue-accent/50 hover:bg-blue-accent/10
                                        hover:scale-105
                                        transition-all duration-200
                                        text-white/50 hover:text-white
                                    '
                                >
                                    <s.Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Ícones sociais — mobile */}
                    <div className='flex sm:hidden items-center gap-3'>
                        {[
                            { href: LINKEDIN, Icon: Linkedin,       alt: 'LinkedIn'  },
                            { href: WHATSAPP, Icon: MessageCircle,  alt: 'WhatsApp'  },
                        ].map(s => (
                            <a
                                key={s.alt}
                                href={s.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='
                                    flex items-center justify-center w-9 h-9 rounded-xl
                                    border border-white/10 bg-white/5
                                    hover:border-blue-accent/50 hover:bg-blue-accent/10
                                    transition-all duration-200
                                    text-white/50 hover:text-white
                                '
                            >
                                <s.Icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Foto lado direito */}
            <motion.div
                className='relative z-10 w-full lg:w-auto flex justify-center'
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            >
                <img
                    src={ianHero}
                    alt="Ian Mello"
                    className='
                        rounded-4xl object-cover object-center
                        max-h-[60vh] w-auto mx-auto
                        shadow-[0_0_60px_rgba(29,78,216,0.2)]
                        lg:max-h-[75vh] lg:max-w-[25vw]
                    '
                />
            </motion.div>

            {/* Scroll hint */}
            <motion.div
                className='absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
            >
                <ArrowDown size={16} className='animate-bounce'/>
            </motion.div>
        </section>
    )
}
