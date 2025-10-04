import "./App.css";
import { Footer } from "./components/Footer";
import { ItemsContainer } from "./components/ItemsContainer";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <ItemsContainer />
      <Footer />
    </>
  );
}

export default App;
