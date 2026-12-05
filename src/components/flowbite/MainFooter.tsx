import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import LogoComponent from '../LogoComponent';
import {
    Footer,
    FooterCopyright,
    FooterDivider,
    FooterLink,
    FooterLinkGroup,
    FooterTitle,
} from "flowbite-react";

import { faFacebook, faGithub, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router';
import { useState } from 'react';
import { CustomModal } from '../atom/CustomModal';
import TeamMembers from '../organism/TeamMembers';
import ODS6 from '../atom/ODS6';
import TeacherCards from '../atom/Teachers';

export function MainFooter() {
    const [openModal, setOpenModal] = useState(false);
    const [openODSModal, setOpenODSModal] = useState(false);
    const [openTeachersModal, setOpenTeachersModal] = useState(false);

    return (
        <>
            <Footer container className='bg-[#09304a] dark:bg-primario mt-10 rounded-t-4xl rounded-b-none'>
                <div className="w-full ">
                    <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1 ">
                        <div>
                            <a href="/" className='cursor-pointer'>
                                <LogoComponent variant='white' />
                            </a>

                            <p className='text-white/70 mt-5 mb-8 md:ml-7 text-sm md:text-base'>Tecnológico de Monterrey Campus Cuernavaca <br /> Autopista México-Cuernavaca (México 95D) km 104, <br /> Colonia Real del Puente, C.P. 62790, Xochitepec, Morelos.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6">
                            <div>
                                <FooterTitle title="Enlaces" className='text-white' />
                                <FooterLinkGroup col className='text-white' >
                                    <FooterLink href="#inicio">Inicio</FooterLink>
                                    <FooterLink href="#conoce-flowater">Conoce Flowater</FooterLink>
                                    <FooterLink href="#contacto">Contacto</FooterLink>
                                    <Link to="/dashboard">Dasboard</Link>
                                </FooterLinkGroup>
                            </div>
                            <div>
                                <FooterTitle title="Nosotros" className='text-white' />
                                <FooterLinkGroup col className='text-white' >
                                    <button
                                        onClick={() => setOpenModal(true)}
                                        className="text-left hover:underline cursor-pointer">
                                        Equipo
                                    </button>
                                    <button
                                        onClick={() => setOpenTeachersModal(true)}
                                        className="text-left hover:underline cursor-pointer">
                                        Profesores
                                    </button>
                                </FooterLinkGroup>
                            </div>
                            <div>
                                <FooterTitle title="Nuestro proyecto" className="text-white" />
                                <FooterLinkGroup col className="text-white">
                                    <FooterLink href="#conoce-flowater">Sobre Flowater</FooterLink>
                                    <button
                                        onClick={() => setOpenODSModal(true)}
                                        className="text-left hover:underline cursor-pointer">
                                        ODS 6: Agua limpia y saneamiento
                                    </button>
                                    <FooterLink href="https://tec.mx/es" target='_blank'>Tecnológico de Monterrey</FooterLink>
                                </FooterLinkGroup>
                            </div>
                        </div>
                    </div>
                    <FooterDivider className="border-gray-600 dark:border-white/15" />
                    <div className="w-full sm:flex sm:items-center sm:justify-between">
                        <FooterCopyright href="#" by="Flowater™ es un proyecto con fines académicos" year={2026} />
                        <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
                            <FontAwesomeIcon icon={faInstagram} className="text-white text-2xl" />
                            <FontAwesomeIcon icon={faFacebook} className="text-white text-2xl" />
                            <FontAwesomeIcon icon={faGithub} className="text-white text-2xl" />
                        </div>
                    </div>
                </div>
            </Footer>

            <CustomModal
                show={openModal}
                onClose={() => setOpenModal(false)}
                title="Conoce a nuestro equipo"
                size="4xl"
                footer={false}
            >
                <div className="text-gray-700 dark:text-gray-300">
                    <TeamMembers />
                </div>
            </CustomModal>

            <CustomModal
                show={openODSModal}
                onClose={() => setOpenODSModal(false)}
                title="Nuestro compromiso con el ODS 6"
                size="4xl"
                footer={false}
            >
                <div className="text-gray-700 dark:text-gray-300">
                    <ODS6 />
                </div>
            </CustomModal>

            <CustomModal
                show={openTeachersModal}
                onClose={() => setOpenTeachersModal(false)}
                title="Profesores que compartieron su conocimiento"
                size="4xl"
                footer={false}
            >
                <div className="text-gray-700 dark:text-gray-300">
                    <TeacherCards />
                </div>
            </CustomModal>


        </>

    );
}
