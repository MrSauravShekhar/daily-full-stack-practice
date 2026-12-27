import { createContext, useContext } from "react";

const UserContext = createContext<string>("");

function Profile() {
    const username = useContext(UserContext);
    return <h1>Hello {username}</h1>;
}

function Header() {
    return <Profile />;
}

function Dashboard() {
    return <Header />;
}

function App() {
    return (
        <UserContext.Provider value="Saurav">
            <Dashboard />
        </UserContext.Provider>
    );
}

export default App;
