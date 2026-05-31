import { useState } from "react";
import "./Home.css";

import Nav from "../Nav/Nav";
import Section from "../Section/Section";
import Footer from "../Footer/Footer";
import ProductCard from "../ProductCard/ProductCard";

const DOTBALL_URL = "https://dot-ball-two.vercel.app";

export default function Home() {
const [showQR, setShowQR] = useState(false);

return (
<div className="ss-home" id="top">
<Nav />

<main>
<section className="ss-hero">
<div className="ss-hero__inner">
<p className="ss-hero__eyebrow">SUPER☆STAR™</p>

<h1 className="ss-hero__title">
A living platform for playable worlds.
</h1>

<p className="ss-hero__description">
Begin with DOTBALL, the first public SUPER☆STAR™ launch experience.
</p>

<a className="ss-hero__button" href="#dotball">
ENTER PLATFORM
</a>
</div>
</section>

<Section id="dotball" title="DOTBALL">
<ProductCard
title="DOTBALL"
description="Move the paddle, block the dots, build the spectrum, and enter the first playable SUPER☆STAR™ experience."
image=""
playHref={DOTBALL_URL}
onViewQR={() => setShowQR(true)}
/>
</Section>
</main>

<Footer />

{showQR && (
<div className="ss-qr-modal" onClick={() => setShowQR(false)}>
<div
className="ss-qr-modal__card"
onClick={(e) => e.stopPropagation()}
>
<button
className="ss-qr-modal__close"
type="button"
onClick={() => setShowQR(false)}
>
×
</button>

<h2>DOTBALL QR</h2>

<p>
QR asset will be added here after the landing page shell is stable.
</p>
</div>
</div>
)}
</div>
);
}