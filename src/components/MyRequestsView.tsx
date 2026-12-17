import type { AdoptionRequest, Animal } from "../types/shelter";

interface MyRequestsViewProps {
  requests: AdoptionRequest[];
  animals: Animal[];
}

export function MyRequestsView({ requests, animals }: MyRequestsViewProps) {
  const animalById = new Map(animals.map((animal) => [animal.id, animal]));

  return (
    <section aria-label="My adoption requests">
      <h2>My Adoption Requests</h2>

      {requests.length === 0 ? (
        <p>No adoption requests submitted yet.</p>
      ) : (
        <ul>
          {requests.map((req) => {
            const animal = animalById.get(req.animalId);
            return (
              <li key={req.id}>
                <div>
                  <strong>{animal ? animal.name : req.animalId}</strong>
                  {animal ? ` (${animal.species})` : ""}
                </div>
                <div>Status: {req.status}</div>
                <div>
                  Applicant: {req.applicantName} ({req.applicantPhone})
                </div>
                <div>Prior experience: {req.priorExperience}</div>
                <p>Reason: {req.reason}</p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
