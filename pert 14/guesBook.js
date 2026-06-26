import React, { Component } from "react";

class GuestBook extends Component {

    constructor(props) {
        super(props);

        this.state = {
            guestName: "",
            guests: []
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleChange(event) {
        this.setState({
            guestName: event.target.value
        });
    }

    handleSubmit(event) {
        event.preventDefault();

        if (this.state.guestName.trim() === "") return;

        const newGuest = {
            name: this.state.guestName,
            time: new Date().toLocaleString()
        };

        this.setState({
            guests: [...this.state.guests, newGuest],
            guestName: ""
        });
    }

    render() {

        return (

            <div className="container mt-4">

                <h2>Guest Book</h2>

                <form onSubmit={this.handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Guest's Name
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={this.state.guestName}
                            onChange={this.handleChange}
                            placeholder="Input your name"
                        />

                    </div>

                    <button
                        className="btn btn-primary"
                        type="submit"
                    >
                        Submit
                    </button>

                </form>

                <hr />

                <h4>Guest List</h4>

                <ul className="list-group">

                    {this.state.guests.map((guest, index) => (

                        <li
                            key={index}
                            className="list-group-item"
                        >

                            <strong>{guest.name}</strong>

                            <br />

                            <small>{guest.time}</small>

                        </li>

                    ))}

                </ul>

            </div>

        );

    }

}

export default GuestBook;