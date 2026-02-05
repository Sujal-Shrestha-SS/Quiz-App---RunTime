# React router

1. What React Router is (and is not)
2. Installation & setup
3. Routes and Route (the foundation)
4. Navigation (links vs anchors)
5. useNavigate (programmatic navigation)
6. URL params (dynamic routes)
7. Nested routes
8. Index routes (default child)
9. Layout routes (shared UI)
10. 404 / Not Found routes
11. Search params (query strings)
12. Route protection (auth / private routes)
13. Navigate component (redirects)
14. useLocation (current URL info)
15. Relative vs absolute paths
16. Common mistakes to avoid
17. What you should practice next



# 1. What React Router is (and is not)

React Router lets you:

Map URLs → React components

Navigate without page reloads

Build multi-page experiences in a single-page app

It does not:

Fetch data

Handle auth by itself

Replace React state

Think of it as:

“When the URL looks like this, show this UI.”


# 2. Installation & setup

npm install react-router-dom

Wrap your app with BrowserRouter:
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      {/* your routes go here */}
    </BrowserRouter>
  );
}

export default App;

BrowserRouter:

Uses HTML5 history API

Gives routing context to the whole app

⚠️ You should only have ONE BrowserRouter.


# 3. Routes and Route (the foundation)

Basic routing:
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}


Key ideas

<Routes> replaces <Switch> (old versions)

element takes JSX, not a component reference

Only the best match renders


# 4. Navigation (links vs anchors)
❌ Don’t do this

<a href="/about">About</a>

This reloads the page.

✅ Do this

import { Link } from "react-router-dom";

<Link to="/about">About</Link>


NavLink (for active styles)

import { NavLink } from "react-router-dom";

<NavLink
  to="/about"
  className={({ isActive }) => isActive ? "active" : ""}
>
  About
</NavLink>


# 5. useNavigate (programmatic navigation)

When you need to redirect after:

form submit

login

button click

import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  function handleLogin() {
    // login logic
    navigate("/dashboard");
  }

  return <button onClick={handleLogin}>Login</button>;
}


# 6. URL params (dynamic routes)
Route definition

<Route path="/users/:id" element={<User />} />


Access the param

import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams();

  return <h1>User ID: {id}</h1>;
}


