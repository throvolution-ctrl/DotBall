import { useEffect, useState } from "react";
import Home from "./components/Home/Home";
import DotBall from "./components/DotBall/DotBall";

function App() {
const [hash, setHash] = useState(window.location.hash);

useEffect(() => {
const handleHashChange = () => {
setHash(window.location.hash);
};

window.addEventListener("hashchange", handleHashChange);

return () => {
window.removeEventListener("hashchange", handleHashChange);
};
}, []);

if (hash === "#play") {
return <DotBall />;
}

return <Home />;
}

export default App;
