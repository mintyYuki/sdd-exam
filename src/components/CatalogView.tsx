import type { AgeGroup, Animal, Species } from "../types/shelter";
import { filterAnimals, getAgeGroup } from "../store/shelterStore";

interface CatalogViewProps {
  animals: Animal[];
  speciesFilter: Species | "all";
  ageGroupFilter: AgeGroup | "all";
  onSpeciesChange: (value: Species | "all") => void;
  onAgeGroupChange: (value: AgeGroup | "all") => void;
  onSelectAnimal: (animalId: string) => void;
}

export function CatalogView({
  animals,
  speciesFilter,
  ageGroupFilter,
  onSpeciesChange,
  onAgeGroupChange,
  onSelectAnimal,
}: CatalogViewProps) {
  const visibleAnimals = filterAnimals(animals, speciesFilter, ageGroupFilter);

  return (
    <section aria-label="Animal catalog">
      <h2>Animal Catalog</h2>

      <div>
        <label htmlFor="species-filter">Species</label>
        <select
          id="species-filter"
          value={speciesFilter}
          onChange={(e) => onSpeciesChange(e.target.value as Species | "all")}
        >
          <option value="all">All species</option>
          <option value="cat">cat</option>
          <option value="dog">dog</option>
          <option value="other">other</option>
        </select>

        <label htmlFor="age-filter">Age group</label>
        <select
          id="age-filter"
          value={ageGroupFilter}
          onChange={(e) =>
            onAgeGroupChange(e.target.value as AgeGroup | "all")
          }
        >
          <option value="all">All ages</option>
          <option value="under_1_year">under_1_year</option>
          <option value="1_to_5_years">1_to_5_years</option>
          <option value="over_5_years">over_5_years</option>
        </select>
      </div>

      {visibleAnimals.length === 0 ? (
        <p>No animals match the selected filters.</p>
      ) : (
        <ul>
          {visibleAnimals.map((animal) => (
            <li key={animal.id}>
              <img
                src={animal.photoUrl}
                alt={animal.name}
                width={200}
                height={133}
              />
              <div>
                <strong>{animal.name}</strong>
              </div>
              <div>Species: {animal.species}</div>
              <div>
                Age: {animal.ageYears} ({getAgeGroup(animal.ageYears)})
              </div>
              <div>Sex: {animal.sex}</div>
              <div>Status: {animal.status}</div>
              <p>{animal.description}</p>
              <button type="button" onClick={() => onSelectAnimal(animal.id)}>
                View details
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
