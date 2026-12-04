import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import './FormularioLivro.css'

function NovoLivro() {

    const navegar = useNavigate()

    const [livro, setLivro] = useState('')
    const [descricao, setDescricao] = useState('')
    const [autor, setAutor] = useState('')
    const [editora, setEditora] = useState('')
    const [categoria, setCategoria] = useState('')

    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState(false)
    const [salvando, setSalvando] = useState(false)

    async function cadastrarLivro(e) {

        e.preventDefault()

        if (
            !livro.trim() ||
            !descricao.trim() ||
            !autor.trim() ||
            !editora.trim() ||
            !categoria.trim()
        ) {
            setErro(true)
            setMensagem('Preencha todos os campos obrigatórios!')
            return
        }

        setSalvando(true)
        setMensagem('')

        const { error } = await supabase
            .from('livros')
            .insert([
                {
                    livro: livro.trim(),
                    descricao: descricao.trim(),
                    autor: autor.trim(),
                    editora: editora.trim(),
                    categoria: categoria.trim()
                }
            ])

        setSalvando(false)

        if (error) {
            setErro(true)
            setMensagem('Erro ao cadastrar livro: ' + error.message)
        } else {
            setErro(false)
            setMensagem('Livro cadastrado com sucesso!')

            setLivro('')
            setDescricao('')
            setAutor('')
            setEditora('')
            setCategoria('')

            setTimeout(() => {
                navegar('/livros')
            }, 1000)
        }
    }

    return (
        <PaginaLayout>

            <div className="pagina-formulario">

                <h1>Cadastrar novo livro</h1>

                <p>Preencha as informações abaixo para cadastrar um livro.</p>

                <form className="formulario-livro" onSubmit={cadastrarLivro}>

                    <CampoTexto
                        label="Nome do livro *"
                        value={livro}
                        onChange={(e) => setLivro(e.target.value)}
                        obrigatorio
                    />

                    <div className="campo-texto">
                        <label>Descrição *</label>

                        <textarea
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            placeholder="Digite a descrição do livro"
                            required
                            rows="4"
                        />
                    </div>

                    <CampoTexto
                        label="Autor *"
                        value={autor}
                        onChange={(e) => setAutor(e.target.value)}
                        obrigatorio
                    />

                    <CampoTexto
                        label="Editora *"
                        value={editora}
                        onChange={(e) => setEditora(e.target.value)}
                        obrigatorio
                    />

                    <CampoTexto
                        label="Categoria *"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                        obrigatorio
                    />

                    {mensagem && (
                        <p className={erro ? 'mensagem-erro' : 'mensagem-sucesso'}>
                            {mensagem}
                        </p>
                    )}

                    <div className="botoes-formulario">

                        <Botao tipo="submit">
                            {salvando ? 'Salvando...' : 'Cadastrar Livro'}
                        </Botao>

                        <Botao
                            cor="cinza"
                            onClick={() => navegar('/livros')}
                        >
                            Voltar
                        </Botao>

                    </div>

                </form>

            </div>

        </PaginaLayout>
    )
}

export default NovoLivro