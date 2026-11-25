import { faClockRotateLeft, faDroplet, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import { ButtonF } from '../components/flowbite/Button';
import HeroComponent from '../components/HeroComponent';
import CardSurface from '../components/atom/CardSurface';
import IconTextBlock from '../components/molecule/IconTextBlock';
import PreSection from '../components/atom/PreSection';
import DotGrid from '../components/atom/DotGird';
import Contact from '../components/organism/Contact';
import PageContainer from '../layouts/PageContainer';
import MainNavbar from '../components/flowbite/MainNavbar';
import { MainFooter } from '../components/flowbite/MainFooter';

function Home() {
    return (
        <div className="md:px-10 mt-5">
            <PageContainer>

                <MainNavbar />

                <PreSection idSection='inicio' />
                <HeroComponent />
                <CardSurface bgColor="bg-white" padding="py-5 px-10 md:py-15 md:px-20" max_width='max-w-fit'>
                    <div className="
                    flex flex-col
                    gap-6
                    md:gap-10
                    lg:gap-19
                    xl:gap-24
                    lg:justify-between lg:items-center
                    md:flex-row">

                        <IconTextBlock
                            title="Posibles fugas"
                            description="Detecta consumo anormal"
                            icon={faDroplet}
                            iconSize="text-[clamp(1.25rem,2vw,2rem)]"
                            fontSize="text-[clamp(0.875rem,1.2vw,1.125rem)]"
                        />

                        <IconTextBlock
                            title="Alertas"
                            description="Prevee y atiende"
                            icon={faTriangleExclamation}
                            iconSize="text-[clamp(1.25rem,2vw,2rem)]"
                            fontSize="text-[clamp(0.875rem,1.2vw,1.125rem)]"
                        />

                        <IconTextBlock
                            title="Historial"
                            description="Consulta tu consumo"
                            icon={faClockRotateLeft}
                            iconSize="text-[clamp(1.25rem,2vw,2rem)]"
                            fontSize="text-[clamp(0.875rem,1.2vw,1.125rem)]"
                        />

                    </div>
                </CardSurface>

                <PreSection idSection='conoce-flowater' />
                <h2 className='upper font-medium text-4xl mb-10 dark:text-white text-primario'>Conoce Flowater</h2>

                <CardSurface bgColor="bg-primario" padding="py-12 md:py-20 px-6">
                    <div className="relative flex flex-col items-center text-center text-white">
                        {/* Grid arriba a la derecha */}
                        <DotGrid className="top-2 right-[6%] lg:right-[14%] w-8 h-8 lg:w-15 lg:h-15" />

                        {/* Grid abajo a la izquierda */}
                        <DotGrid className="bottom-20 left-[3%] lg:left-[10%] w-8 h-8 lg:w-15 lg:h-15" />

                        <h2 className="max-w-xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extralight leading-tight md:leading-snug">
                            Monitoreo inteligente para <br className="hidden md:block" />
                            un consumo responsable
                        </h2>

                        <p className="mt-4 mb-6 md:mt-6 md:mb-8 max-w-3xl text-base sm:text-lg md:text-xl lg:text-2xl font-extralight leading-relaxed">
                            Conoce cuánta agua usas, en qué momento y cuándo hay un consumo fuera de lo
                            normal. Flowater te ayuda a tomar decisiones simples para cuidar cada gota.
                        </p>

                        <ButtonF text="Saber más" color="light" size="xl" />
                    </div>
                </CardSurface>

                <PreSection idSection='contacto' />
                <Contact />

                {/* Leyenda: proyecto desarrollado por alumnos y profesores del Tecnológico de Monterrey */}
                <div className="flex flex-col md:flex-row items-center gap-5 mx-auto my-10 w-fit dark:text-white">

                    <h2>Desarrollado por alumnos y profesores del</h2>

                    {/* Logo para modo claro */}
                    <img
                        src="https://javier.rodriguez.org.mx/itesm/2014/tecnologico-de-monterrey-blue.png"
                        alt="Logo del Tecnológico de Monterrey"
                        className="max-w-40 block dark:hidden"
                    />

                    {/* Logo para modo oscuro */}
                    <img
                        src="https://javier.rodriguez.org.mx/itesm/2014/tecnologico-de-monterrey-white.webp"
                        alt="Logo del Tecnológico de Monterrey"
                        className="max-w-40 hidden dark:block"
                    />

                </div>

                <MainFooter />
            </PageContainer>
        </div>
    );
}

export default Home;