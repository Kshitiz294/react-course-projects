import React, { Component } from "react";
import { Button, Container, Form } from "react-bootstrap";

class Login extends Component {
    render() {
        return (
            <Container className="p-3">
                <Form>
                    <Form.Group controlId="contact">
                        <Form.Label>Mobile number</Form.Label>
                        <Form.Control type="number" placeholder="Number" />
                    </Form.Group>

                    <Form.Group controlId="password">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>

                    <Button variant="primary" type="submit">
                        Submit
                    </Button>
                </Form>
            </Container>
        );
    }
}

export default Login;