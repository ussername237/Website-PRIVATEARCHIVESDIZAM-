import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import ArrowIcon from "./ArrowIcon.jsx";
import BrandLogo from "./BrandLogo.jsx";
import { logout } from "../lib/auth.js";

export default function AppNavigation({ onBack, hideSearch = false, hideBack = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [signOutError, setSignOutError] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else if (location.pathname.startsWith("/genres/")) {
      navigate("/genres", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  }

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    setSignOutError("");
    try {
      await logout();
      setLogoutConfirmOpen(false);
      navigate("/login", { replace: true });
    } catch (error) {
      setSignOutError(error.message || "Gagal keluar. Coba lagi.");
    } finally {
      setSigningOut(false);
    }
  }

  const isGenrePage = location.pathname.startsWith("/genres");

  const navLinks = [
    { to: "/dashboard", label: "HALAMAN UTAMA", icon: "home", onClick: scrollToTop },
    { to: "/genres", label: "GENRE", icon: "genres" },
  ];

  return (
    <>
    <div className="dashboard-watermark" aria-hidden="true">
      <span>LAZIR</span>
      <span>LAZIAF</span>
      <span>DIZAM</span>
    </div>
    <header className="app-navigation sticky top-0 z-40 border-b border-[#F5F3EE]/15 bg-[#0B1F4B]/95 backdrop-blur-xl">
      <div className="app-navigation__inner mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2 sm:flex-nowrap sm:gap-3 sm:px-6 sm:py-0">
        <Link
          to="/dashboard"
          onClick={scrollToTop}
          className="app-navigation__brand da-brand-link flex shrink-0 items-center gap-2.5"
        >
          <BrandLogo className="app-navigation__logo" />
          <span className="hidden text-[10px] font-semibold tracking-[0.06em] text-[#F5F3EE] sm:inline">
            PrivateArchivesDizam
          </span>
        </Link>

        {navLinks.length > 0 && (
          <nav
            aria-label="Navigasi koleksi"
            className="app-navigation__links order-3 flex w-full items-center justify-center gap-1 pb-1 sm:order-none sm:w-auto sm:pb-0"
          >
            {!hideBack && (
              <button
                type="button"
                onClick={onBack || goBack}
                aria-label="Kembali"
                className="app-navigation__back da-nav-link"
              >
                <ArrowIcon direction="left" className="h-4 w-4" />
                <span>Kembali</span>
              </button>
            )}
            {navLinks.map(({ to, label, icon, onClick }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClick}
                aria-label={label}
                title={label}
                className={({ isActive }) =>
                  "da-nav-link rounded-full px-2.5 py-2 text-[9px] font-semibold tracking-[0.04em] transition sm:px-4 sm:text-[11px] " +
                  (isActive
                    ? "bg-[#FF5A4F]/25 text-[#F5F3EE]"
                    : "text-[#F5F3EE]/60 hover:bg-[#F5F3EE]/[0.06] hover:text-[#F5F3EE]")
                }
              >
                {icon === "home" ? (
                  <BrandLogo className="app-navigation__nav-logo" />
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="app-navigation__nav-icon"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
                <span className="app-navigation__nav-label">{label}</span>
              </NavLink>
            ))}
          </nav>
        )}

        <button
          type="button"
              onClick={() => setLogoutConfirmOpen(true)}
          className="app-navigation__logout group flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#F5F3EE]/15 bg-[#F5F3EE]/[0.04] px-2.5 text-[10px] font-semibold tracking-[0.08em] text-[#F5F3EE]/65 backdrop-blur transition duration-300 hover:border-[#FF5A4F]/40 hover:bg-[#FF5A4F]/12 hover:text-[#F5F3EE] sm:px-3"
          aria-label="Keluar"
          title="Keluar"
          disabled={signingOut}
        >
          <span className="hidden sm:inline">KELUAR</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            <path d="M10 17l5-5-5-5" />
            <path d="M15 12H3" />
            <path d="M13 4h7v16h-7" />
          </svg>
        </button>
      </div>
      {signOutError && (
        <p role="alert" className="mx-auto max-w-6xl px-4 pb-2 text-sm text-[#FFABA3] sm:px-6">
          {signOutError}
        </p>
      )}
    </header>
    {logoutConfirmOpen && (
      <div className="fixed inset-0 z-[100] flex items-end justify-center bg-[#0B1F4B]/80 p-4 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true" aria-label="Konfirmasi keluar">
        <button
          type="button"
          aria-label="Batal keluar"
          onClick={() => setLogoutConfirmOpen(false)}
          className="absolute inset-0 cursor-default"
        />
        <div className="relative w-full max-w-sm rounded-3xl border border-[#F5F3EE]/20 bg-[#12285A] p-5 shadow-2xl">
          <h2 className="text-lg font-semibold text-[#F5F3EE]">Keluar dari akun?</h2>
          <p className="mt-2 text-sm text-[#F5F3EE]/65">Anda harus masuk kembali untuk membuka koleksi film.</p>
          {signOutError && (
            <p role="alert" className="mt-3 text-sm text-[#FFABA3]">{signOutError}</p>
          )}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLogoutConfirmOpen(false)}
              disabled={signingOut}
              className="min-h-11 rounded-xl border border-[#F5F3EE]/20 text-sm font-medium text-[#F5F3EE]/75 transition hover:border-[#F5F3EE]/40 hover:text-[#F5F3EE]"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={signOut}
              disabled={signingOut}
              className="min-h-11 rounded-xl bg-[#FF5A4F] text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {signingOut ? "Keluar..." : "Ya, keluar"}
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
