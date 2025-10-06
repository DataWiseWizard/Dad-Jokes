import './App.css'
// import LikeButton from './LikeButton'
// import Counter from './Counter'
// import TodoList from './TodoList'
import Lottery from './Lottery'
import Ticket from './Ticket'

function App() {

  return (
    <>
    <Lottery n={3} winningSum={15} />
    </>
  )
}

export default App
