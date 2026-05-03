# React Workshop

A small learning project (React 19 + TypeScript + Vite) used to practice three core React topics. Each topic lives in its own set of components, and you switch between them by toggling blocks in [src/App.tsx](src/App.tsx).

## What's inside

### 1. `useEffect` demo — [src/Demo.tsx](src/Demo.tsx)
A counter that shows how `useEffect` re-runs depending on its dependency array:
- no array → runs on every render
- `[]` → runs once on mount
- `[count]` → runs when `count` changes (the version currently active)

Open the browser console while clicking **Increase** to see when `useEffect running` vs `Render happening` is logged.

### 2. Custom hook demo — [src/useCounter.ts](src/useCounter.ts), [src/CounterA.tsx](src/CounterA.tsx), [src/CounterB.tsx](src/CounterB.tsx)
- `useCounter` is a custom hook that encapsulates `count` + `increment`.
- `CounterA` consumes the hook; `CounterB` uses plain `useState`.
- Clicking each button shows that the two counters keep independent state — i.e. each call to `useCounter()` creates its own state.

### 3. React Router demo — [src/App.tsx](src/App.tsx), [src/Home.tsx](src/Home.tsx), [src/Products.tsx](src/Products.tsx)
Covers the most common router pieces:
- `<Link>` vs a plain `<a>` tag (no reload vs full reload)
- `useNavigate()` for programmatic navigation (Home page button)
- Nested routes with `<Outlet />` under `/products` (`/products/electronics`, `/products/books`)

## Run it locally

Requires Node.js 20+ and pnpm (the repo ships a `pnpm-lock.yaml`).

```bash
pnpm install
pnpm dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts:
```bash
pnpm build     # type-check + production build
pnpm preview   # serve the production build
pnpm lint      # run ESLint
```

## How to test each demo yourself

[src/App.tsx](src/App.tsx) has three sections marked with comment banners. By default the **React Router demo** is active. To try the other two, comment out the router block and uncomment the one you want.

### Try the `useEffect` demo
1. In [src/App.tsx](src/App.tsx), uncomment `<Demo />` and comment out the `<BrowserRouter>...</BrowserRouter>` block.
2. Open DevTools → Console.
3. Click **Increase**. You should see `useEffect running` log each time `count` changes.
4. Edit [src/Demo.tsx](src/Demo.tsx) to swap which `useEffect` is active (no deps / `[]` / `[count]`) and watch how the log behavior changes.

### Try the custom hook demo
1. In [src/App.tsx](src/App.tsx), uncomment the `Custom Hook Demo` fragment and comment out the others.
2. Click **Increase A** and **Increase B** — each counter increments independently, proving each component owns its own state.
3. Try calling `useCounter()` twice inside one component to confirm that even within the same component, the two calls don't share state.

### Try the React Router demo (default)
1. Run `pnpm dev` — the router demo is already active.
2. Click **Home**, **About**, **Products** in the top nav. The URL changes but the page does **not** reload (watch the network tab — no document request).
3. Click **About (using anchor tag)**. This *does* trigger a full reload — that's the difference between `<Link>` and `<a>`.
4. On Home, click **Go to About (using useNavigate)** to see programmatic navigation.
5. Go to **/products**, then click **Electronics** or **Books** — the child content renders inside the `<Outlet />` of [Products.tsx](src/Products.tsx) without re-rendering the parent heading.

## Tech stack
- React 19 + React DOM
- React Router 7
- TypeScript
- Vite 8 with `@vitejs/plugin-react`
- ESLint 10 + `typescript-eslint`
