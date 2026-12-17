import type { AdoptionRequest, Animal } from "../types/shelter";

interface StaffModeViewProps {
  animals: Animal[];
  requests: AdoptionRequest[];
  onApprove: (requestId: string) => void;
  onReject: (requestId: string) => void;
  onRevokeApproval: (requestId: string) => void;
  onMarkAdopted: (animalId: string) => void;
}

export function StaffModeView({
  animals,
  requests,
  onApprove,
  onReject,
  onRevokeApproval,
  onMarkAdopted,
}: StaffModeViewProps) {
  const animalById = new Map(animals.map((animal) => [animal.id, animal]));

  return (
    <section aria-label="Staff mode">
      <h2>Staff Mode</h2>

      <section aria-label="Adoption requests management">
        <h3>Adoption Requests</h3>
        {requests.length === 0 ? (
          <p>No adoption requests to review.</p>
        ) : (
          <ul>
            {requests.map((req) => {
              const animal = animalById.get(req.animalId);
              const canApprove =
                req.status === "pending" && animal?.status === "available";
              const canReject = req.status === "pending";
              const canRevoke =
                req.status === "approved" && animal?.status === "reserved";

              return (
                <li key={req.id}>
                  <div>
                    <strong>{animal ? animal.name : req.animalId}</strong> —
                    Request status: <span>{req.status}</span>
                    {animal ? ` (Animal status: ${animal.status})` : ""}
                  </div>
                  <div>
                    Applicant: {req.applicantName} ({req.applicantPhone}) |
                    Experience: {req.priorExperience}
                  </div>
                  <p>Reason: {req.reason}</p>
                  <div>
                    {canApprove ? (
                      <button
                        type="button"
                        onClick={() => onApprove(req.id)}
                      >
                        Approve
                      </button>
                    ) : null}
                    {canReject ? (
                      <button
                        type="button"
                        onClick={() => onReject(req.id)}
                      >
                        Reject
                      </button>
                    ) : null}
                    {canRevoke ? (
                      <button
                        type="button"
                        onClick={() => onRevokeApproval(req.id)}
                      >
                        Revoke approval
                      </button>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-label="Animal statuses management">
        <h3>Animal Statuses</h3>
        <ul>
          {animals.map((animal) => (
            <li key={animal.id}>
              <strong>{animal.name}</strong> ({animal.species}) — Status:{" "}
              <span>{animal.status}</span>
              {animal.status === "reserved" ? (
                <button
                  type="button"
                  onClick={() => onMarkAdopted(animal.id)}
                >
                  Mark adopted
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
