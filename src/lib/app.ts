// frontend/src/lib/api.ts
const BASE_URL = "http://127.0.0.1:8000";

export async function fetchCandidates() {
  const response = await fetch(`${BASE_URL}/api/candidates`);
  if (!response.ok) throw new Error("Failed to fetch candidates");
  return response.json();
}

export async function addCandidate(candidateData: any) {
  const response = await fetch(`${BASE_URL}/api/candidates`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(candidateData),
  });
  if (!response.ok) throw new Error("Failed to add candidate");
  return response.json();
}
