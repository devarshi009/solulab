import { useState } from "react";
import { validateMusicId } from "../api/mockAdsApi";

export default function MusicSelector({ objective, onValidMusic, setError }) {
  const [option, setOption] = useState("");
  const [musicInput, setMusicInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleValidate = async (id) => {
    setLoading(true);
    try {
      await validateMusicId(id);
      onValidMusic(id);
      setError(null);
    } catch {
      onValidMusic(null);
      setError("Invalid music ID. Please use a valid TikTok music.");
    }
    setLoading(false);
  };

  const handleNoMusic = () => {
    if (objective === "Conversions") {
      setError("Music is mandatory for Conversion campaigns.");
      onValidMusic(null);
    } else {
      onValidMusic("NO_MUSIC");
      setError(null);
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
      <h3 className="mb-3 text-lg font-semibold text-gray-800">
        Music Selection
      </h3>

      <select
        className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-2
        focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
        value={option}
        onChange={(e) => setOption(e.target.value)}
      >
        <option value="">Choose Music Option</option>
        <option value="existing">Use Existing Music ID</option>
        <option value="upload">Upload / Custom Music</option>
        <option value="none">No Music</option>
      </select>

      {option === "existing" && (
        <div className="space-y-3">
          <input
            className="w-full rounded-lg border border-gray-300 px-4 py-2
            focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            placeholder="Enter Music ID"
            value={musicInput}
            onChange={(e) => setMusicInput(e.target.value)}
          />
          <button
            onClick={() => handleValidate(musicInput)}
            className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-black"
          >
            {loading ? "Validating..." : "Validate Music"}
          </button>
        </div>
      )}

      {option === "upload" && (
        <button
          onClick={() => handleValidate("mock_music_" + Date.now())}
          className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-black"
        >
          Upload & Generate Music ID
        </button>
      )}

      {option === "none" && (
        <button
          onClick={handleNoMusic}
          className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-black"
        >
          Continue without music
        </button>
      )}
    </div>
  );
}
