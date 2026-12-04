import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './MenuLateral.css'

function MenuLateral() {
    const navegar = useNavigate()

    async function sair() {
        await supabase.auth.signOut()
        navegar('/')
    }

    return (
        <aside className="menu-lateral">

            <h3>Menu</h3>

            <Link to="/dashboard">Início</Link>

            <Link to="/livros">Livros</Link>

            <Link to="/novo-livro">Cadastrar Livro</Link>

            <button onClick={sair}>
                Sair
            </button>

        </aside>
    )
}

export default MenuLateral