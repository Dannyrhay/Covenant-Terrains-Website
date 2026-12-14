import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
// Layout
import RootLayout from './layout/RootLayout';

// Home ships in the main bundle; other pages download on first visit.
// React Router keeps the current page on screen until the next one has loaded.
import Home from './pages/Home';
const page = load => async () => ({ Component: (await load()).default });

// Create the router outside of the component
const router = createBrowserRouter(
  createRoutesFromElements(
    // Blank page colour while a lazy page loads on a direct visit (e.g. opening /about from a link)
    <Route path="/" element={<RootLayout />} hydrateFallbackElement={<div className="min-h-svh bg-paper" />}>
      <Route index element={<Home />} />
      <Route path="about" lazy={page(() => import('./pages/About'))} />
      <Route path="services" lazy={page(() => import('./pages/Services'))} />
      <Route path="listings" lazy={page(() => import('./pages/Listings'))} />
      <Route path="contact" lazy={page(() => import('./pages/Contact'))} />
      <Route path="privacy" lazy={page(() => import('./pages/Privacy'))} />
      <Route path="*" lazy={page(() => import('./pages/NotFound'))} />
    </Route>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
