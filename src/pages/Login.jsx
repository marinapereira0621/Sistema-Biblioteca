
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from '../component/Botao'
import CampoTexto from '../component/CampoTexto'
import './Login.css'
import imagemLogin from '../imagens/sua-imagem.jpg'

function Login() {
    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function entrar(e) {
        e.preventDefault()
        setMensagem('')

        if (!email.trim() || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }

        setCarregando(true)

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password: senha
            })

            if (error) {
                setMensagem('E-mail ou senha incorretos!')
                return
            }

            navegar('/dashboard')

        } catch (error) {
            setMensagem('Erro ao realizar login.')
            console.error(error)
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="tela-login">

            <div className="login-lateral">
                <img
                    src={imagemLogin}
                    alt="Biblioteca"
                    className="login-imagem"
                />

                <div className="login-overlay"></div>

                <div className="login-conteudo">
                    <div className="login-logo">
                        📚
                    </div>

                    <span className="login-identificacao">
                        BIBLIOTECA DIGITAL
                    </span>

                    <h1>Conhecimento ao seu alcance.</h1>

                    <p>
                        Organize seus livros, gerencie seu acervo
                        e tenha uma experiência completa na
                        administração da biblioteca.
                    </p>

                    <div className="login-detalhes">
                        ✦ Organização em cada página.
                    </div>
                </div>
            </div>

            <div className="login-area">
                <form className="caixa-login" onSubmit={entrar}>

                    <div className="icone-login">
                        📚
                    </div>

                    <span className="login-etiqueta">
                        ÁREA RESTRITA
                    </span>

                    <h2>Biblioteca Digital</h2>

                    <p className="login-descricao">
                        Entre para acessar o sistema.
                    </p>

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Digite seu e-mail"
                        obrigatorio
                    />

                    <CampoTexto
                        label="Senha"
                        tipo="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                        obrigatorio
                    />

                    {mensagem && (
                        <p className="mensagem-erro">
                            {mensagem}
                        </p>
                    )}

                    <Botao tipo="submit" disabled={carregando}>
                        {carregando ? 'Entrando...' : 'Entrar no sistema'}
                    </Botao>

                    <div className="login-rodape">
                        Biblioteca Digital • Sistema de Gestão
                    </div>

                </form>
            </div>

        </div>
    )
}

export default Login
