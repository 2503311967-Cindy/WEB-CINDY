import { useState } from "react";

function CatalogItem(props) {

    const [borrowed, setBorrowed] = useState(false);

    return (

        <div className="col-md-6 mb-3">

            <div className="card shadow">

                <div className="card-body">

                    <h4>{props.book.title}</h4>

                    <p>
                        <b>Penulis :</b> {props.book.author}
                    </p>

                    <p>
                        <b>Tahun :</b> {props.book.year}
                    </p>

                    <button
                        className={
                            borrowed
                                ? "btn btn-success"
                                : "btn btn-primary"
                        }
                        onClick={() => setBorrowed(!borrowed)}
                    >

                        {
                            borrowed
                                ? "Sudah Dipinjam"
                                : "Pinjam Buku"
                        }

                    </button>

                </div>

            </div>

        </div>

    );

}

export default CatalogItem;