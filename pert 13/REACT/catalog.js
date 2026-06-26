import React, { Component } from "react";

import CatalogItem from "./CatalogItem";
import books from "../data/books";

class Catalog extends Component {

    render() {

        return (

            <div className="catalog">

                {
                    books.map((book) => (

                        <CatalogItem
                            key={book.id}
                            book={book}
                        />

                    ))
                }

            </div>

        );

    }

}

export default Catalog;