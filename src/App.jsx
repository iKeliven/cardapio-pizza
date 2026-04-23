import './App.css'
import api from './services/api'
import PizzaCard from './components/PizzaCard'
import { useState, useEffect } from 'react'

function App() {
  const [pizzas, setPizzas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMenu() {
      try {
        //conectando com a rota da api
        const response = await api.get('/pizza')
        console.log("dados", response.data)
        setPizzas(response.data)
      } catch (error) {
        console.error("Erro ao carregar o cardápio", error)
      } finally {
        setLoading(false)
      }
    }
    fetchMenu()
  }, [])

  //funcao que filtra as pizzas pro categoria
  const renderCategory = (categoryName) => {
    const filtered = pizzas.filter(i => i.categoria === categoryName)
    //verificacao caso nao tenha categorias
    if (filtered.length === 0) return null
    //se as categorias nao forem nulas, retorna abaixo
    return (
      <div key={categoryName} className="content">
        <h1>Pizzas {categoryName}</h1>
        <div className="pizza-grid">
          {filtered.map(item => {

           return < PizzaCard key={item.id} pizza={item} />

          })
          }
        </div>
      </div>
    )
  }
  if (loading)
    return
  <div className="container">Carregando...</div>

  return (
    <main>
      <div className="container">
        <header>
          <h1>Cardápio de pizzas</h1>
        </header>
        {//carregar as renderCategory em seções organizadas
        }
        {renderCategory('tradicionais')}
        {renderCategory('especiais')}
        {renderCategory('doces')}
      </div>
    </main>
  )
}

export default App
