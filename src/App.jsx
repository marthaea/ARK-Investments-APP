import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages that talk to Firebase load only when someone opens them,
// so the home page downloads much less.
const Properties = lazy(() => import("./components/Properties"));
const PropertyDetails = lazy(() => import("./components/PropertyDetails"));
const BookTour = lazy(() => import("./components/BookTour"));
const Login = lazy(() => import("./components/LogIn"));
const SignUp = lazy(() => import("./components/SignUp"));
const Profile = lazy(() => import("./components/Profile"));

function App() {
    return (
        <Router>
            <Navbar />
            <Suspense fallback={<p className="page-loading">Loading...</p>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/properties" element={<Properties />} />
                <Route path="/properties/:id" element={<PropertyDetails />} />
                <Route path="/booktour" element={<BookTour />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/profile" element={<Profile />} />
            </Routes>
            </Suspense>
            <Footer />
        </Router>
    );
}

export default App;
