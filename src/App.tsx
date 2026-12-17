import { useEffect, useState } from "react";
import type { AgeGroup, ExperienceAnswer, Species } from "./types/shelter";
import {
  loadShelterState,
  saveShelterState,
  submitAdoptionRequest,
  type ShelterState,
} from "./store/shelterStore";
import { CatalogView } from "./components/CatalogView";
import { AnimalDetailsView } from "./components/AnimalDetailsView";

type ActiveScreen = "catalog" | "details";

export function App() {
  const [state, setState] = useState<ShelterState>(() => loadShelterState());
  const [screen, setScreen] = useState<ActiveScreen>("catalog");
  const [selectedAnimalId, setSelectedAnimalId] = useState<string | null>(null);
  const [speciesFilter, setSpeciesFilter] = useState<Species | "all">("all");
  const [ageGroupFilter, setAgeGroupFilter] = useState<AgeGroup | "all">("all");

  useEffect(() => {
    saveShelterState(state);
  }, [state]);

  function handleSelectAnimal(animalId: string) {
    setSelectedAnimalId(animalId);
    setScreen("details");
  }

  function handleBackToCatalog() {
    setScreen("catalog");
  }

  function handleSubmitRequest(payload: {
    animalId: string;
    applicantName: string;
    applicantPhone: string;
    reason: string;
    priorExperience: ExperienceAnswer;
  }): { ok: true } | { ok: false; error: string } {
    const result = submitAdoptionRequest(state, payload);
    if (!result.ok) {
      return { ok: false, error: result.error };
    }
    setState(result.data.state);
    return { ok: true };
  }

  const selectedAnimal = state.animals.find(
    (item) => item.id === selectedAnimalId
  );

  return (
    <main>
      <header>
        <h1>Animal Shelter</h1>
        <nav aria-label="Primary navigation">
          <button type="button" onClick={handleBackToCatalog}>
            Catalog
          </button>
        </nav>
      </header>

      {screen === "catalog" ? (
        <CatalogView
          animals={state.animals}
          speciesFilter={speciesFilter}
          ageGroupFilter={ageGroupFilter}
          onSpeciesChange={setSpeciesFilter}
          onAgeGroupChange={setAgeGroupFilter}
          onSelectAnimal={handleSelectAnimal}
        />
      ) : (
        <AnimalDetailsView
          animal={selectedAnimal}
          onBackToCatalog={handleBackToCatalog}
          onSubmitRequest={handleSubmitRequest}
        />
      )}
    </main>
  );
}

export default App;
