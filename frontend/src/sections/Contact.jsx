import { ArrowRight, Linkedin, MessageCircle } from 'lucide-react'
import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn'

const LINKEDIN = 'https://www.linkedin.com/in/ian-mello-b452871a4'
const WHATSAPP = 'https://wa.me/5522997458034'

export default function Contact() {
    return (
        <section
            id='contact'
            className='
                flex flex-col items-center
                bg-gradient-to-b from-navy-base to-navy-dark
                text-white pt-20 pb-28
            '
        >
            {/* Header */}
            <FadeIn className='text-center w-[85vw] md:w-auto mb-16 md:mb-20'>
                <p className='text-sm font-bold text-gradient tracking-widest mb-3'>CONTATO</p>
                <h2 className='font-bold text-3xl sm:text-4xl md:text-5xl'>
                    <span className='text-blue-light'>Vamos construir </span>
                    <span className='text-gradient'>algo juntos?</span>
                </h2>
                <p className='text-white/55 mt-4 md:text-lg max-w-lg mx-auto leading-relaxed'>
                    Relacionamento começa com uma conversa. Estou disponível para conexões profissionais, parcerias e oportunidades estratégicas.
                </p>
            </FadeIn>

            <div className='flex flex-col gap-4 w-[85vw] md:w-120'>

                {/* WhatsApp — CTA principal */}
                <FadeIn delay={0.1}>
                    <a
                        href={WHATSAPP}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='
                            flex items-center gap-5 w-full
                            px-6 py-5 rounded-2xl
                            bg-blue-accent/15 border border-blue-accent/35
                            hover:bg-blue-accent/25 hover:border-blue-accent/60
                            hover:-translate-y-0.5
                            hover:shadow-[0_0_24px_rgba(29,78,216,0.2)]
                            transition-all duration-300
                            group
                        '
                    >
                        <div className='
                            flex items-center justify-center
                            w-10 h-10 rounded-xl shrink-0
                            bg-blue-accent/20 border border-blue-accent/30
                        '>
                            <MessageCircle size={20} className='text-blue-light' />
                        </div>
                        <div className='flex-1 text-left'>
                            <p className='font-bold text-lg'>Chamar no WhatsApp</p>
                            <p className='text-white/40 text-sm'>(22) 99745-8034 · Respondo em minutos</p>
                        </div>
                        <ArrowRight
                            size={18}
                            className='text-white/25 group-hover:text-blue-light group-hover:translate-x-1 transition-all duration-300 shrink-0'
                        />
                    </a>
                </FadeIn>

                {/* LinkedIn */}
                <FadeIn delay={0.15}>
                    <a
                        href={LINKEDIN}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='
                            flex items-center gap-4
                            px-5 py-4 rounded-2xl
                            bg-navy-base border border-blue-accent/12
                            text-white/60 font-semibold text-sm
                            hover:border-blue-accent/35 hover:text-white/90 hover:bg-blue-accent/6
                            hover:-translate-y-0.5
                            transition-all duration-250
                            group
                        '
                    >
                        <Linkedin size={18} className='text-blue-mid/60 group-hover:text-blue-mid shrink-0'/>
                        <div className='flex-1 text-left'>
                            <p className='font-semibold'>Conectar no LinkedIn</p>
                            <p className='text-white/35 text-xs'>linkedin.com/in/ian-mello-b452871a4</p>
                        </div>
                        <ArrowRight size={15} className='text-white/20 group-hover:text-white/50 group-hover:translate-x-0.5 transition-all duration-200 shrink-0'/>
                    </a>
                </FadeIn>

                {/* Nota final */}
                <FadeIn delay={0.3}>
                    <p className='text-center text-white/25 text-xs mt-4 leading-relaxed'>
                        "Relacionamento é construção diária. Começa com um primeiro passo."
                    </p>
                </FadeIn>
            </div>
        </section>
    )
}
