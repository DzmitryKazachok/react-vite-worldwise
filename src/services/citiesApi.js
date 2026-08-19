const API_URL = "http://localhost:8000";
const STORAGE_KEY = "pintheworld.cities";

const useLocalStorage = import.meta.env.PROD;

function readCities() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    throw new Error("Failed to read cities from local storage");
  }
}

function writeCities(cities) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
}

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (response.status === 204) return null;

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function getCities() {
  if (useLocalStorage) return readCities();
  return request("/cities");
}

export async function getCity(id) {
  if (useLocalStorage) {
    const city = readCities().find((item) => String(item.id) === String(id));
    if (!city) throw new Error("City not found");
    return city;
  }

  return request(`/cities/${id}`);
}

export async function createCity(newCity) {
  if (useLocalStorage) {
    const city = { ...newCity, id: crypto.randomUUID() };
    writeCities([...readCities(), city]);
    return city;
  }

  return request("/cities/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCity),
  });
}

export async function deleteCity(id) {
  if (useLocalStorage) {
    writeCities(
      readCities().filter((city) => String(city.id) !== String(id)),
    );
    return;
  }

  await request(`/cities/${id}`, { method: "DELETE" });
}
