import { useState } from "react";
import MusicSelector from "./MusicSelector";
import { submitAd } from "../api/mockAdsApi";
import { mapApiError } from "../utils/errorMapper";

export default function AdForm({ token, setError }) {
  const [campaignName, setCampaignName] = useState("");
  const [objective, setObjective] = useState("");
  const [adText, setAdText] = useState("");
  const [cta, setCta] = useState("");
  const [musicId, setMusicId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const validateForm = () => {
    if (!campaignName || campaignName.length < 3) {
      return "Campaign name must be at least 3 characters long.";
    }
    if (!objective) {
      return "Please select an objective.";
    }
    if (!adText || adText.length > 100) {
      return "Ad text is required and must be under 100 characters.";
    }
    if (!cta) {
      return "CTA is required.";
    }
    if (!musicId && objective === "Conversions") {
      return "Music is required for Conversion campaigns.";
    }
    return null;
  };

  const handleSubmit = async () => {
    const error = validateForm();
    if (error) {
      setError(error);
      return;
    }

    setSubmitting(true);
    try {
      await submitAd(
        { campaignName, objective, adText, cta, musicId },
        token
      );
      alert("Ad submitted successfully ");
    } catch (err) {
      setError(mapApiError(err));
    }
    setSubmitting(false);
  };

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">
        Create TikTok Ad
      </h2>

       {/* Campaign Name  */}
      <div>
        <label className="mb-1 block text-sm font-semibold text-gray-700">
          Campaign Name
        </label>
        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-2
          focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          placeholder="e.g. Summer Sale Campaign"
          value={campaignName}
          onChange={(e) => setCampaignName(e.target.value)}
        />
      </div>

      {/* Objective */}
      <div>
        <label className="mb-1 block text-sm font-semibold text-gray-700">
          Objective
        </label>
        <select
          className="w-full rounded-lg border border-gray-300 px-4 py-2
          focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          value={objective}
          onChange={(e) => setObjective(e.target.value)}
        >
          <option value="">Select Objective</option>
          <option value="Traffic">Traffic</option>
          <option value="Conversions">Conversions</option>
        </select>
      </div>

      {/* Ad Text */}
      <div>
        <label className="mb-1 block text-sm font-semibold text-gray-700">
          Ad Text <span className="text-gray-500">(max 100 characters)</span>
        </label>
        <textarea
          className="w-full rounded-lg border border-gray-300 px-4 py-2
          focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          rows={3}
          placeholder="Write your ad copy here..."
          value={adText}
          onChange={(e) => setAdText(e.target.value)}
        />
      </div>

      {/* CTA */}
      <div>
        <label className="mb-1 block text-sm font-semibold text-gray-700">
          Call To Action
        </label>
        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-2
          focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          placeholder="e.g. Install Now"
          value={cta}
          onChange={(e) => setCta(e.target.value)}
        />
      </div>

      {/* Music */}
      <MusicSelector
        objective={objective}
        onValidMusic={setMusicId}
        setError={setError}
      />

      {/* Submit */}
      <button
        disabled={submitting}
        onClick={handleSubmit}
        className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold
        hover:bg-blue-700 transition disabled:opacity-50"
      >
        {submitting ? "Submitting..." : "Submit Ad"}
      </button>
    </div>
  );
}
