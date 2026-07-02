import Header from "./components/Header";
import AddTask from "./components/AddTask";
import Filter from "./components/Filter";
import ListTask from "./components/ListTask";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="container py-5">
      <Header />
      <AddTask />
      <Filter />
      <ListTask />
      <Footer />
    </div>
  );
}

export default App;
