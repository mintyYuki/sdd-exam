import { useState, type FormEvent } from "react";
import type { Animal, ExperienceAnswer } from "../types/shelter";
import { getAgeGroup } from "../store/shelterStore";

interface AnimalDetailsViewProps {
  animal: Animal | undefined;
  onBackToCatalog: () => void;
  onSubmitRequest: (payload: {
    animalId: string;
    applicantName: string;
    applicantPhone: string;
    reason: string;
    priorExperience: ExperienceAnswer;
  }) => { ok: true } | { ok: false; error: string };
}

export function AnimalDetailsView({
  animal,
  onBackToCatalog,
  onSubmitRequest,
}: AnimalDetailsViewProps) {
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [reason, setReason] = useState("");
  const [priorExperience, setPriorExperience] = useState<ExperienceAnswer>("no");
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!animal) {
    return (
      <section aria-label="Animal details">
        <p>Animal not found.</p>
        <button type="button" onClick={onBackToCatalog}>
          Back to catalog
        </button>
      </section>
    );
  }

  const isEligibleForRequest = animal.status === "available";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!animal) {
      return;
    }

    const result = onSubmitRequest({
      animalId: animal.id,
      applicantName,
      applicantPhone,
      reason,
      priorExperience,
    });

    if (!result.ok) {
      setSuccessMessage(null);
      setFeedbackError(result.error);
      return;
    }

    setFeedbackError(null);
    setSuccessMessage("Adoption request submitted.");
    setReason("");
  }

  return (
    <section aria-label="Animal details">
      <button type="button" onClick={onBackToCatalog}>
        Back to catalog
      </button>

      <h2>{animal.name}</h2>
      <img
        src={animal.photoUrl}
        alt={animal.name}
        width={300}
        height={200}
      />
      <div>Species: {animal.species}</div>
      <div>
        Age: {animal.ageYears} ({getAgeGroup(animal.ageYears)})
      </div>
      <div>Sex: {animal.sex}</div>
      <div>Status: {animal.status}</div>
      <p>{animal.description}</p>

      {!isEligibleForRequest ? (
        <p role="status">
          This animal is currently {animal.status}. New adoption requests are
          not available.
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <h3>Adoption Request Form</h3>

          <div>
            <label htmlFor="applicant-name">Full name</label>
            <input
              id="applicant-name"
              type="text"
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="applicant-phone">Phone number</label>
            <input
              id="applicant-phone"
              type="tel"
              value={applicantPhone}
              onChange={(e) => setApplicantPhone(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="prior-experience">Prior animal experience</label>
            <select
              id="prior-experience"
              value={priorExperience}
              onChange={(e) =>
                setPriorExperience(e.target.value as ExperienceAnswer)
              }
            >
              <option value="yes">yes</option>
              <option value="no">no</option>
            </select>
          </div>

          <div>
            <label htmlFor="adoption-reason">
              Why do you want to adopt? (min 30 characters)
            </label>
            <textarea
              id="adoption-reason"
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            />
            <div>Characters: {reason.trim().length} / 30</div>
          </div>

          {feedbackError ? <p role="alert">{feedbackError}</p> : null}
          {successMessage ? <p role="status">{successMessage}</p> : null}

          <button type="submit">Submit adoption request</button>
        </form>
      )}
    </section>
  );
}
