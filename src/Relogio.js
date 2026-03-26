import { useEffect, useState } from "react";

function Relogio() {

    const [hora, setHora] = useState('');

    useEffect(() => {
        const intervalo = setInterval(() => {
            setHora(new Date().toLocaleTimeString())
        }, 1000);
        return () => clearInterval(intervalo)
    }, []);
    return <p>{hora}</p>
}

export default Relogio;