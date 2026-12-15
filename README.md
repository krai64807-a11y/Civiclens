# CivicLens Advanced — MERN + Gemini Vision + Predictive Civic Insights

Final-year major-project starter for AI-assisted civic issue reporting and transparent resolution.

## New upgrade in this version
- **AI severity score (0–100):** Gemini reviews potential risk to people, traffic, and essential services; maps the score to Low / Medium / High / Critical.
- **Risk factors + suggested action:** AI returns short risk reasons and one recommended next step. These are suggestions for human review, not official decisions.
- **Recurring-area analytics:** Admin sees locations with repeated complaints, open counts, average severity, and category signals over the last 90 days.
- **Issue-density map:** Map displays individual reports and circles for approximate location clusters. Larger circles indicate more reports.

## Existing features
- Resident/admin JWT authentication and role checks
- Issue reporting with image upload and optional GPS coordinates
- Gemini multimodal analysis (image + complaint text), with rule-based fallback
- Department suggestion, possible duplicate detection using text similarity + GPS proximity
- Public status timeline, admin assignment/status updates, notifications
- Admin charts, issue map, and resident contribution points

## Requirements
- Node.js 18+
- MongoDB 6+
- Gemini API key (optional; without it, rule-based fallback works)

## Run locally
1. Extract this ZIP and open the folder in VS Code.
2. Open a terminal:
   ```bash
   cd server
   npm install
   ```
3. Copy `server/.env.example` to `server/.env`. Set `MONGO_URI`, a long random `JWT_SECRET`, and optionally `GEMINI_API_KEY`.
4. Start backend:
   ```bash
   npm run dev
   ```
5. Open a second terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
6. Open `http://localhost:5173`.
7. Register a user. To make that user an admin, run in MongoDB shell (replace email):
   ```js
   db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
   ```
   Sign out and sign in again so the new role is loaded.

## Demo flow
1. Register as a resident and submit a report with a photo and GPS location.
2. Click **Analyze with Gemini AI**. Review category, priority, score, risk factors, and suggested action; edit category/priority if needed.
3. Submit the report and open its public detail/timeline page.
4. Sign in as admin to assign the report and publish status updates.
5. Open **Admin** for category/status charts and recurring-area insights.
6. Open **Issue map** to see GPS reports and density circles.

## Important limitations
- Gemini vision is general multimodal image understanding, **not a custom-trained object detector**. Do not describe it as a YOLO/custom model unless you separately train and integrate one.
- Predictive insights are descriptive signals from the submitted reports (repeat locations and recent category frequency), **not a statistically validated forecast**.
- Density circles group reports by rounded GPS coordinates; they are an approximate visual cluster, not a formal geospatial heatmap.
- This project does not connect to a real municipal department, dispatch field staff, or track officers live. Those require approved integrations and operational data.
- AI scores can be wrong. Admin/residents should review suggestions; do not use the score as the sole basis for emergency response.
- Local uploads are for development only. Before public deployment add private object storage, signed URLs, malware scanning, stronger validation, rate limits, tests, audit logs, backups, privacy controls, and accessibility review.
