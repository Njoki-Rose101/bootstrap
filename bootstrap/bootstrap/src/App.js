import React from "react";
import { Navbar, Nav, Container, Card, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand>Movie App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Movies</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        <Container className="mt-4">
          <h1 className="text-center mb-4">Welcome to My Movie App</h1>

          <div className="d-flex justify-content-around flex-wrap gap-3">
            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Movie One</Card.Title>
                <Card.Text>This is the first movie card.</Card.Text>
                <Button variant="primary">View More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Movie Two</Card.Title>
                <Card.Text>This is the second movie card.</Card.Text>
                <Button variant="success">View More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Movie Three</Card.Title>
                <Card.Text>This is the third movie card.</Card.Text>
                <Button variant="warning">View More</Button>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;
