export async function fetchRegistrationOptions() {
  const response = await fetch("/api/public/registration-options");
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Unable to load schools and grades.");
  }
  return data;
}

export async function registerManualAccount(payload) {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Registration failed.");
  }
  return data;
}
