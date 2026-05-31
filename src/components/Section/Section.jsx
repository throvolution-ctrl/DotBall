import "./Section.css";

export default function Section({
id,
title,
children,
}) {
return (
<section
id={id}
className="ss-section"
>
<div className="ss-section__inner">
{title && (
<h2 className="ss-section__title">
{title}
</h2>
)}

{children}
</div>
</section>
);
}