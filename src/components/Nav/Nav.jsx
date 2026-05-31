import "./Nav.css";

const NAV_ITEMS = [
{
label: "Home",
href: "#top",
},
{
label: "DOTBALL",
href: "#dotball",
},
];

export default function Nav() {
return (
<nav className="ss-nav">
<div className="ss-nav__inner">
<div className="ss-nav__brand">
SUPER☆STAR™
</div>

<div className="ss-nav__links">
{NAV_ITEMS.map((item) => (
<a
key={item.label}
href={item.href}
className="ss-nav__link"
>
{item.label}
</a>
))}
</div>
</div>
</nav>
);
}