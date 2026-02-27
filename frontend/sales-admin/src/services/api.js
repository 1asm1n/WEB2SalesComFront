const BASE_URL = "http://localhost:8080";
const JSON_HEADERS = { "Content-Type": "application/json" };

const readBody = async (response) => {
    const text = await response.text();
    return text;
};

const parseJsonMaybe = (text) => {
    // pode  vir JSON ou vazio (ou algum texto simples)
    if (!text) return null;
    return JSON.parse(text);
};

const handleResponse = async (response) => {
    const text = await readBody(response);

    if (response.ok) {
        return parseJsonMaybe(text);
    }

    throw new Error(`HTTP ${response.status} - ${text || response.statusText}`);
};

const request = async (path, options) => {
    const response = await fetch(`${BASE_URL}${path}`, options);
    return handleResponse(response);
};

export const listEvents = async () => request("/events");

export const createEvent = async (event) =>
    request("/events", {
        method: "POST",
        headers: JSON_HEADERS,
        body: JSON.stringify(event),
    });

export const listSales = async () => request("/sales");

export const createSale = async (sale) =>
    request("/sales", {
        method: "POST",
        headers: JSON_HEADERS,
        body: JSON.stringify(sale),
    });

export const updateSale = async (id, sale) =>
    request(`/sales/${id}`, {
        method: "PUT",
        headers: JSON_HEADERS,
        body: JSON.stringify(sale),
    });