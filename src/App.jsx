import { useEffect, useState } from 'react'
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom'

import { supabase } from './supabase'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Livros from './pages/Livros'
import NovoLivro from './pages/NovoLivro'
import EditarLivro from './pages/EditarLivro'
import DetalhesLivro from './pages/DetalhesLivro'

import RotaProtegida from './component/RotaProtegida'

import './App.css'

function App() {

    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {

        async function verificarSessao() {

            const { data } = await supabase.auth.getSession()

            setSessao(data.session)
            setCarregando(false)
        }

        verificarSessao()

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_evento, sessaoAtual) => {
                setSessao(sessaoAtual)
                setCarregando(false)
            }
        )

        return () => {
            listener.subscription.unsubscribe()
        }

    }, [])

    if (carregando) {
        return <p>Carregando sistema...</p>
    }

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        sessao
                            ? <Navigate to="/dashboard" />
                            : <Login />
                    }
                />

                <Route element={
                    <RotaProtegida
                        sessao={sessao}
                        carregando={carregando}
                    />
                }>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/livros"
                        element={<Livros />}
                    />

                    <Route
                        path="/novo-livro"
                        element={<NovoLivro />}
                    />

                    <Route
                        path="/editar-livro/:id"
                        element={<EditarLivro />}
                    />

                    <Route
                        path="/detalhes-livro/:id"
                        element={<DetalhesLivro />}
                    />

                </Route>

                <Route
                    path="*"
                    element={
                        <Navigate to={sessao ? "/dashboard" : "/"} />
                    }
                />

            </Routes>

        </BrowserRouter>
    )
}

export default App