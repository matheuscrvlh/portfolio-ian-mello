import {
    Handshake, Users, Globe, Target,
    Megaphone, BarChart2, Network, TrendingUp,
    Ear, ShieldCheck, Clock, Lightbulb
} from 'lucide-react'
import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn'

const estrategicas = [
    { Icon: Handshake,   label: 'Relacionamento B2B' },
    { Icon: Users,       label: 'Gestão de Carteira Corporativa' },
    { Icon: Globe,       label: 'Expansão Territorial' },
    { Icon: Target,      label: 'Negociação Institucional' },
    { Icon: Network,     label: 'Gestão de Stakeholders' },
    { Icon: ShieldCheck, label: 'Parcerias Institucionais' },
]

const comunicacao = [
    { Icon: Megaphone,  label: 'Comunicação Corporativa' },
    { Icon: BarChart2,  label: 'Endomarketing' },
    { Icon: TrendingUp, label: 'Visão de Resultado' },
    { Icon: Ear,        label: 'Escuta Ativa' },
    { Icon: Clock,      label: 'Planejamento Estratégico' },
    { Icon: Lightbulb,  label: 'Gestão de Marca' },
]

function CompCard({ Icon, label }) {
    return (
        <div className='
            flex flex-col items-center justify-center gap-3
            px-4 py-5 rounded-2xl text-center
            bg-navy-medium/50 border border-blue-accent/15
            hover:border-blue-accent/45 hover:bg-blue-accent/5
            hover:-translate-y-0.5
            transition-all duration-250
            cursor-default
        '>
            <div className='flex items-center justify-center w-10 h-10 rounded-xl bg-blue-accent/10 border border-blue-accent/20'>
                <Icon size={20} className='text-blue-mid' />
            </div>
            <span className='text-xs font-semibold text-white/70 leading-tight'>{label}</span>
        </div>
    )
}

export default function Competencias() {
    return (
        <section className='
            flex flex-col items-center text-center text-white
            bg-gradient-to-l from-navy-base to-navy-dark
            pt-16 pb-10 md:pb-16
        '>
            <FadeIn>
                <p className='text-sm font-bold text-gradient tracking-widest mb-3'>COMPETÊNCIAS</p>
                <h2 className='font-bold text-3xl sm:text-4xl md:text-5xl'>
                    <span className='text-gradient'>Competências</span>
                </h2>
            </FadeIn>

            <FadeIn delay={0.1}>
                <p className='text-blue-light text-lg font-bold mb-6 md:text-xl mt-14 tracking-wide'>
                    ESTRATÉGIA & RELACIONAMENTO
                </p>
            </FadeIn>

            <FadeInStagger stagger={0.05} className='
                grid grid-cols-2 gap-3 mb-14 w-[90vw] mx-auto
                sm:grid-cols-3 md:grid-cols-6 md:w-auto md:gap-4
            '>
                {estrategicas.map(item => (
                    <FadeInItem key={item.label}>
                        <CompCard {...item} />
                    </FadeInItem>
                ))}
            </FadeInStagger>

            <FadeIn delay={0.1}>
                <p className='text-blue-light text-lg font-bold mb-6 md:text-xl tracking-wide'>
                    COMUNICAÇÃO & GESTÃO
                </p>
            </FadeIn>

            <FadeInStagger stagger={0.05} className='
                grid grid-cols-2 gap-3 mb-10 w-[90vw] mx-auto
                sm:grid-cols-3 md:grid-cols-6 md:w-auto md:gap-4
            '>
                {comunicacao.map(item => (
                    <FadeInItem key={item.label}>
                        <CompCard {...item} />
                    </FadeInItem>
                ))}
            </FadeInStagger>
        </section>
    )
}
