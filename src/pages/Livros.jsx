import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import Botao from '../component/Botao'
import './Livros.css'

function Livros() {

    const [livros, setLivros] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [mensagem, setMensagem] = useState('')

    useEffect(() => {
        buscarLivros()
    }, [])

    async function buscarLivros() {

        setCarregando(true)

        const { data, error } = await supabase
            .from('livros')
            .select('*')
            .order('livro')

        if (error) {
            setMensagem('Erro ao carregar os livros.')
        } else {
            setLivros(data)
            setMensagem('')
        }

        setCarregando(false)
    }

    async function excluirLivro(id) {

        const confirmar = window.confirm(
            'Deseja realmente excluir este livro?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('livros')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir livro!')
        } else {
            alert('Livro excluído com sucesso!')
            buscarLivros()
        }
    }

    return (
        <PaginaLayout>

            <div className="pagina-livros">

                <div className="cabecalho-livros">

                    <div>
                        <h1>Livros cadastrados</h1>
                        <p>Consulte e gerencie os livros da biblioteca.</p>
                    </div>

                    <Link to="/novo-livro">
                        <Botao>+ Novo Livro</Botao>
                    </Link>

                </div>

                {mensagem && <p className="erro">{mensagem}</p>}

                {carregando ? (
                    <p>Carregando livros...</p>
                ) : (

                    <div className="tabela-container">

                        <table className="tabela-livros">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Livro</th>
                                    <th>Autor</th>
                                    <th>Editora</th>
                                    <th>Categoria</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>

                                {livros.length === 0 ? (

                                    <tr>
                                        <td colSpan="6">
                                            Nenhum livro cadastrado.
                                        </td>
                                    </tr>

                                ) : (

                                    livros.map((livro) => (

                                        <tr key={livro.id}>

                                            <td>{livro.id}</td>
                                            <td>{livro.livro}</td>
                                            <td>{livro.autor}</td>
                                            <td>{livro.editora}</td>
                                            <td>{livro.categoria}</td>

                                            <td className="acoes">

                                                <Link to={`/detalhes-livro/${livro.id}`}>
                                                    <button className="botao-acao detalhes">
                                                        Ver
                                                    </button>
                                                </Link>

                                                <Link to={`/editar-livro/${livro.id}`}>
                                                    <button className="botao-acao editar">
                                                        Editar
                                                    </button>
                                                </Link>

                                                <button
                                                    className="botao-acao excluir"
                                                    onClick={() => excluirLivro(livro.id)}
                                                >
                                                    Excluir
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </PaginaLayout>
    )
}

export default Livros