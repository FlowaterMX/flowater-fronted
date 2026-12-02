
import {
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader
} from "flowbite-react";

export function CustomModal({
    show,
    onClose,
    title,
    children,
    footer,
    size = "3xl",
    dismissible = true
}) {
    return (
        <Modal
            show={show}
            onClose={onClose}
            size={size}
            dismissible={dismissible}
        >
            <ModalHeader>{title}</ModalHeader>

            <ModalBody>
                {children}
            </ModalBody>

            {footer && (
                <ModalFooter>
                    {footer}
                </ModalFooter>
            )}
        </Modal>
    );
}
