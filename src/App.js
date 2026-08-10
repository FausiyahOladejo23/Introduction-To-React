import React from "react";
import { Navbar, Container, Nav, Card, Row, Col } from "react-bootstrap";

function App() {
    return (
        <>
            <div className="App">

                {/* Navbar */}
                <Navbar bg="dark" variant="dark">
                    <Container>
                        <Navbar.Brand href="#home">My React App</Navbar.Brand>

                        <Nav className="me-auto">
                            <Nav.Link href="#home">Home</Nav.Link>
                            <Nav.Link href="#about">About</Nav.Link>
                            <Nav.Link href="#contact">Contact</Nav.Link>
                        </Nav>
                    </Container>
                </Navbar>

                {/* Heading */}
                <Container className="mt-5">
                    <h1>Welcome to My React App</h1>

                    {/* Three Cards */}
                    <Row className="mt-4">

                        <Col md={4}>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Card One</Card.Title>
                                    <Card.Text>
                                        This is the first card created using React-Bootstrap.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Card Two</Card.Title>
                                    <Card.Text>
                                        This is the second card created using React-Bootstrap.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card>
                                <Card.Body>
                                    <Card.Title>Card Three</Card.Title>
                                    <Card.Text>
                                        This is the third card created using React-Bootstrap.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>
                </Container>

            </div>
        </>
    );
}

export default App;