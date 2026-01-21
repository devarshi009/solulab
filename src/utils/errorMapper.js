// export function mapOAuthError(error) {
//   if (!error) return null;

//   switch (error) {
//     case "invalid_client":
//       return "Invalid TikTok client credentials. Please check your Client ID and Secret.";
//     case "invalid_scope":
//       return "Required TikTok Ads permission is missing.";
//     case "access_denied":
//       return "Access denied. Please authorize TikTok Ads access.";
//     case "token_expired":
//       return "Your TikTok session has expired. Please reconnect your account.";
//     case "geo_restricted":
//       return "TikTok Ads API is not available in your region.";
//     default:
//       return "Something went wrong while connecting to TikTok. Please try again.";
//   }
// }


// src/utils/errorMapper.js

export function mapApiError(err) {
  if (!err || !err.error) {
    return "Something went wrong. Please try again.";
  }

  switch (err.error) {
    case "invalid_client":
      return "Invalid TikTok client credentials.";
    case "access_denied":
      return "TikTok access was denied.";
    case "token_expired":
      return "Your TikTok session has expired. Please reconnect.";
    case "geo_restricted":
      return "TikTok Ads APIs are not available in your region.";
    case "invalid_music":
      return "Invalid music ID. Please select a valid TikTok music.";
    case "missing_permission":
      return "Missing required TikTok Ads permissions.";
    default:
      return "Unexpected error occurred. Please retry.";
  }
}
