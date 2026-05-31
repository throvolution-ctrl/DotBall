import "./Button.css";

export default function Button({
children,
href,
onClick,
variant = "primary",
disabled = false,
}) {
const className = `ss-button ss-button--${variant}`;

if (href) {
return (
<a
className={className}
href={href}
target="_blank"
rel="noopener noreferrer"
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