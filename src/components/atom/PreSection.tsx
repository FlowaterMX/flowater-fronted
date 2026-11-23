import type { IPreSectionProps } from "../../interfaces/components/IPreSectionProps";

function PreSection({ idSection }: IPreSectionProps) {
    return (
        <div
            id={idSection}
            className="scroll-mt-40" //esta clase permite que al hacer scroll tenga un margin la sección!!
        />
    );
}

export default PreSection;