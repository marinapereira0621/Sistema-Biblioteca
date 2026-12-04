import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import './FormularioLivro.css'

function EditarLivro() {

    const { id } = useParams()
    const navegar = useNavigate()

    const [livro, setLivro] = useState('')
    const [descricao, setDescricao] = useState('')
    const [autor, setAutor] = useState('')
    const [editora, setEditora] = useState('')
    const [categoria, setCategoria] = useState('')

    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState(false)
    const [carregando, setCarregando] = useState(true)
    const [salvando, setSalvando] = useState(false)

    useEffect(() => {
        buscarLivro()
    }, [id])

    async function buscarLivro() {

        setCarregando(true)

        const { data, error } = await supabase
            .from('livros')
            .select('*')
            .eq('id', id)
            .single()

        if (error) {
            setErro(true)
            setMensagem('Erro ao carregar o livro.')
        } else {
            setLivro(data.livro || '')
            setDescricao(data.descricao || '')
            setAutor(data.autor || '')
            setEditora(data.editora || '')
            setCategoria(data.categoria || '')
        }

        setCarregando(false)
    }

    async function atualizarLivro(e) {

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

        const { error } = await supabase
            .from('livros')
            .update({
                livro: livro.trim(),
                descricao: descricao.trim(),
                autor: autor.trim(),
                editora: editora.trim(),
                categoria: categoria.trim()
            })
            .eq('id', id)

        setSalvando(false)

        if (error) {
            setErro(true)
            setMensagem('Erro ao atualizar livro: ' + error.message)
        } else {
            setErro(false)
            setMensagem('Livro atualizado com sucesso!')

            setTimeout(() => {
                navegar('/livros')
            }, 1000)
        }
    }

    if (carregando) {
        return (
            <PaginaLayout>
                <p>Carregando informações do livro...</p>
            </PaginaLayout>
        )
    }

    return (
        <PaginaLayout>

            <div className="pagina-formulario">

                <h1>Editar livro</h1>

                <p>Atualize as informações do livro selecionado.</p>

                <form className="formulario-livro" onSubmit={atualizarLivro}>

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
                            rows="4"
                            required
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
                            {salvando ? 'Salvando...' : 'Salvar alterações'}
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

export default EditarLivro