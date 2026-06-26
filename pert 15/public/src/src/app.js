import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import Main from "./page/Main";
import AboutHook from "./page/AboutHook";

function App() {

    return (

        <Routes>

            <Route path="/" element={<Layout />}>

                <Route index element={<Main />} />

                <Route
                    path="about"
                    element={<AboutHook />}
                />

            </Route>

        </Routes>

    );

}

export default App;