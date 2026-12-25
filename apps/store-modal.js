// N2T Studio Unified Store Detail Modal + Horizontal Screenshot Gallery + Lightbox
// Shared seamlessly by https://n2tvn.com/ and https://n2tvn.com/apps/
(function () {
  if (window.N2TStoreModal) return;

  const STYLE_ID = "n2t-store-modal-css";
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .n2t-sm-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9990;
        background: rgba(3, 7, 18, 0.78);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        display: none;
        align-items: flex-end;
        justify-content: center;
        padding: 0;
        opacity: 0;
        transition: opacity 0.2s ease;
      }
      .n2t-sm-backdrop.open {
        display: flex;
        opacity: 1;
      }
      @media (min-width: 720px) {
        .n2t-sm-backdrop {
          align-items: center;
          padding: 24px;
        }
      }

      .n2t-sm-sheet {
        --sm-bg: #0B1224;
        --sm-surface: rgba(18, 28, 52, 0.86);
        --sm-surface-2: rgba(26, 39, 71, 0.72);
        --sm-border: rgba(148, 163, 184, 0.18);
        --sm-text: #F8FAFC;
        --sm-soft: #CBD5E1;
        --sm-muted: #8FA1BF;
        --sm-accent: #38BDF8;
        position: relative;
        width: 100%;
        max-width: 820px;
        max-height: 94vh;
        overflow-y: auto;
        overscroll-behavior: contain;
        border-radius: 24px 24px 0 0;
        background:
          radial-gradient(ellipse 80% 35% at 20% 0%, rgba(56, 189, 248, 0.14), transparent 65%),
          radial-gradient(ellipse 65% 35% at 88% 4%, rgba(139, 92, 246, 0.16), transparent 65%),
          var(--sm-bg);
        border: 1px solid var(--sm-border);
        border-bottom: none;
        box-shadow: 0 -10px 50px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        color: var(--sm-text);
        font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
        padding: 12px 16px 28px;
        transform: translateY(18px);
        transition: transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .n2t-sm-backdrop.open .n2t-sm-sheet {
        transform: translateY(0);
      }
      @media (min-width: 720px) {
        .n2t-sm-sheet {
          max-height: 90vh;
          border-radius: 26px;
          border-bottom: 1px solid var(--sm-border);
          padding: 24px 28px 28px;
          box-shadow: 0 28px 90px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.14);
        }
      }

      html[data-theme="light"] .n2t-sm-sheet {
        --sm-bg: #FFFFFF;
        --sm-surface: #F1F5F9;
        --sm-surface-2: #E2E8F0;
        --sm-border: rgba(15, 23, 42, 0.12);
        --sm-text: #0F172A;
        --sm-soft: #334155;
        --sm-muted: #64748B;
        --sm-accent: #0284C7;
        background:
          radial-gradient(ellipse 80% 35% at 20% 0%, rgba(56, 189, 248, 0.1), transparent 65%),
          radial-gradient(ellipse 65% 35% at 88% 4%, rgba(139, 92, 246, 0.08), transparent 65%),
          #FFFFFF;
        box-shadow: 0 24px 80px rgba(15, 23, 42, 0.24);
      }

      .n2t-sm-grabber {
        width: 42px;
        height: 4px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.38);
        margin: 0 auto 14px;
      }
      @media (min-width: 720px) {
        .n2t-sm-grabber { display: none; }
      }

      .n2t-sm-close {
        position: sticky;
        top: 0;
        float: right;
        z-index: 15;
        width: 36px;
        height: 36px;
        border-radius: 12px;
        border: 1px solid var(--sm-border);
        background: var(--sm-surface);
        color: var(--sm-text);
        font-size: 20px;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        backdrop-filter: blur(10px);
        transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.14s ease;
      }
      .n2t-sm-close:hover {
        border-color: rgba(56, 189, 248, 0.55);
        transform: scale(1.04);
      }

      /* Store Header */
      .n2t-sm-header {
        display: flex;
        align-items: center;
        gap: 15px;
        padding-right: 44px;
        margin-bottom: 16px;
      }
      @media (min-width: 720px) {
        .n2t-sm-header {
          gap: 18px;
          margin-bottom: 18px;
        }
      }

      .n2t-sm-icon {
        width: 78px;
        height: 78px;
        flex-shrink: 0;
        border-radius: 20px;
        overflow: hidden;
        background: #0F172A;
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 12px 28px rgba(2, 6, 23, 0.52);
      }
      @media (min-width: 720px) {
        .n2t-sm-icon {
          width: 88px;
          height: 88px;
          border-radius: 22px;
        }
      }
      .n2t-sm-icon img {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
      }

      .n2t-sm-head-meta {
        flex: 1;
        min-width: 0;
      }
      .n2t-sm-title {
        margin: 0 0 5px;
        font-size: clamp(18px, 4.8vw, 24px);
        font-weight: 800;
        letter-spacing: -0.025em;
        line-height: 1.18;
        color: var(--sm-text);
      }
      .n2t-sm-dev-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 13px;
        font-weight: 600;
      }
      .n2t-sm-dev {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: var(--sm-accent);
      }
      .n2t-sm-verified {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.14);
        border: 1px solid rgba(52, 211, 153, 0.35);
        color: #34D399;
        font-size: 11px;
        font-weight: 700;
      }
      html[data-theme="light"] .n2t-sm-verified {
        color: #059669;
        background: rgba(5, 150, 105, 0.1);
      }
      .n2t-sm-cat-pill {
        display: inline-flex;
        align-items: center;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--sm-surface);
        border: 1px solid var(--sm-border);
        color: var(--sm-soft);
        font-size: 11px;
        font-weight: 600;
      }

      /* 4-Stat Store Strip */
      .n2t-sm-stats {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        padding: 11px 6px;
        margin-bottom: 16px;
        border-radius: 16px;
        background: var(--sm-surface);
        border: 1px solid var(--sm-border);
      }
      .n2t-sm-stat {
        text-align: center;
        padding: 2px 4px;
        position: relative;
      }
      .n2t-sm-stat + .n2t-sm-stat::before {
        content: "";
        position: absolute;
        left: 0;
        top: 18%;
        bottom: 18%;
        width: 1px;
        background: var(--sm-border);
      }
      .n2t-sm-stat-val {
        font-size: 14px;
        font-weight: 800;
        color: var(--sm-text);
        line-height: 1.25;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 3px;
        white-space: nowrap;
      }
      .n2t-sm-stat-lbl {
        font-size: 11px;
        font-weight: 600;
        color: var(--sm-muted);
        margin-top: 2px;
      }
      .n2t-sm-star {
        color: #FBBF24;
      }

      /* Action Buttons */
      .n2t-sm-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 20px;
      }
      .n2t-sm-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        min-height: 44px;
        padding: 0 16px;
        border-radius: 13px;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        border: 1px solid transparent;
        white-space: nowrap;
        transition: transform 0.14s ease, filter 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
      }
      .n2t-sm-btn:active { transform: scale(0.98); }

      .n2t-sm-btn-galaxy {
        flex: 1 1 210px;
        background: linear-gradient(135deg, #2563EB 0%, #4F46E5 52%, #7C3AED 100%);
        color: #FFFFFF !important;
        border-color: rgba(147, 197, 253, 0.38);
        box-shadow: 0 8px 24px rgba(59, 130, 246, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.24);
      }
      .n2t-sm-btn-galaxy:hover { filter: brightness(1.09); }

      .n2t-sm-btn-xiaomi {
        flex: 1 1 135px;
        background: rgba(255, 106, 0, 0.14);
        color: #FDBA74 !important;
        border-color: rgba(255, 106, 0, 0.42);
      }
      html[data-theme="light"] .n2t-sm-btn-xiaomi {
        color: #C2410C !important;
        background: rgba(255, 106, 0, 0.12);
      }
      .n2t-sm-btn-xiaomi:hover {
        background: rgba(255, 106, 0, 0.24);
        border-color: rgba(255, 106, 0, 0.68);
      }

      .n2t-sm-btn-huawei {
        flex: 1 1 145px;
        background: rgba(225, 29, 72, 0.16);
        color: #FDA4AF !important;
        border-color: rgba(244, 63, 94, 0.45);
      }
      html[data-theme="light"] .n2t-sm-btn-huawei {
        color: #BE123C !important;
        background: rgba(225, 29, 72, 0.1);
      }
      .n2t-sm-btn-huawei:hover {
        background: rgba(225, 29, 72, 0.26);
        border-color: rgba(244, 63, 94, 0.72);
      }

      .n2t-sm-btn-ghost {
        flex: 1 1 105px;
        background: var(--sm-surface);
        color: var(--sm-text);
        border-color: var(--sm-border);
      }
      @media (max-width: 540px) {
        .n2t-sm-actions { gap: 7px; margin-bottom: 16px; }
        .n2t-sm-btn { min-height: 41px; padding: 0 10px; font-size: 12.5px; gap: 5px; }
        .n2t-sm-btn-galaxy { flex: 1 1 100%; min-height: 44px; font-size: 13.5px; }
        .n2t-sm-btn-xiaomi { flex: 1 1 0; }
        .n2t-sm-btn-ghost { flex: 1 1 0; }
      }
      .n2t-sm-btn-ghost:hover {
        border-color: rgba(56, 189, 248, 0.5);
        background: var(--sm-surface-2);
      }
      .n2t-sm-btn-ghost.copied {
        background: rgba(16, 185, 129, 0.2);
        border-color: rgba(52, 211, 153, 0.62);
        color: #34D399;
      }

      /* Section Heading */
      .n2t-sm-sec-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin: 0 0 10px;
      }
      .n2t-sm-sec-title {
        margin: 0;
        font-size: 15px;
        font-weight: 800;
        color: var(--sm-text);
        letter-spacing: -0.01em;
      }
      .n2t-sm-sec-hint {
        font-size: 12px;
        font-weight: 600;
        color: var(--sm-muted);
      }

      /* Horizontal Scroll-Snap Screenshot Gallery */
      .n2t-sm-gallery-wrap {
        position: relative;
        margin-bottom: 22px;
      }
      .n2t-sm-gallery {
        display: flex;
        gap: 12px;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scroll-behavior: smooth;
        padding: 4px 2px 10px;
        -webkit-overflow-scrolling: touch;
      }
      .n2t-sm-gallery::-webkit-scrollbar {
        height: 6px;
      }
      .n2t-sm-gallery::-webkit-scrollbar-track {
        background: rgba(148, 163, 184, 0.1);
        border-radius: 999px;
      }
      .n2t-sm-gallery::-webkit-scrollbar-thumb {
        background: rgba(148, 163, 184, 0.34);
        border-radius: 999px;
      }

      .n2t-sm-shot {
        position: relative;
        flex: 0 0 auto;
        height: 268px;
        border-radius: 16px;
        overflow: hidden;
        scroll-snap-align: start;
        background: #0F172A;
        border: 1px solid var(--sm-border);
        box-shadow: 0 10px 26px rgba(2, 6, 23, 0.45);
        cursor: zoom-in;
        padding: 0;
        transition: transform 0.18s ease, border-color 0.18s ease;
      }
      @media (min-width: 720px) {
        .n2t-sm-shot {
          height: 312px;
        }
      }
      .n2t-sm-shot:hover {
        transform: translateY(-2px);
        border-color: rgba(56, 189, 248, 0.65);
      }
      .n2t-sm-shot img {
        height: 100%;
        width: auto;
        display: block;
        object-fit: cover;
      }
      .n2t-sm-shot-badge {
        position: absolute;
        right: 7px;
        bottom: 7px;
        width: 26px;
        height: 26px;
        border-radius: 8px;
        background: rgba(7, 11, 20, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #F8FAFC;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        opacity: 0.85;
      }

      .n2t-sm-nav-btn {
        display: none;
      }
      @media (min-width: 720px) {
        .n2t-sm-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-56%);
          z-index: 6;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(148, 163, 184, 0.34);
          background: rgba(7, 11, 20, 0.84);
          color: #FFFFFF;
          font-size: 20px;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5);
          transition: transform 0.15s ease, border-color 0.15s ease;
        }
        .n2t-sm-nav-btn:hover {
          border-color: #38BDF8;
          transform: translateY(-56%) scale(1.07);
        }
        .n2t-sm-nav-prev { left: 8px; }
        .n2t-sm-nav-next { right: 8px; }
      }

      /* About & Features */
      .n2t-sm-about-box {
        padding: 15px 16px;
        border-radius: 16px;
        background: var(--sm-surface);
        border: 1px solid var(--sm-border);
        margin-bottom: 16px;
      }
      .n2t-sm-about-text {
        margin: 0;
        font-size: 13.5px;
        line-height: 1.62;
        color: var(--sm-soft);
        white-space: pre-line;
      }
      .n2t-sm-feat-title {
        margin: 14px 0 8px;
        font-size: 12.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--sm-accent);
      }
      .n2t-sm-feat-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .n2t-sm-feat-list li {
        position: relative;
        padding-left: 20px;
        font-size: 13px;
        line-height: 1.48;
        color: var(--sm-soft);
      }
      .n2t-sm-feat-list li::before {
        content: "✦";
        position: absolute;
        left: 0;
        top: 0;
        color: var(--sm-accent);
        font-size: 12px;
      }

      /* App Info Table */
      .n2t-sm-info-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        padding: 14px 16px;
        border-radius: 16px;
        background: var(--sm-surface);
        border: 1px solid var(--sm-border);
        margin-bottom: 18px;
      }
      @media (min-width: 640px) {
        .n2t-sm-info-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .n2t-sm-info-cell {
        min-width: 0;
      }
      .n2t-sm-info-cell.span-2 {
        grid-column: 1 / -1;
      }
      .n2t-sm-info-k {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--sm-muted);
        margin-bottom: 2px;
      }
      .n2t-sm-info-v {
        font-size: 13px;
        font-weight: 600;
        color: var(--sm-text);
        overflow-wrap: anywhere;
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .n2t-sm-info-v a {
        color: var(--sm-accent);
        text-decoration: none;
      }
      .n2t-sm-info-v a:hover { text-decoration: underline; }
      .n2t-sm-pkg-code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 12px;
        padding: 2px 7px;
        border-radius: 6px;
        background: rgba(148, 163, 184, 0.14);
        color: var(--sm-text);
      }
      .n2t-sm-copy-mini {
        border: 1px solid var(--sm-border);
        background: transparent;
        color: var(--sm-accent);
        font-family: inherit;
        font-size: 11px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 6px;
        cursor: pointer;
      }

      /* Similar Apps */
      .n2t-sm-similar {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
      }
      @media (min-width: 640px) {
        .n2t-sm-similar {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .n2t-sm-sim-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 10px;
        border-radius: 14px;
        background: var(--sm-surface);
        border: 1px solid var(--sm-border);
        cursor: pointer;
        text-align: left;
        color: var(--sm-text);
        font-family: inherit;
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .n2t-sm-sim-card:hover {
        border-color: rgba(56, 189, 248, 0.5);
        transform: translateY(-1px);
      }
      .n2t-sm-sim-card img {
        width: 42px;
        height: 42px;
        border-radius: 11px;
        object-fit: cover;
        flex-shrink: 0;
      }
      .n2t-sm-sim-name {
        font-size: 12.5px;
        font-weight: 700;
        color: var(--sm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .n2t-sm-sim-sub {
        font-size: 11px;
        color: var(--sm-muted);
      }

      /* Fullscreen Screenshot Lightbox */
      .n2t-lb-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10020;
        background: rgba(3, 6, 16, 0.95);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 16px;
        user-select: none;
      }
      .n2t-lb-backdrop.open {
        display: flex;
      }
      .n2t-lb-top {
        width: 100%;
        max-width: 960px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        color: #F8FAFC;
        font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .n2t-lb-meta {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .n2t-lb-title {
        font-size: 14.5px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .n2t-lb-counter {
        padding: 3px 10px;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.18);
        border: 1px solid rgba(56, 189, 248, 0.4);
        color: #BAE6FD;
        font-size: 12px;
        font-weight: 800;
        flex-shrink: 0;
      }
      .n2t-lb-close {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.3);
        background: rgba(30, 41, 59, 0.78);
        color: #FFFFFF;
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
        flex-shrink: 0;
      }
      .n2t-lb-stage {
        position: relative;
        flex: 1;
        width: 100%;
        max-width: 1040px;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 0;
        padding: 12px 0;
      }
      .n2t-lb-img {
        max-height: 76vh;
        max-width: min(88vw, 760px);
        border-radius: 18px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.78);
        object-fit: contain;
        background: #0B1224;
      }
      .n2t-lb-arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 1px solid rgba(148, 163, 184, 0.34);
        background: rgba(15, 23, 42, 0.85);
        color: #FFFFFF;
        font-size: 24px;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .n2t-lb-arrow:hover {
        border-color: #38BDF8;
        transform: translateY(-50%) scale(1.08);
      }
      .n2t-lb-prev { left: 4px; }
      .n2t-lb-next { right: 4px; }

      .n2t-lb-thumbs {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        max-width: 100%;
        overflow-x: auto;
        padding: 4px 8px;
      }
      .n2t-lb-thumb {
        width: 36px;
        height: 54px;
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
        border: 2px solid transparent;
        opacity: 0.55;
        cursor: pointer;
        background: #0F172A;
        flex-shrink: 0;
        transition: opacity 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
      }
      .n2t-lb-thumb.active {
        opacity: 1;
        border-color: #38BDF8;
        transform: scale(1.06);
      }
      .n2t-lb-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      /* Internal Toast Fallback */
      .n2t-sm-toast {
        position: fixed;
        left: 50%;
        bottom: max(22px, env(safe-area-inset-bottom));
        transform: translate(-50%, 16px);
        max-width: calc(100vw - 28px);
        padding: 11px 16px;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.96);
        border: 1px solid rgba(52, 211, 153, 0.55);
        color: #ECFDF5;
        font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 13px;
        font-weight: 600;
        box-shadow: 0 16px 40px rgba(2, 6, 23, 0.72);
        display: flex;
        align-items: center;
        gap: 8px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease, transform 0.2s ease;
        z-index: 10050;
      }
      .n2t-sm-toast.show {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    `;
    document.head.appendChild(style);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  function getApps() {
    const d = window.N2T_STORE_DATA;
    return d && Array.isArray(d.apps) ? d.apps : [];
  }

  function findApp(query) {
    if (!query) return null;
    const apps = getApps();
    const raw = String(query).trim();
    const qn = norm(raw);
    let hit = apps.find(a => a.id === raw || a.slug === raw || a.pkg === raw);
    if (hit) return hit;
    hit = apps.find(a => norm(a.slug) === qn || norm(a.id) === qn || norm(a.pkg) === qn || norm(a.name.split(":")[0]) === qn);
    if (hit) return hit;
    return apps.find(a => norm(a.slug).includes(qn) || norm(a.name).includes(qn) || norm(a.pkg).includes(qn)) || null;
  }

  // Mount DOM once
  const modalBackdrop = document.createElement("div");
  modalBackdrop.className = "n2t-sm-backdrop";
  modalBackdrop.id = "n2tStoreModal";
  modalBackdrop.setAttribute("role", "dialog");
  modalBackdrop.setAttribute("aria-modal", "true");
  modalBackdrop.innerHTML = `<div class="n2t-sm-sheet" id="n2tStoreSheet"></div>`;

  const lbBackdrop = document.createElement("div");
  lbBackdrop.className = "n2t-lb-backdrop";
  lbBackdrop.id = "n2tLightbox";
  lbBackdrop.setAttribute("role", "dialog");
  lbBackdrop.setAttribute("aria-modal", "true");
  lbBackdrop.innerHTML = `
    <div class="n2t-lb-top">
      <div class="n2t-lb-meta">
        <span class="n2t-lb-title" id="n2tLbTitle"></span>
        <span class="n2t-lb-counter" id="n2tLbCounter">1 / 1</span>
      </div>
      <button type="button" class="n2t-lb-close" id="n2tLbClose" aria-label="Close fullscreen preview">&times;</button>
    </div>
    <div class="n2t-lb-stage" id="n2tLbStage">
      <button type="button" class="n2t-lb-arrow n2t-lb-prev" id="n2tLbPrev" aria-label="Previous screenshot">&#8249;</button>
      <img class="n2t-lb-img" id="n2tLbImg" src="" alt="App screenshot fullscreen preview">
      <button type="button" class="n2t-lb-arrow n2t-lb-next" id="n2tLbNext" aria-label="Next screenshot">&#8250;</button>
    </div>
    <div class="n2t-lb-thumbs" id="n2tLbThumbs"></div>
  `;

  const toastEl = document.createElement("div");
  toastEl.className = "n2t-sm-toast";
  toastEl.setAttribute("role", "status");
  toastEl.setAttribute("aria-live", "polite");

  function ensureMounted() {
    if (!modalBackdrop.parentNode) document.body.appendChild(modalBackdrop);
    if (!lbBackdrop.parentNode) document.body.appendChild(lbBackdrop);
    if (!toastEl.parentNode) document.body.appendChild(toastEl);
  }

  let toastTimer = null;
  function showToast(msg) {
    ensureMounted();
    clearTimeout(toastTimer);
    toastEl.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>' +
      "<span>" + esc(msg) + "</span>";
    toastEl.classList.add("show");
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function copyText(text, toastMsg, btnEl) {
    const done = () => {
      showToast(toastMsg);
      if (btnEl) {
        const orig = btnEl.dataset.origHtml || btnEl.innerHTML;
        btnEl.dataset.origHtml = orig;
        btnEl.classList.add("copied");
        btnEl.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>' +
          "<span>Copied!</span>";
        clearTimeout(btnEl._t);
        btnEl._t = setTimeout(() => {
          btnEl.classList.remove("copied");
          btnEl.innerHTML = orig;
        }, 1900);
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    onDone();
  }

  // Lightbox state
  let currentApp = null;
  let lbScreens = [];
  let lbIndex = 0;
  let touchStartX = 0;

  function renderLightbox() {
    if (!lbScreens.length) return;
    const imgEl = document.getElementById("n2tLbImg");
    const counterEl = document.getElementById("n2tLbCounter");
    const titleEl = document.getElementById("n2tLbTitle");
    const thumbsEl = document.getElementById("n2tLbThumbs");

    imgEl.src = lbScreens[lbIndex];
    imgEl.alt = (currentApp ? currentApp.name : "App") + " screenshot " + (lbIndex + 1);
    titleEl.textContent = currentApp ? currentApp.name : "";
    counterEl.textContent = (lbIndex + 1) + " / " + lbScreens.length;

    thumbsEl.querySelectorAll(".n2t-lb-thumb").forEach((t, i) => {
      t.classList.toggle("active", i === lbIndex);
    });
  }

  function openLightbox(index) {
    if (!lbScreens.length) return;
    lbIndex = ((index % lbScreens.length) + lbScreens.length) % lbScreens.length;
    const thumbsEl = document.getElementById("n2tLbThumbs");
    thumbsEl.innerHTML = lbScreens.map((src, i) => `
      <button type="button" class="n2t-lb-thumb${i === lbIndex ? " active" : ""}" data-lb-idx="${i}" aria-label="View screenshot ${i + 1}">
        <img src="${esc(src)}" alt="">
      </button>
    `).join("");
    renderLightbox();
    lbBackdrop.classList.add("open");
  }

  function closeLightbox() {
    lbBackdrop.classList.remove("open");
  }

  function stepLightbox(delta) {
    if (!lbScreens.length) return;
    lbIndex = ((lbIndex + delta) % lbScreens.length + lbScreens.length) % lbScreens.length;
    renderLightbox();
  }

  function buildScreensList(app) {
    const count = Number(app.screenCount) || 0;
    const list = [];
    for (let i = 1; i <= count; i++) {
      list.push("/apps/screens/" + encodeURIComponent(app.id) + "/s" + i + ".webp");
    }
    return list;
  }

  function open(appIdOrSlug, opts) {
    ensureMounted();
    const app = typeof appIdOrSlug === "object" && appIdOrSlug ? appIdOrSlug : findApp(appIdOrSlug);
    if (!app) return false;
    currentApp = app;
    lbScreens = buildScreensList(app);

    const galaxyUrl = "https://galaxystore.samsung.com/detail/" + encodeURIComponent(app.pkg);
    const miHtml = app.miPkg
      ? `<a class="n2t-sm-btn n2t-sm-btn-xiaomi" href="https://global.app.mi.com/details?id=${encodeURIComponent(app.miPkg)}" target="_blank" rel="noopener noreferrer" title="Download on Xiaomi GetApps">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
           <span>Xiaomi GetApps</span>
         </a>`
      : "";
    const hwHtml = app.hwId
      ? `<a class="n2t-sm-btn n2t-sm-btn-huawei" href="https://appgallery.huawei.com/app/C${encodeURIComponent(app.hwId)}" target="_blank" rel="noopener noreferrer" title="Download on Huawei AppGallery (Works on Huawei &amp; any Android)">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
           <span>AppGallery</span>
         </a>`
      : "";

    const galleryHtml = lbScreens.length
      ? `<div class="n2t-sm-sec-head">
           <h4 class="n2t-sm-sec-title">Screenshots</h4>
           <span class="n2t-sm-sec-hint">${lbScreens.length} screenshots &middot; Tap to zoom</span>
         </div>
         <div class="n2t-sm-gallery-wrap">
           <button type="button" class="n2t-sm-nav-btn n2t-sm-nav-prev" id="n2tGalPrev" aria-label="Scroll left">&#8249;</button>
           <div class="n2t-sm-gallery" id="n2tGalTrack">
             ${lbScreens.map((src, idx) => `
               <button type="button" class="n2t-sm-shot" data-shot-idx="${idx}" aria-label="Zoom screenshot ${idx + 1}">
                 <img src="${esc(src)}" alt="${esc(app.name)} screenshot ${idx + 1}" loading="${idx < 4 ? "eager" : "lazy"}" decoding="async">
                 <span class="n2t-sm-shot-badge" aria-hidden="true">
                   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg>
                 </span>
               </button>
             `).join("")}
           </div>
           <button type="button" class="n2t-sm-nav-btn n2t-sm-nav-next" id="n2tGalNext" aria-label="Scroll right">&#8250;</button>
         </div>`
      : "";

    const featuresHtml = Array.isArray(app.features) && app.features.length
      ? `<div class="n2t-sm-feat-title">Key Features</div>
         <ul class="n2t-sm-feat-list">
           ${app.features.map(f => `<li>${esc(f)}</li>`).join("")}
         </ul>`
      : "";

    const apps = getApps();
    const similars = apps
      .filter(a => a.id !== app.id && (a.category === app.category || a.flagship))
      .sort((a, b) => (a.category === app.category ? -1 : 1) - (b.category === app.category ? -1 : 1))
      .slice(0, 3);

    const similarHtml = similars.length
      ? `<div class="n2t-sm-sec-head" style="margin-top:4px;">
           <h4 class="n2t-sm-sec-title">More from N2T Studio</h4>
         </div>
         <div class="n2t-sm-similar">
           ${similars.map(s => `
             <button type="button" class="n2t-sm-sim-card" data-sm-open="${esc(s.id)}">
               <img src="${esc(s.icon)}" alt="${esc(s.name)}" loading="lazy">
               <div style="min-width:0;">
                 <div class="n2t-sm-sim-name">${esc(s.name.split(":")[0])}</div>
                 <div class="n2t-sm-sim-sub">${esc(s.version || "v1.0.0")} &middot; ${esc(s.size || "Free")}</div>
               </div>
             </button>
           `).join("")}
         </div>`
      : "";

    const supportEmail = app.support || "tuan@n2tvn.com";
    const subj = encodeURIComponent("[N2T Support] " + app.name + " (" + app.pkg + ")");
    const catLabel = app.bioCat || (app.category ? app.category.charAt(0).toUpperCase() + app.category.slice(1) : "Android App");

    const sheet = document.getElementById("n2tStoreSheet");
    sheet.innerHTML = `
      <div class="n2t-sm-grabber" aria-hidden="true"></div>
      <button type="button" class="n2t-sm-close" id="n2tSmClose" aria-label="Close">&times;</button>

      <div class="n2t-sm-header">
        <div class="n2t-sm-icon">
          <img src="${esc(app.icon)}" alt="${esc(app.name)} icon" width="192" height="192">
        </div>
        <div class="n2t-sm-head-meta">
          <h3 class="n2t-sm-title">${esc(app.name)}</h3>
          <div class="n2t-sm-dev-row">
            <span class="n2t-sm-dev">
              <span>N2T Studio</span>
            </span>
            <span class="n2t-sm-verified">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 2.3 3.7-.3 1.2 3.5 3.1 2-1.1 3.5 1.1 3.5-3.1 2-1.2 3.5-3.7-.3L12 22l-2.9-2.3-3.7.3-1.2-3.5-3.1-2 1.1-3.5-1.1-3.5 3.1-2 1.2-3.5 3.7.3L12 2zm-1.2 13.7l6.2-6.2-1.4-1.4-4.8 4.8-2.3-2.3-1.4 1.4 3.7 3.7z"/></svg>
              Verified
            </span>
            <span class="n2t-sm-cat-pill">${esc(catLabel)}</span>
          </div>
        </div>
      </div>

      <div class="n2t-sm-stats">
        <div class="n2t-sm-stat">
          <div class="n2t-sm-stat-val">${esc(app.rating || "4.9")} <span class="n2t-sm-star">&#9733;</span></div>
          <div class="n2t-sm-stat-lbl">Top Rated</div>
        </div>
        <div class="n2t-sm-stat">
          <div class="n2t-sm-stat-val">${esc(app.version || "v1.0.0")}</div>
          <div class="n2t-sm-stat-lbl">Version</div>
        </div>
        <div class="n2t-sm-stat">
          <div class="n2t-sm-stat-val">${esc(app.size || "6.8 MB")}</div>
          <div class="n2t-sm-stat-lbl">Size</div>
        </div>
        <div class="n2t-sm-stat">
          <div class="n2t-sm-stat-val" style="color:#34D399;">Free</div>
          <div class="n2t-sm-stat-lbl">Official</div>
        </div>
      </div>

      <div class="n2t-sm-actions">
        <a class="n2t-sm-btn n2t-sm-btn-galaxy" href="${galaxyUrl}" target="_blank" rel="noopener noreferrer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Download on Galaxy Store</span>
        </a>
        ${miHtml}
        ${hwHtml}
        <button type="button" class="n2t-sm-btn n2t-sm-btn-ghost" id="n2tSmCopyName">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>Copy Name</span>
        </button>
        <button type="button" class="n2t-sm-btn n2t-sm-btn-ghost" id="n2tSmShare">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          <span>Share Link</span>
        </button>
      </div>

      ${galleryHtml}

      <div class="n2t-sm-sec-head">
        <h4 class="n2t-sm-sec-title">About this app</h4>
      </div>
      <div class="n2t-sm-about-box">
        <p class="n2t-sm-about-text">${esc(app.about || app.shortDesc || "")}</p>
        ${featuresHtml}
      </div>

      <div class="n2t-sm-sec-head">
        <h4 class="n2t-sm-sec-title">App Info</h4>
      </div>
      <div class="n2t-sm-info-grid">
        <div class="n2t-sm-info-cell">
          <div class="n2t-sm-info-k">Version</div>
          <div class="n2t-sm-info-v">${esc(app.version || "v1.0.0")}</div>
        </div>
        <div class="n2t-sm-info-cell">
          <div class="n2t-sm-info-k">Download Size</div>
          <div class="n2t-sm-info-v">${esc(app.size || "6.8 MB")}</div>
        </div>
        <div class="n2t-sm-info-cell">
          <div class="n2t-sm-info-k">Compatibility</div>
          <div class="n2t-sm-info-v">${esc(app.android || "Android 8.0+")}</div>
        </div>
        <div class="n2t-sm-info-cell">
          <div class="n2t-sm-info-k">Developer</div>
          <div class="n2t-sm-info-v">N2T Studio</div>
        </div>
        <div class="n2t-sm-info-cell">
          <div class="n2t-sm-info-k">Support</div>
          <div class="n2t-sm-info-v"><a href="mailto:${esc(supportEmail)}?subject=${subj}">${esc(supportEmail)}</a></div>
        </div>
        <div class="n2t-sm-info-cell">
          <div class="n2t-sm-info-k">Privacy Policy</div>
          <div class="n2t-sm-info-v"><a href="${esc(app.privacy || "/")}" target="_blank" rel="noopener noreferrer">View Policy &nearr;</a></div>
        </div>
        <div class="n2t-sm-info-cell span-2">
          <div class="n2t-sm-info-k">Package ID</div>
          <div class="n2t-sm-info-v">
            <code class="n2t-sm-pkg-code">${esc(app.pkg)}</code>
            <button type="button" class="n2t-sm-copy-mini" id="n2tSmCopyPkg">Copy</button>
          </div>
        </div>
      </div>

      ${similarHtml}
    `;

    sheet.scrollTop = 0;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";

    if (!opts || opts.updateUrl !== false) {
      try {
        const u = new URL(window.location.href);
        u.searchParams.set("app", app.slug || app.id);
        u.hash = "";
        history.replaceState(null, "", u.pathname + u.search);
      } catch (_) {}
    }

    // Bind internal controls
    document.getElementById("n2tSmClose").addEventListener("click", close);
    document.getElementById("n2tSmCopyName").addEventListener("click", function () {
      copyText(app.name, 'Copied "' + app.name + '" — Paste in Galaxy Store!', this);
    });
    document.getElementById("n2tSmCopyPkg").addEventListener("click", function () {
      copyText(app.pkg, "Copied Package ID: " + app.pkg, this);
    });
    document.getElementById("n2tSmShare").addEventListener("click", function () {
      const shareUrl = window.location.origin + window.location.pathname + "?app=" + encodeURIComponent(app.slug || app.id);
      copyText(shareUrl, "Direct Store link copied!", this);
    });

    const galTrack = document.getElementById("n2tGalTrack");
    const galPrev = document.getElementById("n2tGalPrev");
    const galNext = document.getElementById("n2tGalNext");
    if (galTrack && galPrev && galNext) {
      galPrev.addEventListener("click", () => galTrack.scrollBy({ left: -300, behavior: "smooth" }));
      galNext.addEventListener("click", () => galTrack.scrollBy({ left: 300, behavior: "smooth" }));
    }

    sheet.querySelectorAll("[data-shot-idx]").forEach(btn => {
      btn.addEventListener("click", () => openLightbox(parseInt(btn.getAttribute("data-shot-idx"), 10) || 0));
    });
    sheet.querySelectorAll("[data-sm-open]").forEach(btn => {
      btn.addEventListener("click", () => open(btn.getAttribute("data-sm-open")));
    });
    return true;
  }

  function close() {
    closeLightbox();
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.has("app") && !window.location.pathname.startsWith("/apps")) {
        u.searchParams.delete("app");
        history.replaceState(null, "", u.pathname + (u.search ? u.search : ""));
      }
      if (window.location.hash.startsWith("#app=")) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch (_) {}
  }

  // Backdrop & Lightbox listeners
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) close();
  });

  lbBackdrop.addEventListener("click", (e) => {
    if (e.target === lbBackdrop || e.target.id === "n2tLbStage") closeLightbox();
  });

  lbBackdrop.addEventListener("click", (e) => {
    const t = e.target.closest("[data-lb-idx]");
    if (t) {
      lbIndex = parseInt(t.getAttribute("data-lb-idx"), 10) || 0;
      renderLightbox();
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "n2tLbClose") closeLightbox();
    if (e.target && e.target.id === "n2tLbPrev") stepLightbox(-1);
    if (e.target && e.target.id === "n2tLbNext") stepLightbox(1);
  });

  lbBackdrop.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });
  lbBackdrop.addEventListener("touchend", (e) => {
    if (!e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (lbBackdrop.classList.contains("open")) {
      if (e.key === "Escape") { e.stopImmediatePropagation(); closeLightbox(); }
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
      return;
    }
    if (modalBackdrop.classList.contains("open") && e.key === "Escape") {
      e.stopImmediatePropagation();
      close();
    }
  }, true);

  window.N2TStoreModal = {
    open,
    close,
    openLightbox,
    closeLightbox,
    findApp,
    getApps,
    showToast
  };
})();
