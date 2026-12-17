import animalsSeed from "../data/animals.json";
import type {
  AdoptionRequest,
  AgeGroup,
  Animal,
  ExperienceAnswer,
  Species,
} from "../types/shelter";

export interface ShelterState {
  animals: Animal[];
  requests: AdoptionRequest[];
  staffMode: boolean;
}

export interface CreateRequestInput {
  animalId: string;
  applicantName: string;
  applicantPhone: string;
  reason: string;
  priorExperience: ExperienceAnswer;
}

export type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

const STORAGE_KEY = "sdd_exam_variant4_shelter_state_v1";

export function getAgeGroup(ageYears: number): AgeGroup {
  if (ageYears < 1) {
    return "under_1_year";
  }
  if (ageYears <= 5) {
    return "1_to_5_years";
  }
  return "over_5_years";
}

export function createInitialState(): ShelterState {
  return {
    animals: (animalsSeed as Animal[]).map((item) => ({ ...item })),
    requests: [],
    staffMode: false,
  };
}

export function loadShelterState(): ShelterState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw) as Partial<ShelterState>;
    const animals = Array.isArray(parsed.animals)
      ? parsed.animals
      : createInitialState().animals;
    const requests = Array.isArray(parsed.requests) ? parsed.requests : [];
    const staffMode = Boolean(parsed.staffMode);
    return { animals, requests, staffMode };
  } catch {
    return createInitialState();
  }
}

export function saveShelterState(state: ShelterState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function filterAnimals(
  animals: Animal[],
  speciesFilter: Species | "all",
  ageGroupFilter: AgeGroup | "all"
): Animal[] {
  return animals.filter((animal) => {
    const matchesSpecies =
      speciesFilter === "all" || animal.species === speciesFilter;
    const matchesAge =
      ageGroupFilter === "all" || getAgeGroup(animal.ageYears) === ageGroupFilter;
    return matchesSpecies && matchesAge;
  });
}

export function submitAdoptionRequest(
  state: ShelterState,
  input: CreateRequestInput
): ActionResult<{ state: ShelterState; request: AdoptionRequest }> {
  const animal = state.animals.find((item) => item.id === input.animalId);
  if (!animal) {
    return { ok: false, error: "Animal not found." };
  }
  if (animal.status !== "available") {
    return {
      ok: false,
      error: "Adoption requests are allowed only for available animals.",
    };
  }

  const trimmedName = input.applicantName.trim();
  const trimmedPhone = input.applicantPhone.trim();
  const trimmedReason = input.reason.trim();

  if (!trimmedName) {
    return { ok: false, error: "Full name is required." };
  }
  if (!trimmedPhone) {
    return { ok: false, error: "Phone number is required." };
  }
  if (trimmedReason.length < 30) {
    return {
      ok: false,
      error: "Reason for adopting must be at least 30 characters.",
    };
  }
  if (input.priorExperience !== "yes" && input.priorExperience !== "no") {
    return { ok: false, error: "Prior experience must be yes or no." };
  }

  const newRequest: AdoptionRequest = {
    id: `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    animalId: animal.id,
    applicantName: trimmedName,
    applicantPhone: trimmedPhone,
    reason: trimmedReason,
    priorExperience: input.priorExperience,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  return {
    ok: true,
    data: {
      request: newRequest,
      state: {
        ...state,
        requests: [newRequest, ...state.requests],
      },
    },
  };
}

export function approveAdoptionRequest(
  state: ShelterState,
  requestId: string
): ActionResult<ShelterState> {
  const target = state.requests.find((req) => req.id === requestId);
  if (!target) {
    return { ok: false, error: "Adoption request not found." };
  }
  if (target.status !== "pending") {
    return {
      ok: false,
      error: "Only pending requests can be approved.",
    };
  }

  const animal = state.animals.find((item) => item.id === target.animalId);
  if (!animal || animal.status !== "available") {
    return {
      ok: false,
      error: "Request can be approved only when the animal is available.",
    };
  }

  const updatedRequests = state.requests.map((req) => {
    if (req.id === target.id) {
      return { ...req, status: "approved" as const };
    }
    if (req.animalId === target.animalId && req.status === "pending") {
      return { ...req, status: "rejected" as const };
    }
    return req;
  });

  const updatedAnimals = state.animals.map((item) =>
    item.id === target.animalId ? { ...item, status: "reserved" as const } : item
  );

  return {
    ok: true,
    data: {
      ...state,
      requests: updatedRequests,
      animals: updatedAnimals,
    },
  };
}

export function rejectAdoptionRequest(
  state: ShelterState,
  requestId: string
): ActionResult<ShelterState> {
  const target = state.requests.find((req) => req.id === requestId);
  if (!target) {
    return { ok: false, error: "Adoption request not found." };
  }
  if (target.status !== "pending") {
    return {
      ok: false,
      error: "Only pending requests can be rejected.",
    };
  }

  const updatedRequests = state.requests.map((req) =>
    req.id === target.id ? { ...req, status: "rejected" as const } : req
  );

  return {
    ok: true,
    data: {
      ...state,
      requests: updatedRequests,
    },
  };
}

export function revokeAdoptionApproval(
  state: ShelterState,
  requestId: string
): ActionResult<ShelterState> {
  const target = state.requests.find((req) => req.id === requestId);
  if (!target) {
    return { ok: false, error: "Adoption request not found." };
  }
  if (target.status !== "approved") {
    return {
      ok: false,
      error: "Only approved requests can have approval revoked.",
    };
  }

  const animal = state.animals.find((item) => item.id === target.animalId);
  if (!animal || animal.status !== "reserved") {
    return {
      ok: false,
      error: "Approval can be revoked only for a reserved animal.",
    };
  }

  const updatedRequests = state.requests.map((req) =>
    req.id === target.id ? { ...req, status: "rejected" as const } : req
  );

  const updatedAnimals = state.animals.map((item) =>
    item.id === target.animalId ? { ...item, status: "available" as const } : item
  );

  return {
    ok: true,
    data: {
      ...state,
      requests: updatedRequests,
      animals: updatedAnimals,
    },
  };
}

export function markAnimalAdopted(
  state: ShelterState,
  animalId: string
): ActionResult<ShelterState> {
  const animal = state.animals.find((item) => item.id === animalId);
  if (!animal) {
    return { ok: false, error: "Animal not found." };
  }
  if (animal.status !== "reserved") {
    return {
      ok: false,
      error: "Only a reserved animal can be marked as adopted.",
    };
  }

  const updatedAnimals = state.animals.map((item) =>
    item.id === animalId ? { ...item, status: "adopted" as const } : item
  );

  return {
    ok: true,
    data: {
      ...state,
      animals: updatedAnimals,
    },
  };
}
