import { useState, useEffect, useRef } from "react";

function AboutHook() {

    const [title, setTitle] = useState("About Library");

    const headingRef = useRef(null);

    useEffect(() => {

        document.title = title;

        if (headingRef.current) {

            headingRef.current.style.color = "blue";

        }

    }, [title]);

    return (

        <div className="card">

            <div className="card-body">

                <h2 ref={headingRef}>
                    {title}
                </h2>

                <hr />

                <p>

                    Website Perpustakaan ini dibuat menggunakan
                    <b> React Hook</b>.

                </p>

                <p>

                    Project ini merupakan lanjutan dari Modul 14
                    dengan implementasi:

                </p>

                <ul>

                    <li>useState()</li>

                    <li>useEffect()</li>

                    <li>useRef()</li>

                    <li>React Router DOM</li>

                </ul>

                <button
                    className="btn btn-primary"
                    onClick={() => setTitle("React Hook Library")}>

                    Ubah Judul

                </button>

            </div>

        </div>

    );

}

export default AboutHook;