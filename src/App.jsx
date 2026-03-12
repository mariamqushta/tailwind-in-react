
import './App.css'
import Mainsec from './components/mainsec'
import Nav from './components/navbar' 
import Sec1 from './components/sec1'
import Sec2 from './components/sec2'
import Sec3 from './components/sec3'
import Sec4 from './components/sec4'

function App() {


  return (
    <div className='w-full bg-blue-50 m-0 p-0 box-border relative'>
    <Nav className="" />

    <Mainsec className=""/>

    <Sec1/>
    <Sec2/>
    <Sec3/>
    <Sec4/>
    </div>
  )
}

export default App
