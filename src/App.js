import { useState } from "react";
import ConnectTikTok from "./components/ConnectTikTok";
import ErrorBanner from "./components/ErrorBanner";
import AdForm from "./components/AdForm";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("tiktok_token")
  );
  const [error, setError] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-8">
      <div className="w-full max-w-xl rounded bg-white p-6 shadow">
        <ErrorBanner message={error} onClose={() => setError(null)} />

        {!token ? (
          <ConnectTikTok
            onConnected={setToken}
            setError={setError}
          />
        ) : (
          <>
            <div className="mb-4 font-semibold text-green-600">
              TikTok Ads Account Connected 
            </div>
            <AdForm token={token} setError={setError} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;

