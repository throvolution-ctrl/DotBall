import "./Button.css";

export default function Button({
children,
href,
onClick,
variant = "primary",
disabled = false,
}) {
const className = `ss-button ss-button--${variant}`;
const isHashLink = typeof href === "string" && href.startsWith("#");

if (href) {
return (
<a
className={className}
href={href}
target={isHashLink ? undefined : "_blank"}
rel={isHashLink ? undefined : "noopener noreferrer"}
>
{children}
</a>
);
}

return (
<button
className={className}
onClick={onClick}
disabled={disabled}
type="button"
>
{children}
</button>
);
}
