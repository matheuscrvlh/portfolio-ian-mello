import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn'

const steps = [
    {
        number: '1',
        title: 'Atendimento',
        desc: 'PF e PJ com foco consultivo e personalização de soluções. Base da escuta ativa e da construção de confiança com o cliente.',
        label: 'Ponto de partida',
    },
    {
        number: '2',
        title: 'Relacionamento',
        desc: 'Gestão de carteira, negociação e parcerias institucionais. Expansão do alcance e aprofundamento dos vínculos corporativos.',
        label: 'Evolução estratégica',
    },
    {
        number: '3',
        title: 'Estratégia',
        desc: 'Expansão territorial, comunicação e gestão de stakeholders. Visão integrada entre presença comercial, institucional e regional.',
        label: 'Atuação atual',
    },
]

export default function Trajectory() {
    return (
        <section
            id='trajectory'
            className='
                flex flex-col items-center text-white
                bg-gradient-to-l from-navy-base to-navy-dark
                pt-16 pb-20 text-center
                sm:pt-24 sm:pb-28
            '
        >
            {/* Header */}
            <FadeIn className='w-[85vw] md:w-auto mb-14 md:mb-20'>
                <p className='text-sm font-bold text-gradient tracking-widest mb-3'>TRAJETÓRIA</p>
                <h2 className='font-bold text-3xl sm:text-4xl md:text-5xl'>
                    <span className='text-blue-light'>Uma Trajetória de </span>
                    <span className='text-gradient'>Evolução Contínua</span>
                </h2>
                <p className='text-white/50 mt-4 md:text-lg max-w-xl mx-auto leading-relaxed'>
                    Do atendimento consultivo à visão estratégica. Cada etapa construída sobre escuta ativa, entrega de valor e vínculos duradouros.
                </p>
            </FadeIn>

            {/* Steps */}
            <FadeInStagger
                stagger={0.15}
                className='
                    flex flex-col gap-4 w-[85vw]
                    lg:flex-row lg:items-stretch lg:w-auto lg:gap-6
                '
            >
                {steps.map(step => (
                    <FadeInItem key={step.number}>
                        <div className='
                            relative flex flex-col text-left
                            rounded-3xl p-6 md:p-8
                            w-full lg:w-72
                            bg-navy-medium/60 border border-blue-accent/20
                            hover:border-blue-accent/50
                            hover:shadow-[0_0_24px_rgba(29,78,216,0.12)]
                            transition-all duration-300
                        '>
                            {/* Label */}
                            <span className='text-xs font-bold text-blue-mid/60 tracking-widest mb-4 uppercase'>
                                {step.label}
                            </span>

                            {/* Number + Title */}
                            <div className='flex items-start gap-4 mb-4'>
                                <span className='
                                    flex items-center justify-center
                                    w-10 h-10 rounded-xl shrink-0
                                    bg-blue-accent/15 border border-blue-accent/30
                                    text-blue-light font-bold text-lg
                                '>
                                    {step.number}
                                </span>
                                <h3 className='text-xl font-bold pt-1.5'>{step.title}</h3>
                            </div>

                            {/* Divider */}
                            <hr className='border-blue-accent/10 mb-4'/>

                            {/* Description */}
                            <p className='text-white/55 text-sm leading-relaxed flex-1'>{step.desc}</p>
                        </div>
                    </FadeInItem>
                ))}
            </FadeInStagger>

            {/* Quote rodapé */}
            <FadeIn delay={0.3} className='w-[85vw] lg:w-auto mt-14'>
                <div className='flex items-center gap-4'>
                    <hr className='flex-1 border-white/8'/>
                    <span className='text-white/25 text-xs tracking-wide'>FILOSOFIA</span>
                    <hr className='flex-1 border-white/8'/>
                </div>
                <p className='text-center text-white/35 text-sm mt-5 max-w-lg mx-auto italic leading-relaxed'>
                    "Não existe fórmula mágica para engajar grandes empresas. Existe presença consistente, escuta genuína e entrega de valor real, dia após dia."
                </p>
            </FadeIn>
        </section>
    )
}
