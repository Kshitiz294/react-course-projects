import React, { Component } from "react";
import { Button, Container, Form } from "react-bootstrap";

class Signup extends Component<{}, { [key: string]: any}> {
    constructor(props: any) {
        super(props);
        this.state = {
            signUpForm: {
                name: '',
                email: '',
                password: '',
                contact: '',
                city: '',
                resume: React.createRef()
            }
        }
    }

    handleChange = (event: any) => {
        const updatedForm = {...this.state.signUpForm, [event.target.name]: event.target.value}
        this.setState({signUpForm: updatedForm});
    }

    handleSubmit = (event: any) => {
        console.log(this.state.signUpForm);
        event.preventDefault();
    }

    render() {
        return (
            <Container className="p-3">
                <Form onSubmit={this.handleSubmit}>
                    <Form.Group controlId="name">
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" placeholder="Enter name" name="name" value={this.state.signUpForm.name} onChange={this.handleChange} />
                    </Form.Group>

                    <Form.Group controlId="email">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" name="email" value={this.state.signUpForm.email} onChange={this.handleChange} />
                        <Form.Text className="text-muted">
                            We'll never share your email with anyone else.
                        </Form.Text>
                    </Form.Group>

                    <Form.Group controlId="password">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" name="password" value={this.state.signUpForm.password} onChange={this.handleChange} />
                    </Form.Group>

                    <Form.Group controlId="contact">
                        <Form.Label>Mobile number</Form.Label>
                        <Form.Control type="number" placeholder="Number" name="contact" value={this.state.signUpForm.contact} onChange={this.handleChange} />
                    </Form.Group>

                    <Form.Group controlId="city">
                        <Form.Label>Current City</Form.Label>
                        <Form.Control type="text" placeholder="City" name="city" value={this.state.signUpForm.city} onChange={this.handleChange}/>
                    </Form.Group>

                    <Form.File>
                        {/* <Button variant="success">Upload Resume</Button> */}
                        <Form.File.Input ref={this.state.signUpForm.resume}/>
                    </Form.File>
                    <Button variant="primary" type="submit">
                        Submit
                    </Button>
                </Form>
            </Container>
        );
    }
}

export default Signup;