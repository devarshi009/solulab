import { useEffect } from "react";
import { redirectToTikTokOAuth, exchangeCodeForToken } from "../api/tiktokAuth";
import { mapApiError } from "../utils/errorMapper";

export default function ConnectTikTok({ onConnected, setError }) {
  useEffect(() => {
    console.log("ConnectTikTok mounted");

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    console.log("OAuth code from URL:", code);

    if (code) {
      exchangeCodeForToken(code)
        .then((res) => {
          console.log("Token received:", res.access_token);

          localStorage.setItem("tiktok_token", res.access_token);
          onConnected(res.access_token);

          window.history.replaceState({}, document.title, "/");
        })
        .catch((err) => {
          setError(mapApiError(err));
        });
    }
  }, [onConnected, setError]);

  return (
    <button
      onClick={redirectToTikTokOAuth}
      className="rounded bg-black px-4 py-2 text-white"
    >
      Connect TikTok Ads Account
    </button>
  );
}
