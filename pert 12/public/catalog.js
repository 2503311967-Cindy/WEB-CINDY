import React from "react";

class Catalog extends React.Component {

    render() {

        const books = [

            {
                image: "buku1.jpg",
                title: "Menguasai Pemrograman Berorientasi Objek",
                author: "Ade Rahmat Iskandar",
                publisher: "Informatika",
                year: "2020"
            },

            {
                image: "buku2.jpg",
                title: "Dasar-Dasar Pemrograman dengan .NET",
                author: "Ade Rahmat Iskandar",
                publisher: "Informatika",
                year: "2019"
            },

            {
                image: "buku3.jpg",
                title: "Metodologi Pengembangan Sistem Informasi",
                author: "Samiaji Sarosa",
                publisher: "Indeks",
                year: "2017"
            },

            {
                image: "buku4.png",
                title: "Struktur Data",
                author: "Rosa A.S",
                publisher: "Modula",
                year: "2018"
            },

            {
                image: "buku5.jpg",
                title: "Dasar Pemrograman Python 3",
                author: "Abdul Kadir",
                publisher: "Andi Publisher",
                year: "2018"
            },

            {
                image: "buku6.jpeg",
                title: "Sistem Basis Data Dan SQL",
                author: "Didik Setiyadi",
                publisher: "Mitra Wacana Media",
                year: "2020"
            },

            {
                image: "buku7.jpg",
                title: "Perancangan Basis Data Teori",
                author: "Suhartini",
                publisher: "Deepublish",
                year: "2020"
            },

            {
                image: "buku8.jpg",
                title: "Teori Dan Praktek Sistem Operasi",
                author: "Zaid Romegar Mair",
                publisher: "Deepublish",
                year: "2018"
            }

        ];

        const popularBooks = [
            books[0],
            books[4],
            books[6]
        ];

        return (

            <>

                <h2 className="text-center mb-4">
                    Katalog Buku
                </h2>

                <div className="row">

                    {books.map((book, index) => (

                        <div className="col-md-3 mb-4" key={index}>

                            <div className="card h-100 shadow-sm">

                                <img
                                    src={book.image}
                                    className="card-img-top"
                                    alt={book.title}
                                />

                                <div className="card-body">

                                    <h5>{book.title}</h5>

                                    <p>
                                        <b>Author :</b><br />
                                        {book.author}
                                    </p>

                                    <p>
                                        <b>Publisher :</b><br />
                                        {book.publisher}
                                    </p>

                                    <p>
                                        <b>Year :</b> {book.year}
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                <hr />

                <h2 className="text-center mt-5 mb-4">
                    📖 Buku Populer
                </h2>

                <div className="row">

                    {popularBooks.map((book, index) => (

                        <div className="col-md-4 mb-4" key={index}>

                            <div className="card border-success shadow">

                                <img
                                    src={book.image}
                                    className="card-img-top"
                                    alt={book.title}
                                />

                                <div className="card-body text-center">

                                    <h5>{book.title}</h5>

                                    <p>{book.author}</p>

                                    <span className="badge bg-success">
                                        Buku Terpopuler
                                    </span>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </>

        );
    }
}

export default Catalog;