import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    // Relay messages between iframes
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from localhost
      if (!event.origin.includes("localhost")) return;

      if (event.data?.type === "EVENT_BUS") {
        // Broadcast to all iframes
        const iframes = document.querySelectorAll("iframe");
        iframes.forEach((iframe) => {
          // Don't send back to the sender
          if (iframe.contentWindow !== event.source) {
            iframe.contentWindow?.postMessage(event.data, "*");
          }
        });
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div className="shell-app">
      <nav className="shell-nav">
        <div className="nav-content">
          <h1>🏪 Microfrontend Demo - Side by Side</h1>
          <p className="subtitle">
            Watch them communicate in real-time via EventBus!
          </p>
        </div>
      </nav>

      <main className="shell-content-split">
        <div className="microfrontend-panel">
          <div className="panel-header">🛍️ Visitor App (Port 5001)</div>
          <iframe
            src="http://localhost:5001"
            title="Visitor App"
            className="microfrontend-iframe"
          />
        </div>

        <div className="microfrontend-panel">
          <div className="panel-header">⚙️ Admin App (Port 5002)</div>
          <iframe
            src="http://localhost:5002"
            title="Admin App"
            className="microfrontend-iframe"
          />
        </div>
      </main>

      <footer className="shell-footer">
        <p>
          💡 <strong>Try it:</strong> Add a product in Admin (right) → See it
          appear in Visitor (left) → Add to cart → See activity in Admin!
        </p>
      </footer>
    </div>
  );
}

export default App;
