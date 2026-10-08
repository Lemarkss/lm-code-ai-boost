# Architecture rules
- Portfolio records remain managed in `portfolio_items`; uploaded showcase media uses Lovable Assets pointers and same-origin asset URLs so public playback does not depend on administrator storage permissions.
- Use `PortfolioVideo` for portfolio video playback without native controls, exposing only play/pause and pausing other portfolio videos when one starts.