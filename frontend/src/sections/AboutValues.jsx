import { Compass, Gem, Trophy } from 'lucide-react'
import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn'

const pillars = [
    {
        Icon: Compass,
        title: 'Presença Estratégica',
        desc: 'Agenda ativa, intencional e consultiva com as grandes empresas da carteira, construindo relacionamento contínuo e crescente, de forma planejada e não reativa.',
        index: '01',
    },
    {
        Icon: Gem,
        title: 'Valor em Cada Contato',
        desc: 'Cada interação com uma empresa deve deixar algo: informação, solução, conexão ou simplesmente reconhecimento genuíno da sua realidade.',
        index: '02',
    },
    {
        Icon: Trophy,
        title: 'Resultado com Propósito',
        desc: 'Parcerias e associações como consequência natural de relacionamentos bem construídos, sem pressão comercial e com confiança consolidada.',
        index: '03',
    },
]

export default function AboutValues() {
    return (
        <section
            id='values'
            className='
                flex flex-col items-center bg-navy-dark min-w-full text-white
                pt-16 pb-12 mx-auto text-center
                sm:pb-20 sm:pt-32
            '
        >
            <div className='w-[85vw] md:w-full'>
                <FadeIn>
                    <p className='text-sm font-bold text-gradient tracking-widest mb-3'>POR QUE IAN MELLO</p>
                    <h2 className='font-bold mt-2 text-3xl sm:text-4xl md:text-5xl'>
                        <span className='text-blue-light'>Estratégia com </span>
                        <span className='text-gradient'>Alma de Relacionamento</span>
                    </h2>
                </FadeIn>

                <FadeIn delay={0.1}>
                    <div className='flex flex-col mb-10 mt-3 md:mt-6 md:mb-20'>
                        <p className='text-sm text-white/70 md:text-xl max-w-2xl mx-auto leading-relaxed'>
                            Ao longo da trajetória profissional, aprendi que a técnica abre portas, mas é a conexão humana que mantém as portas abertas.
                        </p>
                    </div>
                </FadeIn>

                <FadeInStagger stagger={0.1} className='grid grid-cols-1 mx-auto w-[85vw] lg:w-250'>
                    {pillars.map((item, index) => (
                        <FadeInItem key={index}>
                            <div className='
                                flex flex-col gap-3 px-4 py-5 rounded-2xl text-left
                                hover:bg-blue-accent/5 transition-colors duration-200
                                sm:flex-row sm:gap-8 sm:items-start
                            '>
                                <span className='
                                    text-blue-accent/50 font-bold text-4xl leading-none
                                    shrink-0 w-8
                                '>
                                    {item.index}
                                </span>
                                <div className='flex flex-col gap-1 text-left'>
                                    <div className='flex items-center gap-3 mb-1'>
                                        <item.Icon size={20} className='text-blue-mid shrink-0' />
                                        <p className='text-base font-semibold sm:text-xl md:text-2xl'>{item.title}</p>
                                    </div>
                                    <p className='text-white/60 text-sm md:text-base leading-relaxed'>{item.desc}</p>
                                </div>
                            </div>
                            {index < pillars.length - 1 && (
                                <hr className='border-blue-accent/10 mx-4' />
                            )}
                        </FadeInItem>
                    ))}
                </FadeInStagger>
            </div>
        </section>
    )
}
