import { useEffect, useLayoutEffect, useState } from "react";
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

const isPlaying = hash === "#play";

// Gameplay-only touch/scroll protections (see index.css). Added while the game
// is shown and always removed when leaving it or unmounting.
useLayoutEffect(() => {
if (!isPlaying) return undefined;

const root = document.documentElement;
root.classList.add("db-playing");

return () => root.classList.remove("db-playing");
}, [isPlaying]);

if (isPlaying) {
return <DotBall />;
}

return <Home />;
}

export default App;
