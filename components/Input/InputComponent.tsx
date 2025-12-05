'use client'

import './InputComponent.css'
import {useState} from "react";

const InputComponent = () => {
    const [value, setValue] = useState('')

    const clearInput = () => setValue('')

    return (
        <div className="input-text">
            <label className="input-text-label">Correo Electronico</label>

            <input
                placeholder="Escribe tu correo electrónico"
                onChange={(e) => setValue(e.target.value)}
                value={value}
            />

            {value && <button className="input-text-clear" onClick={clearInput}>x</button>}

        </div>
    );
};

export default InputComponent