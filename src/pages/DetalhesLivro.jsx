import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import Botao from '../component/Botao'
import './DetalhesLivro.css'

function DetalhesLivro() {

    const { id } = useParams()
    const navegar = useNavigate()

    const [livro, setLivro] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        buscarLivro()
    }, [id])

    async function buscarLivro() {

        const { data, error } = await supabase
            .from('livros')
            .select('*')
            .eq('id', id)
            .single()

        if (!error) {
            setLivro(data)
        }

        setCarregando(false)
    }

    return (
        <PaginaLayout>

            <div className="pagina-detalhes">

                <h1>Detalhes do livro</h1>

                {carregando ? (

                    <p>Carregando informações...</p>

                ) : livro ? (

                    <div className="cartao-detalhes">

                        <div className="livro-icone">📖</div>

                        <h2>{livro.livro}</h2>

                        <div className="informacoes-livro">

                            <p>
                                <strong>ID:</strong> {livro.id}
                            </p>

                            <p>
                                <strong>Descrição:</strong> {livro.descricao}
                            </p>

                            <p>
                                <strong>Autor:</strong> {livro.autor}
                            </p>

                            <p>
                                <strong>Editora:</strong> {livro.editora}
                            </p>

                            <p>
                                <strong>Categoria:</strong> {livro.categoria}
                            </p>

                        </div>

                        <div className="botoes-detalhes">

                            <Botao
                                onClick={() => navegar(`/editar-livro/${livro.id}`)}
                            >
                                Editar livro
                            </Botao>

                            <Botao
                                cor="cinza"
                                onClick={() => navegar('/livros')}
                            >
                                Voltar
                            </Botao>

                        </div>

                    </div>

                ) : (

                    <p>Livro não encontrado.</p>

                )}

            </div>

        </PaginaLayout>
    )
}

export default DetalhesLivro