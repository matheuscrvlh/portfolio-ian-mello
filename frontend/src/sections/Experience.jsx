import { ArrowUpRight, Building2, MapPin, Mic } from 'lucide-react'
import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn'

const experiences = [
    {
        id: 1,
        label: 'CIEE Rio · Negociação',
        title: 'Negociação com Lideranças',
        Icon: Building2,
        desc: 'Conduzo apresentações e negociações institucionais diretamente com CEOs, diretores e gestores estratégicos, construindo relações de confiança e gerando adesão a soluções customizadas.',
        highlights: [
            'Acesso direto a decisores C-level',
            'Soluções customizadas por segmento',
            'Construção de confiança de longo prazo',
        ],
        context: 'CIEE Rio de Janeiro',
    },
    {
        id: 2,
        label: 'CIEE Rio · Regional',
        title: 'Expansão Regional na Região Serrana',
        Icon: MapPin,
        desc: 'Gerencio carteira regional abrangendo múltiplos municípios da Região Serrana do RJ, com atuação presencial e digital, ampliando o impacto institucional com foco em Nova Friburgo e Região.',
        highlights: [
            'Cobertura de múltiplos municípios',
            'Atuação presencial + digital integrada',
            '+20% crescimento em negócios fechados',
        ],
        context: 'Nova Friburgo e Região Serrana · RJ',
    },
    {
        id: 3,
        label: 'CIEE Rio · Comunicação',
        title: 'Comunicação e Posicionamento',
        Icon: Mic,
        desc: 'Atuação na área de Comunicação em interface direta com a sede corporativa, executando estratégias integradas de endomarketing, gestão de marca e relacionamento com diferentes públicos.',
        highlights: [
            'Estratégias de endomarketing',
            'Gestão de marca institucional',
            'Melhor em Atendimento 2023',
        ],
        context: 'Sede corporativa · Rio de Janeiro',
    },
]

export default function Experience() {
    return (
        <section
            id='experience'
            className='
                flex flex-col items-center bg-navy-dark text-white
                pt-16 pb-20 text-center
                sm:pt-24 sm:pb-28
            '
        >
            {/* Header */}
            <FadeIn className='w-[85vw] md:w-auto mb-14 md:mb-16'>
                <p className='text-sm font-bold text-gradient tracking-widest mb-3'>EXPERIÊNCIAS</p>
                <h2 className='font-bold text-3xl sm:text-4xl md:text-5xl'>
                    <span className='text-blue-light'>Relacionamento </span>
                    <span className='text-gradient'>Corporativo na Prática</span>
                </h2>
                <p className='text-white/50 mt-4 md:text-lg max-w-lg mx-auto'>
                    Cada encontro é uma oportunidade de gerar valor. Momentos que marcaram a trajetória de relacionamento institucional e corporativo.
                </p>
            </FadeIn>

            {/* Cards */}
            <FadeInStagger
                stagger={0.12}
                className='
                    flex flex-col gap-5 w-[85vw]
                    lg:flex-row lg:items-stretch lg:w-auto lg:gap-6
                '
            >
                {experiences.map(exp => (
                    <FadeInItem key={exp.id}>
                        <div className='
                            relative flex flex-col text-left
                            rounded-3xl p-6 md:p-8
                            w-full lg:w-80
                            bg-navy-medium/50 border border-blue-accent/15
                            hover:border-blue-mid/50
                            hover:shadow-[0_0_28px_rgba(29,78,216,0.14)]
                            transition-all duration-300
                            h-full
                        '>
                            {/* Label */}
                            <span className='text-xs font-bold text-blue-mid/60 tracking-widest mb-5 uppercase'>
                                {exp.label}
                            </span>

                            {/* Icon + Title */}
                            <div className='flex items-start gap-3 mb-4'>
                                <div className='
                                    flex items-center justify-center
                                    w-10 h-10 rounded-xl shrink-0
                                    bg-blue-accent/12 border border-blue-accent/25
                                '>
                                    <exp.Icon size={18} className='text-blue-light' />
                                </div>
                                <h3 className='text-lg font-bold leading-snug pt-1'>{exp.title}</h3>
                            </div>

                            {/* Divider */}
                            <hr className='border-blue-accent/10 mb-4'/>

                            {/* Descrição */}
                            <p className='text-white/55 text-sm leading-relaxed mb-6 flex-1'>{exp.desc}</p>

                            {/* Highlights */}
                            <div className='flex flex-col gap-2 mb-6'>
                                {exp.highlights.map((h, i) => (
                                    <div key={i} className='flex items-start gap-2.5'>
                                        <span className='w-1.5 h-1.5 rounded-full bg-blue-mid shrink-0 mt-1.5'/>
                                        <span className='text-xs text-white/70'>{h}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Context */}
                            <div className='flex items-center gap-2 text-white/30 text-xs mt-auto'>
                                <MapPin size={12} className='shrink-0'/>
                                {exp.context}
                            </div>
                        </div>
                    </FadeInItem>
                ))}
            </FadeInStagger>

            {/* Cases de Sucesso — rodapé */}
            <FadeIn delay={0.35} className='w-[85vw] lg:w-auto mt-12'>
                <div className='flex items-center gap-4'>
                    <hr className='flex-1 border-white/8'/>
                    <span className='text-white/20 text-xs tracking-wide'>RELACIONAMENTO EM AÇÃO</span>
                    <hr className='flex-1 border-white/8'/>
                </div>
                <p className='text-center text-white/35 text-sm mt-5 max-w-md mx-auto leading-relaxed'>
                    Empresas atendidas: ACIANF, Larisol Laticínios, MELA, Rio ESG, Giraffas, entre outras. Todas construídas sobre escuta e confiança.
                </p>
            </FadeIn>
        </section>
    )
}
