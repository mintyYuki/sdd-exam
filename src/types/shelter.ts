export type Species = "cat" | "dog" | "other";

export type AgeGroup = "under_1_year" | "1_to_5_years" | "over_5_years";

export type AnimalStatus = "available" | "reserved" | "adopted";

export type RequestStatus = "pending" | "approved" | "rejected";

export type ExperienceAnswer = "yes" | "no";

export interface Animal {
  id: string;
  name: string;
  species: Species;
  ageYears: number;
  sex: "male" | "female";
  photoUrl: string;
  description: string;
  status: AnimalStatus;
}

export interface AdoptionRequest {
  id: string;
  animalId: string;
  applicantName: string;
  applicantPhone: string;
  reason: string;
  priorExperience: ExperienceAnswer;
  status: RequestStatus;
  createdAt: string;
}
