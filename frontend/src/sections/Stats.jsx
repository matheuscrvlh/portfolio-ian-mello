import { FadeInStagger, FadeInItem } from '../components/FadeIn'

const stats = [
    { value: '+20%', label: 'Crescimento em Negócios', sub: 'Estratégias de esteira de vendas' },
    { value: '2023', label: 'Melhor em Atendimento',   sub: 'Reconhecimento no segmento' },
    { value: '360°', label: 'Atuação Integrada',        sub: 'Comercial, comunicação e carteira' },
]

export default function Stats() {
    return (
        <section className='bg-navy-dark border-y border-blue-accent/10'>
            <FadeInStagger
                stagger={0.12}
                className='grid grid-cols-3 max-w-3xl mx-auto px-6'
            >
                {stats.map(({ value, label, sub }, i) => (
                    <FadeInItem key={i}>
                        <div className={`
                            flex flex-col items-center text-center px-3 py-7 md:px-8 md:py-12
                            border-blue-accent/10
                            ${i < stats.length - 1 ? 'border-r' : ''}
                        `}>
                            <span className='text-3xl font-bold text-gradient md:text-5xl'>{value}</span>
                            <span className='text-white/70 text-xs font-semibold mt-2 md:text-sm'>{label}</span>
                            <span className='hidden text-white/30 text-xs mt-1 md:block'>{sub}</span>
                        </div>
                    </FadeInItem>
                ))}
            </FadeInStagger>
        </section>
    )
}
