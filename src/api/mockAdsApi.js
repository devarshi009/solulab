export function validateMusicId(musicId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!musicId || musicId.startsWith("bad")) {
        reject({ error: "invalid_music" });
      } else {
        resolve({ valid: true });
      }
    }, 700);
  });
}

export function submitAd(payload, token) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!token) {
        reject({ error: "token_expired" });
      } else if (payload.musicId === "geo") {
        reject({ error: "geo_restricted" });
      } else {
        resolve({ success: true });
      }
    }, 1000);
  });
}
