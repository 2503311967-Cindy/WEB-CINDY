import React, { Component } from "react";
import { FiBookmark } from "react-icons/fi";
import { FaBookmark } from "react-icons/fa";

class CatalogItem extends Component {

    constructor(props) {
        super(props);

        this.state = {
            bookmark: false
        };

        this.check_bookmark = this.check_bookmark.bind(this);
    }

    check_bookmark() {
        this.setState({
            bookmark: !this.state.bookmark
        });
    }

    render() {

        const { book } = this.props;

        return (

            <div className="card">

                <img
                    src={book.image}
                    alt={book.title}
                    className="book-image"
                />

                <div className="card-body">

                    <h3>{book.title}</h3>

                    <p>
                        <strong>Penulis :</strong> {book.author}
                    </p>

                    <p>
                        <strong>Tahun :</strong> {book.year}
                    </p>

                </div>

                <div
                    className="bookmark-area"
                    onClick={this.check_bookmark}
                >

                    {
                        this.state.bookmark
                        ?
                        <>
                            <span className="bookmark-text">
                                Bookmark!
                            </span>

                            <FaBookmark
                                size={24}
                                color="#f39c12"
                            />
                        </>
                        :
                        <>
                            <FiBookmark
                                size={24}
                            />
                        </>
                    }

                </div>

            </div>

        );

    }

}

export default CatalogItem;