# Solulab – TikTok Ads Creative Flow (Frontend Assignment)

This project is a frontend-only React application that simulates a TikTok Ads creative setup flow.  
The goal of this assignment is to demonstrate OAuth integration, conditional validation, error handling, and clear user experience — not to build a full Ads Manager.

---

## Features

- TikTok Ads OAuth (Authorization Code Flow – simulated)
- Persistent login using localStorage
- Create a minimal TikTok Ad with validation rules
- Conditional music selection logic based on campaign objective
- Clear, user-friendly error handling
- Clean and readable UI built with Tailwind CSS

---

##  Tech Stack

- React (Create React App)
- JavaScript (ES6+)
- Tailwind CSS
- No backend (APIs are mocked where required)

---

##  OAuth Implementation (Mocked)

- Uses TikTok Ads OAuth authorization flow
- Redirects user to TikTok login (real redirect supported)
- Authorization `code` is read from URL
- Access token exchange is mocked to avoid geo and permission issues
- Token is stored in `localStorage` for session persistence

> Note: Real TikTok Ads APIs require approved advertiser accounts and permissions, which are outside the scope of this assignment.

---

##  Ad Creation Rules

### Required Fields
- Campaign Name (min 3 characters)
- Objective (Traffic / Conversions)
- Ad Text (max 100 characters)
- Call To Action
- Music selection

### Music Selection Logic
- **Existing Music ID**
  - Validated via mocked API
  - Invalid ID prevents submission

- **Upload / Custom Music**
  - Simulated upload
  - Generates a mock Music ID
  - Validated before submission

- **No Music**
  - Allowed only when Objective = Traffic
  - Not allowed when Objective = Conversions

---

## Error Handling

- Field-level validation errors shown inline
- System-level errors shown in a global error banner
- Raw API error responses are never shown to the user
- Errors are mapped to clear, human-readable messages

---

### How to run the Projects

### 1. Install dependencies

npm install


### 2. Start the development server

npm start


## Environment Variables

This project uses environment variables for OAuth configuration.

Create a `.env` file in the project root and add:

REACT_APP_TIKTOK_CLIENT_ID=awfzg8tgnenvj8rd

For security reasons, client credentials are not committed to the repository.


## Assumptions & Limitations

- TikTok Ads APIs are mocked due to geo and permission restrictions
- No real ads are created or published
- No backend services are used
- The focus is on frontend logic, validation, and error handling

