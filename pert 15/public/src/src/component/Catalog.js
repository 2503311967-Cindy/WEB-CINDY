import { useState } from "react";
import CatalogItem from "./CatalogItem";

function Catalog() {

    const [books] = useState([
        {
            id: 1,
            title: "Belajar React",
            author: "Akbar Idaman",
            year: 2023
        },
        {
            id: 2,
            title: "JavaScript Dasar",
            author: "Andre Pratama",
            year: 2022
        },
        {
            id: 3,
            title: "HTML & CSS",
            author: "Vicky Rolanda",
            year: 2021
        },
        {
            id: 4,
            title: "NodeJS",
            author: "Akbar Idaman",
            year: 2024
        }
    ]);

    return (
        <div className="row">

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

export default Catalog;     