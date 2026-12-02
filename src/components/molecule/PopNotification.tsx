import { useEffect } from "react"
import { Slide, toast, ToastContainer } from "react-toastify";

export default function PopNotification() {
    useEffect(() => {
        const websocket = new WebSocket('ws://localhost:3000/alerts/live')

        websocket.onopen = () => {
            console.log('Websocket Conectado')
        }

        websocket.onmessage = (event) => {
            const alerta = JSON.parse(event.data);
            toast.error(alerta.message, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Slide,
            });
        }

        return () => websocket.close();
    }, [])

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Slide}
            />
        </>
    );
}