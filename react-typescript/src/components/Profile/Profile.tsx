import React, { Component } from "react";
import { Card, Col, Container, Row, ListGroup, ListGroupItem } from "react-bootstrap";
import img from './download.svg';

class Profile extends Component {
    render() {
        return (
            <Container className="p-3">
                <Row>
                    <Col md={8}>
                        <Card style={{ marginBottom: '16px' }}>
                            <Card.Img variant="top" src={img}/>
                            <Card.Body>
                                <Card.Title>Kshitiz Gupta</Card.Title>
                                <Card.Subtitle>Software Engineer at Keysight Technologies</Card.Subtitle>
                                <Card.Text>Delhi, India</Card.Text>
                            </Card.Body>
                        </Card>

                        <Card>
                            <Card.Body>
                                <Card.Title>About Me</Card.Title>
                                <Card.Text>
                                    I have been working as a Software Engineer for 3 years. I have experience working in technologies like
                                    Angular, NestJs, .Net etc. Some more text to make it really look like a description.
                                    </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card style={{ marginBottom: '16px' }}>
                            <Card.Body>
                                <Card.Title>Jobs</Card.Title>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroupItem>Software Engineer at ABC Solutions</ListGroupItem>
                                <ListGroupItem>Software Engineer at ABC Solutions</ListGroupItem>
                                <ListGroupItem>Software Engineer at ABC Solutions</ListGroupItem>
                            </ListGroup>
                        </Card>
                        <Card>
                            <Card.Body>
                                <Card.Text>Enroll in our specialized courses, taught by experts in the Industry</Card.Text>
                                <Card.Link>Enroll now</Card.Link>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default Profile;