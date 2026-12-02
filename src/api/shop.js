const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3333";

export function imageUrl(path) {
  return new URL(path, apiUrl).href;
}

export async function request(path, data) {
  const options = data ? {
    method: "POST",
    body: new URLSearchParams(data),
  } : undefined;
  const response = await fetch(`${apiUrl.replace(/\/$/, "")}${path}`, options);

  if (!response.ok) {
    throw new Error("The server could not process the request.");
  }

  const result = await response.json();
  if (result.status === "ERR") {
    throw new Error(result.message);
  }
  return result;
}
