import Cabecalho from './Cabecalho'
import MenuLateral from './MenuLateral'
import './PaginaLayout.css'

function PaginaLayout({ children }) {
    return (
        <div>
            <Cabecalho />

            <div className="estrutura">
                <MenuLateral />

                <main className="conteudo">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default PaginaLayout