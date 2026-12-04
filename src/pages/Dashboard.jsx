import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import './Dashboard.css'

function Dashboard() {

    const [totalLivros, setTotalLivros] = useState(0)

    useEffect(() => {
        buscarLivros()
    }, [])

    async function buscarLivros() {

        const { count, error } = await supabase
            .from('livros')
            .select('*', { count: 'exact', head: true })

        if (!error) {
            setTotalLivros(count || 0)
        }
    }

    return (
        <PaginaLayout>

            <div className="dashboard">

                <h1>Bem-vindo à Biblioteca!</h1>

                <p>Gerencie os livros cadastrados no sistema.</p>

                <div className="cartoes-dashboard">

                    <div className="cartao-dashboard">
                        <span>📚</span>
                        <h3>Total de livros</h3>
                        <h2>{totalLivros}</h2>
                    </div>

                    <div className="cartao-dashboard">
                        <span>📖</span>
                        <h3>Biblioteca Digital</h3>
                        <h2>Online</h2>
                    </div>

                </div>

            </div>

        </PaginaLayout>
    )
}

export default Dashboard