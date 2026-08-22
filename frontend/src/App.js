import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

    
    const [contacts, setContacts] = useState([]);

    
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        address: ''
    });

    
    const [editId, setEditId] = useState(null);


    
    const getContacts = async () => {
        try {
            const response = await axios.get(
                'http://localhost:5000/contacts'
            );

            setContacts(response.data);

        } catch (error) {
            console.log(error);
        }
    };


    
    useEffect(() => {
        getContacts();
    }, []);


  
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };


   
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            
            if (editId) {

                const response = await axios.put(
                    `http://localhost:5000/contacts/${editId}`,
                    form
                );

                setContacts(
                    contacts.map((contact) =>
                        contact._id === editId
                            ? response.data
                            : contact
                    )
                );

                setEditId(null);

            }

           
            else {

                const response = await axios.post(
                    'http://localhost:5000/contacts',
                    form
                );

                setContacts([
                    ...contacts,
                    response.data
                ]);
            }


            
            setForm({
                name: '',
                phone: '',
                email: '',
                address: ''
            });

        } catch (error) {
            console.log(error);
        }
    };


    
    const handleDelete = async (id) => {

        try {

            await axios.delete(
                `http://localhost:5000/contacts/${id}`
            );

            setContacts(
                contacts.filter(
                    (contact) => contact._id !== id
                )
            );

        } catch (error) {
            console.log(error);
        }
    };


   
    const handleEdit = (contact) => {

        setForm({
            name: contact.name,
            phone: contact.phone,
            email: contact.email,
            address: contact.address
        });

        setEditId(contact._id);
    };


    return (
        <div className="App">

            <h1>Contact Book</h1>

            {/* Contact Form */}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId ? 'Update Contact' : 'Add Contact'}
                </button>

            </form>


            {/* Contact List */}

            <h2>Contact List</h2>

            {contacts.map((contact) => (

                <div className="contact" key={contact._id}>

                    <h3>{contact.name}</h3>

                    <p>Phone: {contact.phone}</p>

                    <p>Email: {contact.email}</p>

                    <p>Address: {contact.address}</p>

                    <button
                        onClick={() => handleEdit(contact)}
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => handleDelete(contact._id)}
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
}
console.log("hello world")
export default App;