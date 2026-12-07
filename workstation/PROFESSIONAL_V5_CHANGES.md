# NeuroVista Professional V5

- Redesigned `LoginPage.tsx` with an accessible login form, clean professional branding, and collapsed demo access.
- Removed credentials that were formerly prefilled when opening the login page. Backend demo logins remain available from the optional demo chooser.
- Added `ThemeContext.tsx` to persist a browser-level light/dark preference.
- Added `ThemeToggle.tsx` to both the login page and the authenticated header.
- Added `theme.css` for light/dark treatment across the app; MRI image areas remain black.
- Added early-theme initialization in `frontend/index.html` to reduce a flash of the wrong theme.
- Maintained ONNX model, backend API, inference engine, 2D/3D viewer functionality and database schema unchanged.
