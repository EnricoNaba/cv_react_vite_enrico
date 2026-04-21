import { useRef } from 'react'
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
    const sectionRef = useRef(null);
    const PowerBiRef = useRef(null);
    const projetoglutaoRef = useRef(null);
    const donkeyRef = useRef(null);

    useGSAP(() => {
        const projetcs = [PowerBiRef.current, projetoglutaoRef.current, donkeyRef.current];

        projetcs.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    y: 50, opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom-=100'
                    }
                }
            )
        })
        projetcs.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    y: 50, opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom-=100'
                    }
                }
            )
        })
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5 }
        )
    }, []);

    return (

        <section id="work" ref={sectionRef} className='app-showcase'>
            <div className='w-full'>
                <div className='showcaselayout'>
                    {/*LEFT */}
                    <div className='first-project-wrapper' ref={PowerBiRef}>
                        <div className='image-wrapper'>
                            <img src='/assets/public/images/PbiNestle.png' alt='PowerBi' className='w-1900 h-full object-contain object-center' />
                        </div>
                        <div className='text-content'>
                            <h2>Dashboard Executivo: Controle do Programa "Perda Zero"📊📉</h2>
                            <p className='text-white-50 md:text-xl'>Dashboard Executivo (Power BI): Desenvolvimento de painéis estratégicos para monitoramento de consumo de materiais e KPIs do programa "Perda Zero".

                                Análise de Impacto: Modelagem de dados para identificação de ganhos de eficiência e gargalos operacionais (Top 5 ofensores) em R$ e %.

                                Apresentação Executiva: Condução de workshop gerencial para suporte à tomada de decisão baseada em dados junto à diretoria. </p>
                        </div>
                    </div>
                    {/*RIGHT */}
                    <div className='project-list-wrapper overflow-hidden'>
                        <div className='project' ref={projetoglutaoRef}>
                            <div className='image-wrapper bg-[#ffefdb]'>
                                <img src='/assets/public/images/projetoglutao.png' alt='APP Glutão' />
                            </div>
                            <h2>Web App de Delivery "Single-Store" (Iniciativa Acadêmica)🍔🍽️</h2>
                            <p>Arquitetura Vanilla Web: Criação de protótipo funcional de E-commerce gastronômico utilizando HTML5 semântico, CSS3 (Grid/Flexbox) e JavaScript puro.

                                Lógica de Negócio: Desenvolvimento de algoritmo para gerenciamento de carrinho de compras, manipulação dinâmica de DOM e formatação monetária.

                                UX/UI Mobile-First: Interface 100% responsiva com foco em performance, microinterações nativas e integração com Google Maps API.</p>
                        </div>

                        <div className='project' ref={donkeyRef}>
                            <div className='image-wrapper bg-[#ffe7eb]'>
                                <img src='/assets/public/images/projeto.donkey.png' alt='Game Donkey' />
                            </div>
                            <h2> Donkey Gong: Meu Primeiro Jogo Retro em JavaScript! 🕹️</h2>
                            <p>Desenvolvimento de um jogo de plataforma (Infinite Runner) do zero utilizando apenas JavaScript Vanilla e HTML5 Canvas, sem engines de terceiros.
                                Implementação de motor de jogo customizado com requestAnimationFrame, aplicando conceitos físicos de gravidade, eixos dinâmicos e detecção matemática de colisão (AABB).
                                Estruturação de lógica gerencial de estados (Start, Over), dificuldade progressiva (aceleração do jogo) e salvamento de High Scores.
                                Mapeamento de eventos responsivo, suportando controles via teclado (Desktop) e toque nativo na tela (Mobile).</p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
export default ShowcaseSection