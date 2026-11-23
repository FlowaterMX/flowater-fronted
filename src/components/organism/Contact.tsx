import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import CardSurface from '../atom/CardSurface';
import IconTextBlock from '../molecule/IconTextBlock';
import ContactSvg from '../../assets/svg/contact_svg.svg'
function Contact() {
    return (
        <div className="flex flex-col lg:flex-row justify-between">
            <div className='h-full max-w-100 order-2'>
                <CardSurface bgColor='bg-primario' padding='p-10'>
                    <div className='flex flex-col gap-3 text-white'>
                        <h2 className='text-4xl'>Contacto</h2>
                        <p className='my-6 font-extralight'>Ponte en contacto con nosotros y resuelve cualquier duda</p>

                        <div className="flex flex-col gap-10">

                            <IconTextBlock
                                bgColor='bg-[#325264]'
                                title='Ubicación'
                                description='Tecnológico de Monterrey Campus Cuernavaca Autopista México-Cuernavaca (México 95D) km 104, Colonia Real del Puente, C.P. 62790, Xochitepec, Morelos.'
                                icon={faLocationDot}
                                iconSize='text-3xl'
                                iconColor='text-white'
                                textColor='text-white' />


                            <IconTextBlock
                                bgColor='bg-[#325264]'
                                title='Teléfono'
                                description='777 513 0079'
                                icon={faPhone}
                                iconSize='text-3xl'
                                iconColor='text-white'
                                textColor='text-white' />

                            <IconTextBlock
                                bgColor='bg-[#325264]'
                                title='Correo'
                                description='flowater-contacto@gmail.com'
                                icon={faEnvelope}
                                iconSize='text-3xl'
                                iconColor='text-white'
                                textColor='text-white' />

                        </div>
                    </div>
                </CardSurface>
            </div>

            <div className='order-1 lg:order-2'>
                <img src={ContactSvg} alt="svg_contacto" />
            </div>
        </div>
    );
}

export default Contact