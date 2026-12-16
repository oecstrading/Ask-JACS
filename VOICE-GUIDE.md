# Ask JACS · Voice guide

After the Hosting release, open **Hands-free & large print** at the top of the homepage or in the live consultation room. The direct route is `/?view=voice`. Turn on **Open guide at startup** to make it your home screen on this device.

## First field trial

1. Sit somewhere quiet. Choose **Start listening** and allow microphone access. Wait for “Listening” before speaking. Say “Help”. The phone takes turns speaking and listening. Tap **Speak now** to interrupt a long reply.
2. Say “Tasks”, “Farm summary”, or “Last answer”. Say “Next”, “Previous” or “Repeat” for long answers. In guest mode the farm records are demo data.
3. Ask “How do I grow tomatoes?” Review what the phone heard. Say “Confirm” or “Cancel”. Local reference answers are identified. Live AI requires a connection and sign-in.
4. Try “Add task check peppers” or “Log expense 20 for seeds”. Both are dated today. Check the farm and the amount before confirming. Expenses use cash on hand and the cycle currency. A demo record lasts only in the current demo session.
5. When signed in and online, say “Camera”. Allow camera access, point the back camera at the subject and hold it steady. Light, movement and image detail are estimated locally. The guide cannot tell whether the correct subject is in frame. Say “Capture” for manual capture, “Retake” to try again, “Cancel” to discard, or “Confirm” to send the photo and question. Avoid people and personal information. The saved conversation can contain the photo.
6. Say “List tools” or “Open ledger”. Opening a tool exits the voice guide. Use the phone's screen reader to interact with the regular workspace. Return through the large-print button.
7. Say “Stop” while listening or tap **Stop** at any time. This ends microphone and camera use. It cannot undo a request already submitted. Exit clears unsent drafts.

## Phone and privacy notes

The guide uses English commands. Voice recognition can send audio to the browser vendor's speech service. No background listening or system wake word is provided. After three silent attempts, tap Start again. On unsupported browsers use the text field, phone dictation and buttons. The screen-reader-only option suppresses guide speech and uses one command per tap to reduce feedback. It does not change screen reader settings on the phone.

For each phone, check VoiceOver on Safari and TalkBack on Chrome with a blind tester. Verify launch, spoken focus order, microphone denial, consent, draft correction, camera positioning, error recovery, stopping and return focus. Repeat outdoors in wind and sunlight. Record the phone, browser, task and any point that required sighted help.

## Development

Run `node test.cjs` and `python tests/voice-mobile.py` from the repository root with Python Playwright and Chromium installed. Set CHROMIUM to a local Chromium executable if needed. The mobile suite simulates speech, media and Firebase access. It makes no production writes. Use a Hosting-only release for this change. The functions and database rules are outside the scope of this release.
