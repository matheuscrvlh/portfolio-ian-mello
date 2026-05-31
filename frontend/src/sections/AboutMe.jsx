import { Handshake, Megaphone, TrendingUp } from 'lucide-react'
import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn'
import ianAbout from '../assets/images/sobre.PNG'

const competencias = [
    { Icon: Handshake,  label: 'Relacionamento B2B',       desc: 'Gestão de carteiras com empresas, órgãos públicos e associações' },
    { Icon: Megaphone,  label: 'Comunicação Corporativa',  desc: 'Interface com setores estratégicos e gestão de imagem institucional' },
    { Icon: TrendingUp, label: 'Visão de Resultado',       desc: 'Atuação orientada a indicadores, expansão e impacto mensurável' },
]

export default function AboutMe() {
    return (
        <section
            id='aboutme'
            className='w-full flex flex-col relative items-center bg-navy-dark text-white pt-14 pb-12 xl:pt-20 xl:pb-20'
        >
            <div className='w-[85vw] xl:w-[50vw] xl:mr-[42%] text-center xl:text-left'>

                {/* Foto — mobile/tablet (substitui o painel lateral do desktop) */}
                <FadeIn className='xl:hidden w-full relative h-72 sm:h-80 rounded-3xl overflow-hidden mb-8 border border-blue-accent/15'>
                    <img
                        src={ianAbout}
                        alt="Ian Mello"
                        className='w-full h-full object-cover object-top'
                    />
                    <div className='absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-navy-dark to-transparent'/>
                    <div className='absolute inset-x-0 top-0 h-10 bg-linear-to-b from-navy-dark/60 to-transparent'/>
                </FadeIn>

                <FadeIn>
                    <h2 className='font-bold text-3xl sm:text-4xl md:text-5xl'>
                        <span className='text-blue-light'>Sobre </span>
                        <span className='text-gradient'>Mim</span>
                    </h2>
                </FadeIn>

                <FadeInStagger stagger={0.15} className='flex flex-col w-full gap-6 text-sm text-white/75 md:text-lg mt-8 md:mt-12'>
                    <FadeInItem>
                        <p className='leading-relaxed'>
                            Profissional com trajetória sólida em desenvolvimento de carteiras corporativas, parcerias institucionais e posicionamento de marca.
                            Atuo na interface entre estratégia comercial, comunicação e gestão de stakeholders, sempre com foco em gerar valor real e sustentável
                            para as organizações que represento.
                        </p>
                    </FadeInItem>
                    <FadeInItem>
                        <p className='leading-relaxed'>
                            No CIEE Rio, gerencio carteira regional abrangendo múltiplos municípios da Região Serrana do RJ, com atuação presencial e digital.
                            Conduzo apresentações e negociações institucionais diretamente com CEOs, diretores e gestores estratégicos, construindo relações de
                            confiança e gerando adesão a soluções customizadas.
                        </p>
                    </FadeInItem>
                    <FadeInItem>
                        <p className='leading-relaxed'>
                            Também atuo na área de Comunicação em interface direta com a sede corporativa, executando estratégias integradas de endomarketing,
                            gestão de marca e relacionamento com diferentes públicos. Acredito que relacionamento intencional não é volume de contatos:
                            é qualidade, timing e relevância em cada interação.
                        </p>
                    </FadeInItem>
                </FadeInStagger>

                {/* Competências — 3 cards */}
                <FadeInStagger stagger={0.12} className='grid grid-cols-1 gap-4 mt-10 md:grid-cols-3'>
                    {competencias.map(({ Icon, label, desc }) => (
                        <FadeInItem key={label}>
                            <div className='
                                flex flex-col gap-3 p-5 rounded-2xl text-left
                                bg-navy-medium/50 border border-blue-accent/15
                                hover:border-blue-accent/40 hover:bg-blue-accent/5
                                transition-all duration-200
                            '>
                                <Icon size={22} className='text-blue-mid' />
                                <p className='font-semibold text-sm md:text-base'>{label}</p>
                                <p className='text-white/45 text-xs leading-relaxed'>{desc}</p>
                            </div>
                        </FadeInItem>
                    ))}
                </FadeInStagger>
            </div>

            {/* Foto lateral — desktop */}
            <div className='hidden xl:block absolute right-0 top-0 h-full w-[40vw]'>
                <img
                    src={ianAbout}
                    alt="Ian Mello"
                    className='absolute inset-0 h-full w-full object-cover object-top'
                />
                <div className='absolute left-0 top-0 h-full w-2/5 bg-linear-to-r from-navy-dark to-transparent'/>
                <div className='absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-t from-navy-dark to-transparent'/>
            </div>
        </section>
    )
}
