
import './App.css'
import Counter from './components/Counter'
import Greeting from './components/Greeting'
// import SayHello from './components/SayHello'

function App() {

  return (
   <div>
   {/* <SayHello name="youssef"  logged={false}/> */}
  <Greeting name="Youssef"/>
  <Counter/>
   </div>
  )
}

export default App
