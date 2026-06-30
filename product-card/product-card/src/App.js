import "./App.css";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

// Your first name
const firstName = "Rosemary";

function App() {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      <Card style={{ width: "24rem" }} className="shadow-lg">
        <Image />

        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h3 className="mt-4">Hello, {firstName ? firstName : "there!"}</h3>

      {firstName && (
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
          alt="Profile"
          className="profile-img"
        />
      )}
    </Container>
  );
}

export default App;
