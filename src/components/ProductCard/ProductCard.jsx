import "./ProductCard.css";
import Button from "../Button/Button";

export default function ProductCard({
title,
description,
image,
playHref,
onViewQR,
}) {
return (
<article className="ss-product-card">
{image && (
<img
src={image}
alt={title}
className="ss-product-card__image"
/>
)}

<div className="ss-product-card__content">
<h3 className="ss-product-card__title">
{title}
</h3>

<p className="ss-product-card__description">
{description}
</p>

<div className="ss-product-card__actions">
<Button href={playHref}>
PLAY NOW
</Button>

<Button
variant="secondary"
onClick={onViewQR}
>
VIEW QR
</Button>
</div>
</div>
</article>
);
}