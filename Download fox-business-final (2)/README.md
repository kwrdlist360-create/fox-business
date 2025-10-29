Fox Business Full Project
=========================

Contains:
- fox-business-backend (Node.js) - serves .mobileconfig
- fox-business-app (Expo React Native) - opens .mobileconfig link
- GitHub Actions workflow to build Android APK, publish GitHub Release, and upload APK to Google Drive.

GitHub Secrets you should add to your repo:
- GH_TOKEN : personal access token with repo permissions
- GDRIVE_SERVICE_ACCOUNT : Google service account JSON contents
- GDRIVE_FOLDER_ID : target Google Drive folder ID for uploads

How to run locally:
1) Backend:
   cd fox-business-backend
   npm install
   npm start

2) App (Expo):
   cd fox-business-app
   npm install
   npm start
