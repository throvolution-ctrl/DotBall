import { useState } from "react";
import "./Home.css";

import Nav from "../Nav/Nav";
import Section from "../Section/Section";
import Footer from "../Footer/Footer";
import ProductCard from "../ProductCard/ProductCard";

const DOTBALL_URL = "#play";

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
role="dialog"
aria-modal="true"
aria-labelledby="dotball-qr-title"
aria-describedby="dotball-qr-status"
onClick={(e) => e.stopPropagation()}
>
<button
className="ss-qr-modal__close"
type="button"
onClick={() => setShowQR(false)}
aria-label="Close DotBall QR status"
>
×
</button>

<h2 id="dotball-qr-title">DOTBALL QR STATUS</h2>

<p id="dotball-qr-status" className="ss-qr-modal__status">
Current build notice: The Gateway QR Code is the primary active QR entry. A DotBall QR is not active here yet. Use PLAY NOW to enter DotBall.
</p>

<div className="ss-qr-modal__actions">
<a className="ss-qr-modal__action" href={DOTBALL_URL}>
PLAY NOW
</a>
<button
className="ss-qr-modal__action ss-qr-modal__action--secondary"
type="button"
onClick={() => setShowQR(false)}
>
CLOSE
</button>
</div>
</div>
</div>
)}
</div>
);
}
