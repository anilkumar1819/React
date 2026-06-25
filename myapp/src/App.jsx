import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Homeclass from "./ClassComponents/Homeclass";
import Aboutclass from "./ClassComponents/Aboutclass";
import Contactclass from "./ClassComponents/Contactclass";
import Greeting from "./Greeting";

function App() {
  let name = "Anil";
  let age = 22;
  return (
    <>
    <h1>Hello Everyone</h1>
    <h3>Welcome to react!!!</h3>
    <Home />
    <Homeclass />
    <About />
    <Aboutclass />
    <Contact />
    <Contactclass />
    <Greeting name={name} age={age} favcolor={"Blue"}/>
    </>
  )
}
export default App;