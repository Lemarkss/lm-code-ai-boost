# Architecture rules
- Load Meta Pixel from the global head module through the shared advertising-consent gate; omit the noscript tracking image because it cannot honor that gate.
- Portfolio records remain managed in `portfolio_items`; uploaded showcase media uses Lovable Assets pointers and same-origin asset URLs so public playback does not depend on administrator storage permissions.
- Use `PortfolioVideo` with `PortfolioPlayback` for inline and enlarged playback without native controls; identify all players with `data-portfolio-video` so playback remains exclusive across dialog portals.
- Accompany portfolio playback with one original pointer-hosted instrumental audio asset per player, pausing it with the video and on unmount to prevent overlapping or lingering music.
- Uploaded showcase videos offer MP4 with a pointer-based WebM fallback map for browsers without H.264 playback support.
- Media-bucket uploads stay private (admin-only read); the site serves the logo, founder photo and portfolio videos from hosted asset copies mapped by file name in `src/lib/mediaBucket.ts` (media: prefix in records), so no public bucket policy is needed.