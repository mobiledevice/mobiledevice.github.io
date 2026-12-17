/**
 * Mobile Device Testing Tools — sidebar.js
 * Injects a fixed dynamic sidebar for all hardware testing tools
 * Theme: Clean tech / diagnostic aesthetic (kept similar structure)
 */

(function () {
  // 1. Complete list of tools from mobiledevice.github.io
  const toolsList = [
    { name: "Device Detector", icon: "📱", url: "/detector", desc: "Identify your exact phone model, OS, and browser." },
    { name: "Camera Test", icon: "📷", url: "/camera-test", desc: "Test front & rear cameras with live preview." },
    { name: "Microphone Test", icon: "🎤", url: "/mic-test", desc: "Check microphone input and audio levels." },
    { name: "Speaker Test", icon: "🔊", url: "/speaker-test", desc: "Test speakers and audio output." },
    { name: "Battery Test", icon: "🔋", url: "/battery-test", desc: "Detailed battery health and status." },
    { name: "Display Test", icon: "🖥️", url: "/display-test", desc: "Screen resolution, touch, brightness, dead pixels." },
    { name: "Swipe / Touch Test", icon: "👆", url: "/swipe-test", desc: "Test multi-touch and swipe gestures." },
    { name: "Sensor Test", icon: "📡", url: "/sensor-test", desc: "Accelerometer, gyroscope, proximity, etc." },
    { name: "GPS Test", icon: "📍", url: "/gps-test", desc: "Location accuracy and GPS functionality." },
    { name: "Bluetooth Test", icon: "📶", url: "/bluetooth-test", desc: "Bluetooth connectivity and device scanning." },
    { name: "Network Speed Test", icon: "🌐", url: "/network-speed-test", desc: "Internet speed, latency, and connection quality." },
    { name: "Vibration Test", icon: "📳", url: "/vibration-test", desc: "Test device vibration motor." },
    { name: "About", icon: "ℹ️", url: "/about", desc: "Learn more about Mobile Device Testing Tools." },
    { name: "Contact", icon: "✉️", url: "/contact", desc: "Get in touch with the team." },
    { name: "Privacy", icon: "🔒", url: "/privacy", desc: "How we protect your data and privacy." },
    { name: "Terms", icon: "📋", url: "/terms", desc: "Read our terms and conditions." }
  ];

  // 2. Inject CSS Styles (kept original aesthetic + animated WhatsApp button above trigger)
  const cssStyles = `
    /* Animated WhatsApp Share Button (positioned above sidebar trigger) */
    .whatsapp-floating-share {
      position: fixed;
      bottom: 88px;
      right: 24px;
      z-index: 9999;
      width: 52px;
      height: 52px;
      background: #25d366;
      color: #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.45);
      animation: whatsappFloatPulse 2.6s ease-in-out infinite;
      transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), background 0.2s ease, box-shadow 0.25s ease;
    }
    .whatsapp-floating-share:hover {
      animation: none;
      transform: scale(1.1) translateY(-2px);
      background: #1ebe5d;
      box-shadow: 0 8px 20px rgba(37, 211, 102, 0.45);
    }
    .whatsapp-floating-share:active {
      transform: scale(0.94);
    }
    .whatsapp-floating-share svg {
      width: 25px;
      height: 25px;
      fill: currentColor;
      transition: transform 0.25s ease;
    }
    .whatsapp-floating-share:hover svg {
      transform: scale(1.08) rotate(-8deg);
    }

    @keyframes whatsappFloatPulse {
      0%, 100% {
        transform: translateY(0);
        box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3), 0 0 0 0 rgba(37, 211, 102, 0.4);
      }
      50% {
        transform: translateY(-3px);
        box-shadow: 0 8px 18px rgba(37, 211, 102, 0.38), 0 0 0 8px rgba(37, 211, 102, 0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .whatsapp-floating-share {
        animation: none;
      }
    }

    /* Floating Launch Trigger Button */
    .tools-floating-trigger {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      width: 52px;
      height: 52px;
      background: var(--ink, #2c3e50);
      color: var(--paper, #f8f4e9);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      cursor: pointer;
      border: 1px solid var(--paper-edge, #e0d5c5);
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), background 0.2s ease, color 0.2s ease;
    }
    body.dark .tools-floating-trigger {
      background: #3498db;
      color: #ffffff;
    }
    .tools-floating-trigger:hover {
      transform: scale(1.08) rotate(15deg);
      background: #3498db;
      color: #ffffff;
    }
    .tools-floating-trigger.active {
      transform: scale(0.9) rotate(-90deg);
      background: #ecf0f1;
      color: #2c3e50;
    }

    /* Fixed Sidebar Layout Container */
    .tools-fixed-sidebar {
      position: fixed;
      top: 0;
      right: -340px;
      width: 320px;
      height: 100vh;
      background: var(--paper, #f8f4e9);
      border-left: 1px solid var(--paper-edge, #e0d5c5);
      box-shadow: -8px 0 24px rgba(0,0,0,0.1);
      z-index: 10000;
      display: flex;
      flex-direction: column;
      transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .tools-fixed-sidebar.open {
      right: 0;
    }

    /* Dimmed Background Backdrop Overlay */
    .tools-sidebar-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(26, 26, 46, 0.4);
      backdrop-filter: blur(4px);
      z-index: 9999;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }
    body.dark .tools-sidebar-overlay {
      background: rgba(0, 0, 0, 0.6);
    }
    .tools-sidebar-overlay.visible {
      opacity: 1;
      pointer-events: auto;
    }

    /* Sidebar Header Details */
    .tools-sb-header {
      padding: 20px 24px;
      border-bottom: 1px solid var(--paper-edge, #e0d5c5);
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--paper-warm, #f5efe6);
      flex-shrink: 0;
    }
    .tools-sb-header h2 {
      font-family: 'Georgia', serif;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--ink, #2c3e50);
      margin: 0;
    }
    .tools-sb-header h2 em {
      font-style: italic;
      color: #3498db;
    }
    .tools-sb-close {
      width: 32px;
      height: 32px;
      font-size: 1rem;
      color: #7f8c8d;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      background: none;
      border: none;
    }
    .tools-sb-close:hover {
      color: #2c3e50;
      background: #e0d5c5;
    }

    /* Scrollable items menu wrapper */
    .tools-sb-body {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    /* Single Tool Items Card Styling & Animation */
    .tools-sb-item {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 12px 14px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      transition: all 0.2s ease;
      opacity: 0;
      transform: translateX(20px);
      text-decoration: none;
      cursor: pointer;
    }
    .tools-fixed-sidebar.open .tools-sb-item {
      animation: slideInItem 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    .tools-sb-item:hover {
      background: var(--paper-warm, #f5efe6);
      border-color: var(--paper-edge, #e0d5c5);
      transform: translateY(-2px);
    }
    .tools-sb-item-icon {
      font-size: 1.3rem;
      width: 38px;
      height: 38px;
      background: var(--paper-warm, #f5efe6);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--paper-edge, #e0d5c5);
      transition: background 0.2s ease;
      flex-shrink: 0;
    }
    .tools-sb-item:hover .tools-sb-item-icon {
      background: #d6e4f0;
    }
    body.dark .tools-sb-item:hover .tools-sb-item-icon {
      background: rgba(52, 152, 219, 0.15);
    }
    .tools-sb-item-details {
      flex: 1;
      min-width: 0;
    }
    .tools-sb-item-name {
      font-size: 0.92rem;
      font-weight: 600;
      color: var(--ink, #2c3e50);
      margin-bottom: 2px;
    }
    .tools-sb-item-desc {
      font-size: 0.78rem;
      color: #7f8c8d;
      line-height: 1.4;
    }

    /* Keyframe Animations */
    @keyframes slideInItem {
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    /* Scrollbar styling */
    .tools-sb-body::-webkit-scrollbar {
      width: 4px;
    }
    .tools-sb-body::-webkit-scrollbar-track {
      background: var(--paper-warm, #f5efe6);
    }
    .tools-sb-body::-webkit-scrollbar-thumb {
      background: #d5c8b8;
      border-radius: 4px;
    }
    .tools-sb-body::-webkit-scrollbar-thumb:hover {
      background: #bfae98;
    }
  `;

  // 3. Inject styles
  const styleEl = document.createElement("style");
  styleEl.textContent = cssStyles;
  document.head.appendChild(styleEl);

  // 4. Render sidebar UI
  const rootContainer = document.getElementById("tools-sidebar-root");
  if (!rootContainer) return;

  rootContainer.innerHTML = `
    <div class="tools-sidebar-overlay" id="toolsSidebarOverlay"></div>
    <a class="whatsapp-floating-share" id="whatsappFloatingShare"
       href="#"
       target="_blank"
       rel="noopener noreferrer"
       title="Share on WhatsApp"
       aria-label="Share this page on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.55 1.74 6.53L3 29l6.67-1.72A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8c-2.06 0-4.08-.55-5.85-1.6l-.42-.25-3.96 1.02 1.06-3.86-.27-.44A10.74 10.74 0 0 1 5.2 16C5.2 10.05 10.05 5.2 16 5.2S26.8 10.05 26.8 16 21.95 26.8 16 26.8zm5.92-8.05c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.74.16-.22.32-.85 1.06-1.04 1.28-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.74-1.79-1.02-2.45-.27-.64-.54-.56-.74-.57h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.12-1.14 2.72 0 1.61 1.17 3.16 1.33 3.38.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.54.27-.75.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38z"/>
      </svg>
    </a>
    <div class="tools-floating-trigger" id="toolsSidebarTrigger" title="Explore Testing Tools" aria-label="Toggle toolkit">🛠️</div>
    <aside class="tools-fixed-sidebar" id="toolsFixedSidebar" aria-label="Mobile Device Testing Toolkit">
      <div class="tools-sb-header">
        <h2>Mobile <em>Device</em></h2>
        <button class="tools-sb-close" id="toolsSidebarClose" aria-label="Close toolkit">✕</button>
      </div>
      <div class="tools-sb-body" id="toolsSidebarBody"></div>
    </aside>
  `;

  const sidebarBody = document.getElementById("toolsSidebarBody");
  const sidebar = document.getElementById("toolsFixedSidebar");
  const trigger = document.getElementById("toolsSidebarTrigger");
  const whatsappShare = document.getElementById("whatsappFloatingShare");
  const overlay = document.getElementById("toolsSidebarOverlay");
  const closeBtn = document.getElementById("toolsSidebarClose");

  // Keep WhatsApp share link synced with current page/route
  function updateWhatsAppShareUrl() {
    const title = document.title ? document.title.trim() : "Mobile Device Testing Tools";
    const text = `${title} — ${window.location.href}`;
    whatsappShare.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  }

  updateWhatsAppShareUrl();
  whatsappShare.addEventListener("click", updateWhatsAppShareUrl);
  window.addEventListener("popstate", updateWhatsAppShareUrl);
  window.addEventListener("hashchange", updateWhatsAppShareUrl);

  // 5. Populate tools
  toolsList.forEach((tool, idx) => {
    const itemA = document.createElement("a");
    itemA.href = tool.url;
    itemA.className = "tools-sb-item";
    itemA.style.animationDelay = `${idx * 0.03}s`;

    itemA.innerHTML = `
      <div class="tools-sb-item-icon">${tool.icon}</div>
      <div class="tools-sb-item-details">
        <div class="tools-sb-item-name">${tool.name}</div>
        <div class="tools-sb-item-desc">${tool.desc}</div>
      </div>
    `;
    sidebarBody.appendChild(itemA);
  });

  // 6. Controls
  function toggleSidebar() {
    const isOpen = sidebar.classList.toggle("open");
    trigger.classList.toggle("active", isOpen);
    overlay.classList.toggle("visible", isOpen);
    trigger.innerHTML = isOpen ? "✕" : "🛠️";
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    trigger.classList.remove("active");
    overlay.classList.remove("visible");
    trigger.innerHTML = "🛠️";
  }

  trigger.addEventListener("click", toggleSidebar);
  overlay.addEventListener("click", closeSidebar);
  closeBtn.addEventListener("click", closeSidebar);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });
})();
