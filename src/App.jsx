// src/App.jsx
import { Suspense, lazy, useCallback, useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import ModeToggle from "./components/ModeToggle.jsx";

import HomePage from "./pages/HomePage.jsx";
import AddProfilePage from "./pages/AddProfilePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import "./App.css";

import { useMode } from "./context/ModeContext.jsx";
import { useProfiles } from "./context/ProfilesContext.jsx";

// ✅ Lazy-load non-critical routes (code splitting)
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const OtherProfilesPage = lazy(() => import("./pages/OtherProfilesPage.jsx"));
const ProfileLayout = lazy(() => import("./pages/ProfileLayout.jsx"));
const ProfileDetailPage = lazy(() => import("./pages/ProfileDetailPage.jsx"));

export default function App() {
  // ✅ Context state
  const { mode } = useMode();
  const { cards, addCard } = useProfiles();

  // ✅ Local UI state
  const [spinningId, setSpinningId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [filterTitle, setFilterTitle] = useState("All");
  const [searchText, setSearchText] = useState("");

  // ✅ Stable handlers (avoid re-created functions)
  const handleCardClick = useCallback((id) => {
    setSpinningId(id);
    setTimeout(() => {
      setSpinningId(null);
      setSelectedId(id);
    }, 600);
  }, []);

  const handleReset = useCallback(() => {
    setFilterTitle("All");
    setSearchText("");
    setSelectedId(null);
  }, []);

  const handleAddCard = useCallback(
    (newCard) => {
      addCard(newCard);
      setSelectedId(null);
    },
    [addCard]
  );

  // ✅ Memoized derived values
  const titleOptions = useMemo(() => {
    const uniqueTitles = Array.from(new Set(cards.map((c) => c.title)));
    return ["All", ...uniqueTitles.sort()];
  }, [cards]);

  const visibleCards = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return cards.filter((card) => {
      const matchesFilter = filterTitle === "All" || card.title === filterTitle;
      const matchesSearch =
        !q ||
        card.title.toLowerCase().includes(q) ||
        card.description.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [cards, filterTitle, searchText]);

  return (
    <div className={`page ${mode === "dark" ? "page--dark" : "page--light"}`}>
      {/* ModeToggle now pulls from context, so no props needed */}
      <ModeToggle />
      <Header mode={mode} />

      {/* ✅ Suspense wrapper for lazy-loaded routes */}
      <Suspense
        fallback={
          <main className="content">
            <p>Loading…</p>
          </main>
        }
      >
        <Routes>
          {/* Nested dynamic profile details */}
          <Route path="/profiles" element={<ProfileLayout />}>
            <Route path=":id" element={<ProfileDetailPage />} />
          </Route>

          <Route
            path="/"
            element={
              <HomePage
                mode={mode}
                cards={cards}
                titleOptions={titleOptions}
                visibleCards={visibleCards}
                filterTitle={filterTitle}
                setFilterTitle={setFilterTitle}
                searchText={searchText}
                setSearchText={setSearchText}
                handleReset={handleReset}
                selectedId={selectedId}
                spinningId={spinningId}
                handleCardClick={handleCardClick}
              />
            }
          />

          <Route path="/add" element={<AddProfilePage onAddCard={handleAddCard} />} />
          <Route path="/other" element={<OtherProfilesPage mode={mode} />} />
          <Route path="/about" element={<AboutPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </div>
  );
}