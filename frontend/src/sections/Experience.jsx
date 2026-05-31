import { Building2, MapPin, Mic } from 'lucide-react'
import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn'
import ianExperiencias from '../assets/images/experiencias.PNG'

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
            '+20% em negócios fechados no primeiro semestre de 2026',
            '+38% de expansão territorial nacional frente aos demais estados',
            '+60 mil jovens inseridos no mercado de trabalho',
            'Projeção de 80 mil jovens atendidos até o 2º semestre de 2026',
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
        <section id='experience' className='relative w-full bg-navy-dark text-white'>

            {/* Layout: imagem esquerda | conteúdo direita — ativo a partir de 2xl */}
            <div className='flex flex-col items-center 2xl:grid 2xl:grid-cols-[34%_66%] 2xl:items-stretch'>

                {/* Imagem lateral esquerda — só 2xl+ */}
                <div className='hidden 2xl:block relative overflow-hidden'>
                    <img
                        src={ianExperiencias}
                        alt="Ian Mello em evento corporativo"
                        className='absolute inset-0 w-full h-full object-cover object-top'
                    />
                    {/* degradê da esquerda para a direita (funde com o fundo) */}
                    <div className='absolute right-0 top-0 h-full w-1/2 bg-linear-to-l from-navy-dark to-transparent'/>
                    {/* degradê inferior */}
                    <div className='absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-t from-navy-dark to-transparent'/>
                </div>

                {/* Conteúdo */}
                <div className='flex flex-col items-center text-center pt-8 pb-10 sm:pt-10 sm:pb-12 2xl:pl-2'>

                    {/* Header */}
                    <FadeIn className='w-[85vw] md:w-auto mb-6 md:mb-8'>
                        <p className='text-sm font-bold text-gradient tracking-widest mb-3'>EXPERIÊNCIAS</p>
                        <h2 className='font-bold text-3xl sm:text-4xl md:text-5xl'>
                            <span className='text-blue-light'>Relacionamento </span>
                            <span className='text-gradient'>Corporativo na Prática</span>
                        </h2>
                        <p className='text-white/50 mt-4 md:text-lg max-w-lg mx-auto'>
                            Cada encontro é uma oportunidade de gerar valor. Momentos que marcaram a trajetória de relacionamento institucional e corporativo.
                        </p>
                    </FadeIn>

                    {/* Foto — mobile/tablet */}
                    <FadeIn className='2xl:hidden w-[85vw] relative h-56 sm:h-64 rounded-3xl overflow-hidden mb-6 border border-blue-accent/15'>
                        <img
                            src={ianExperiencias}
                            alt="Ian Mello em evento corporativo"
                            className='w-full h-full object-cover object-top'
                        />
                        <div className='absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy-dark to-transparent'/>
                        <div className='absolute inset-x-0 top-0 h-10 bg-linear-to-b from-navy-dark/50 to-transparent'/>
                        <div className='absolute bottom-4 left-5 text-left'>
                            <p className='text-[10px] font-bold tracking-widest text-blue-mid/70 mb-0.5'>EM CAMPO</p>
                            <p className='text-sm font-semibold text-white leading-snug'>Relacionamento na prática</p>
                        </div>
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
                                    rounded-3xl p-5 md:p-6
                                    w-full lg:w-80
                                    bg-navy-medium/50 border border-blue-accent/15
                                    hover:border-blue-mid/50
                                    hover:shadow-[0_0_28px_rgba(29,78,216,0.14)]
                                    transition-all duration-300
                                    h-full
                                '>
                                    <span className='text-xs font-bold text-blue-mid/60 tracking-widest mb-3 uppercase'>
                                        {exp.label}
                                    </span>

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

                                    <hr className='border-blue-accent/10 mb-4'/>

                                    <p className='text-white/55 text-sm leading-relaxed mb-4'>{exp.desc}</p>

                                    <div className='flex flex-col gap-1.5 mb-4'>
                                        {exp.highlights.map((h, i) => (
                                            <div key={i} className='flex items-start gap-2.5'>
                                                <span className='w-1.5 h-1.5 rounded-full bg-blue-mid shrink-0 mt-1.5'/>
                                                <span className='text-xs text-white/70'>{h}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className='flex-1'/>

                                    <div className='flex items-center gap-2 text-white/30 text-xs'>
                                        <MapPin size={12} className='shrink-0'/>
                                        {exp.context}
                                    </div>
                                </div>
                            </FadeInItem>
                        ))}
                    </FadeInStagger>

                    {/* Rodapé */}
                    <FadeIn delay={0.35} className='w-[85vw] lg:w-auto mt-6'>
                        <div className='flex items-center gap-4'>
                            <hr className='flex-1 border-white/8'/>
                            <span className='text-white/20 text-xs tracking-wide'>RELACIONAMENTO EM AÇÃO</span>
                            <hr className='flex-1 border-white/8'/>
                        </div>
                        <p className='text-center text-white/35 text-sm mt-5 max-w-md mx-auto leading-relaxed'>
                            Empresas atendidas: ACIANF, Larisol Laticínios, MELA, Rio ESG, Giraffas, entre outras. Todas construídas sobre escuta e confiança.
                        </p>
                    </FadeIn>

                </div>
            </div>
         </section>
    )
}
