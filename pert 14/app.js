import GuestBook from "./page/GuestBook";
    <><Route path="guestbook" element={<GuestBook />} /><Routes>
    <Route path="/" element={<Layout />}>
        <Route index element={<Main />} />
        <Route path="about" element={<About />} />
        <Route path="guestbook" element={<GuestBook />} />
    </Route>
</Routes></>
