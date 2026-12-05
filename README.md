# Wolfie's 2nd Woof — v15 Package

- Fixed startup crash: the animated assistant dock was changed to a 3D canvas, but the code still looked for an old image element (`dockWolfieImg`). The error stopped the app before click handlers and the service worker registered, so nothing was clickable and the app was not installable.
- Removed 8 copies of the install-prompt block that had been pasted inside other functions; one clean copy remains.
- Fixed the bottom dock overflowing the screen on phones (the Nailed it button was cut off).
- Service worker is now network-first for the app page (updates show up right away) and cache name bumped to v14.
- v15: replaced the hand-drawn 3D assistant with the shepherd artwork from assets/ (mood-matched poses with wag/boop animations); removed ~240 lines of 3D drawing code.
