import Logotipo from '../../assets/img/logo/LogoSinFondo.webp';

function LogoImage() {
    return (
        <>
            <img
                className="max-w-13 sm:max-w-18"
                src={Logotipo}
                alt="Flowater"
            />
        </>
    );
}

export default LogoImage;