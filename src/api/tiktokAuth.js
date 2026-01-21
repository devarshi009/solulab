const CLIENT_ID = process.env.REACT_APP_TIKTOK_CLIENT_ID;

const REDIRECT_URI = "http://localhost:3000";
const AUTH_URL = "https://ads.tiktok.com/marketing_api/auth";

export function redirectToTikTokOAuth() {
  const url = `${AUTH_URL}?app_id=${CLIENT_ID}&state=secure_state&redirect_uri=${REDIRECT_URI}&scope=ads_management`;
  window.location.href = url;
}

// MOCK token exchange (geo safe)
export async function exchangeCodeForToken(code) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (code === "geo_error") {
        reject({ error: "geo_restricted" });
      } else {
        resolve({
          access_token: "mock_tiktok_access_token",
          expires_in: 3600,
        });
      }
    }, 1000);
  });
}
