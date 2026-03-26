import { useState } from "react";

function Contador() {
    const [contador, setContador] = useState(0);

    return (
        <div>
            <button onClick={() => setContador(contador + 1)}>+</button>
            <p>{contador}</p>
            <button onClick={() => setContador(contador - 1)}>-</button>
        </div>
    )
}

export default Contador;