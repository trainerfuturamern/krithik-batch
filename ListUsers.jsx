import { Col, Container, Form, Image, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import "./ListProducts.css";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import { deleteProduct } from "../redux/productSlice";
import { toast } from "react-toastify";
import { updateUserRole } from "../redux/userSlice";

const ListUsers = () => {

    const { users } = useSelector((state) => state.userState);
    const dispatch = useDispatch();

    const handleUserRoleChange = (id, role)=>{
        dispatch(updateUserRole({id, role}));
        toast.success("User role updated!");
    }

    return (
        <Container className="mt-4">
            <Row>
                <Col>
                    <h4>List Users</h4>
                </Col>
            </Row>
            <Row>
                {users.length > 0 ? (
                    <Col>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Fullname</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Role</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, i) => (
                                    <tr key={i}>
                                        <td>
                                            {i + 1}
                                        </td>

                                        <td>
                                            {user?.fullName ?? ''}
                                        </td>

                                        <td>
                                            {user?.email ?? ''}
                                        </td>
                                        <td>
                                            {user?.status ? "Active" : "Inactive"}
                                        </td>
                                        <td>
                                            <Form.Select 
                                            defaultValue={user?.role}
                                            onChange={(event)=>handleUserRoleChange(user?.id, event.target.value)}
                                            >
                                                <option value="admin">Admin</option>
                                                <option value="seller">Seller</option>
                                                <option value="user">User</option>
                                            </Form.Select>
                                        </td>
                                        <td>
                                            <MdDelete size={20} className="text-danger" />
                                        </td>
                                    </tr>
                                ))}

                            </tbody>
                        </Table>
                    </Col>
                ) : (
                    <Col className="text-center">
                        <h4>Users not found</h4>
                    </Col>
                )}

            </Row>
        </Container>
    )
}

export default ListUsers;