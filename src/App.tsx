import { useEffect, useState } from "react";
import type { AgeGroup, ExperienceAnswer, Species } from "./types/shelter";
import {
  approveAdoptionRequest,
  loadShelterState,
  markAnimalAdopted,
  rejectAdoptionRequest,
  revokeAdoptionApproval,
  saveShelterState,
  submitAdoptionRequest,
  type ShelterState,
} from "./store/shelterStore";
import { CatalogView } from "./components/CatalogView";
import { AnimalDetailsView } from "./components/AnimalDetailsView";
import { MyRequestsView } from "./components/MyRequestsView";
import { StaffModeView } from "./components/StaffModeView";

type ActiveScreen = "catalog" | "details" | "my_requests" | "staff";

export function App() {
  const [state, setState] = useState<ShelterState>(() => loadShelterState());
  const [screen, setScreen] = useState<ActiveScreen>("catalog");
  const [selectedAnimalId, setSelectedAnimalId] = useState<string | null>(null);
  const [speciesFilter, setSpeciesFilter] = useState<Species | "all">("all");
  const [ageGroupFilter, setAgeGroupFilter] = useState<AgeGroup | "all">("all");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    saveShelterState(state);
  }, [state]);

  function handleSelectAnimal(animalId: string) {
    setNotice(null);
    setSelectedAnimalId(animalId);
    setScreen("details");
  }

  function handleBackToCatalog() {
    setNotice(null);
    setScreen(state.staffMode ? "staff" : "catalog");
  }

  function handleOpenCatalog() {
    setNotice(null);
    setScreen("catalog");
  }

  function handleOpenMyRequests() {
    setNotice(null);
    setScreen("my_requests");
  }

  function handleToggleStaffMode() {
    setNotice(null);
    setState((prev) => {
      const nextStaffMode = !prev.staffMode;
      setScreen(nextStaffMode ? "staff" : "catalog");
      return { ...prev, staffMode: nextStaffMode };
    });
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
    setNotice("Request created with status pending.");
    return { ok: true };
  }

  function handleApprove(requestId: string) {
    const result = approveAdoptionRequest(state, requestId);
    if (!result.ok) {
      setNotice(result.error);
      return;
    }
    setState(result.data);
    setNotice("Request approved and animal status updated to reserved.");
  }

  function handleReject(requestId: string) {
    const result = rejectAdoptionRequest(state, requestId);
    if (!result.ok) {
      setNotice(result.error);
      return;
    }
    setState(result.data);
    setNotice("Request marked as rejected.");
  }

  function handleRevokeApproval(requestId: string) {
    const result = revokeAdoptionApproval(state, requestId);
    if (!result.ok) {
      setNotice(result.error);
      return;
    }
    setState(result.data);
    setNotice("Approval revoked; animal returned to available.");
  }

  function handleMarkAdopted(animalId: string) {
    const result = markAnimalAdopted(state, animalId);
    if (!result.ok) {
      setNotice(result.error);
      return;
    }
    setState(result.data);
    setNotice("Animal marked as adopted.");
  }

  const selectedAnimal = state.animals.find(
    (item) => item.id === selectedAnimalId
  );

  return (
    <main>
      <header>
        <h1>Animal Shelter</h1>
        <nav aria-label="Primary navigation">
          <button type="button" onClick={handleOpenCatalog}>
            Catalog
          </button>
          <button type="button" onClick={handleOpenMyRequests}>
            My requests ({state.requests.length})
          </button>
          <button
            type="button"
            aria-pressed={state.staffMode}
            onClick={handleToggleStaffMode}
          >
            {state.staffMode ? "Staff mode: ON" : "Staff mode: OFF"}
          </button>
        </nav>
      </header>

      {notice ? <p role="status">{notice}</p> : null}

      {screen === "staff" && state.staffMode ? (
        <StaffModeView
          animals={state.animals}
          requests={state.requests}
          onApprove={handleApprove}
          onReject={handleReject}
          onRevokeApproval={handleRevokeApproval}
          onMarkAdopted={handleMarkAdopted}
        />
      ) : screen === "my_requests" ? (
        <MyRequestsView requests={state.requests} animals={state.animals} />
      ) : screen === "details" ? (
        <AnimalDetailsView
          animal={selectedAnimal}
          onBackToCatalog={handleBackToCatalog}
          onSubmitRequest={handleSubmitRequest}
        />
      ) : (
        <CatalogView
          animals={state.animals}
          speciesFilter={speciesFilter}
          ageGroupFilter={ageGroupFilter}
          onSpeciesChange={setSpeciesFilter}
          onAgeGroupChange={setAgeGroupFilter}
          onSelectAnimal={handleSelectAnimal}
        />
      )}
    </main>
  );
}

export default App;
