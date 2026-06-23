import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
const NAV_ITEMS = [
    { id: "/", label: "Home" },
    { id: "/services", label: "Services" },
    { id: "/about", label: "About" },
    { id: "/leadership", label: "Leadership" },
    { id: "/portfolio", label: "Portfolio" },
    { id: "/contact", label: "Contact" },
];
export const Navbar = () => {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navItems = useMemo(() => NAV_ITEMS, []);
    const handleNavClick = () => {
        setIsMenuOpen(false);
    };
    return (_jsxs("header", { className: "navbar", children: [_jsxs("div", { className: "navbar-inner", children: [_jsx("div", { className: "navbar-left", children: _jsxs(Link, { to: "/", className: "brand-link", children: [_jsx("img", { src: logo, alt: "Samadhai Technologies logo", className: "brand-logo" }), _jsx("span", { className: "brand-name brand-name--desktop", children: "Samadhai Technologies" }), _jsx("span", { className: "brand-name brand-name--mobile", children: "SAMADHAI" })] }) }), _jsx("button", { type: "button", className: "navbar-toggle", "aria-label": isMenuOpen ? "Close menu" : "Open menu", "aria-expanded": isMenuOpen, onClick: () => setIsMenuOpen((v) => !v), children: _jsx("span", { className: "navbar-toggle-icon", "aria-hidden": "true", children: "\u2630" }) }), _jsx("nav", { className: "navbar-center", "aria-label": "Primary", children: _jsx("ul", { className: "nav-list", children: navItems.map((item) => (_jsx("li", { children: _jsx(Link, { to: item.id, className: `nav-link ${location.pathname === item.id ? "active" : ""}`, children: item.label }) }, item.id))) }) }), _jsx("div", { className: "navbar-right", children: _jsxs(Link, { to: "/contact", className: "button-primary", children: ["Contact Us ", _jsx("span", { className: "button-arrow", children: "\u2192" })] }) })] }), _jsx("div", { className: `navbar-mobile-panel ${isMenuOpen ? "open" : ""}`, children: _jsx("ul", { className: "nav-mobile-list", "aria-label": "Mobile navigation", children: navItems.map((item) => (_jsx("li", { className: "nav-mobile-item", children: _jsx(Link, { to: item.id, className: `nav-mobile-link ${location.pathname === item.id ? "active" : ""}`, onClick: handleNavClick, children: item.label }) }, item.id))) }) })] }));
};
