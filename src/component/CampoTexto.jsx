import './CampoTexto.css'

function CampoTexto({ label, tipo = 'text', value, onChange, obrigatorio = false }) {
    return (
        <div className="campo-texto">
            <label>{label}</label>

            <input
                type={tipo}
                value={value}
                onChange={onChange}
                required={obrigatorio}
            />
        </div>
    )
}

export default CampoTexto