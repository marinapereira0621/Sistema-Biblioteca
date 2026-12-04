import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from '../component/Botao'
import CampoTexto from '../component/CampoTexto'
import './Login.css'

function Login() {

    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')

    async function entrar(e) {
        e.preventDefault()

        if (!email || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha
        })

        if (error) {
            setMensagem('E-mail ou senha incorretos!')
        } else {
            navegar('/dashboard')
        }
    }

    return (
        <div className="tela-login">

            <form className="caixa-login" onSubmit={entrar}>

                <div className="icone-login">📚</div>

                <h1>Biblioteca Digital</h1>

                <p>Entre para acessar o sistema</p>

                <CampoTexto
                    label="E-mail"
                    tipo="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    obrigatorio
                />

                <CampoTexto
                    label="Senha"
                    tipo="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    obrigatorio
                />

                {mensagem && (
                    <p className="mensagem-erro">{mensagem}</p>
                )}

                <Botao tipo="submit">
                    Entrar
                </Botao>

            </form>

        </div>
    )
}

export default Login