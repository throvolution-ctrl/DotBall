import { useCallback, useEffect, useRef, useState } from "react";
import "./Home.css";

import Nav from "../Nav/Nav";
import Section from "../Section/Section";
import Footer from "../Footer/Footer";
import ProductCard from "../ProductCard/ProductCard";

const DOTBALL_URL = "#play";

export default function Home() {
  const [showQR, setShowQR] = useState(false);
  const qrDialogRef = useRef(null);
  const returnFocusRef = useRef(null);
  const qrOpenRef = useRef(false);
  const shouldRestoreFocusRef = useRef(false);

  const openQR = useCallback((event) => {
    if (qrOpenRef.current) return;

    qrOpenRef.current = true;
    shouldRestoreFocusRef.current = true;

    if (event?.currentTarget instanceof HTMLElement) {
      returnFocusRef.current = event.currentTarget;
    } else if (document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    } else {
      returnFocusRef.current = null;
    }

    setShowQR(true);
  }, []);

  const closeQR = useCallback(() => {
    if (!qrOpenRef.current) return;

    qrOpenRef.current = false;
    setShowQR(false);
  }, []);

  useEffect(() => {
    if (!showQR) return undefined;

    qrDialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeQR();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = qrDialogRef.current;
      if (!dialog) return;

      // Keep Tab / Shift+Tab inside the open dialog (first <-> last control).
      const focusable = Array.from(
        dialog.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      const active = document.activeElement;

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showQR, closeQR]);

  useEffect(() => {
    if (showQR || !shouldRestoreFocusRef.current) return;

    shouldRestoreFocusRef.current = false;
    const opener = returnFocusRef.current;
    returnFocusRef.current = null;

    if (opener instanceof HTMLElement && document.contains(opener)) {
      opener.focus();
    }
  }, [showQR]);

  return (
    <div className="ss-home" id="top">
      <div className="ss-home__content" inert={showQR}>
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
              onViewQR={openQR}
            />
          </Section>
        </main>

        <Footer />
      </div>

      {showQR && (
        <div className="ss-qr-modal" onClick={closeQR}>
          <div
            ref={qrDialogRef}
            tabIndex={-1}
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
              onClick={closeQR}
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
                onClick={closeQR}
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
