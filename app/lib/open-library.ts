// Open Library API client settings.
//
// Open Library asks clients to send an identifying User-Agent. Set
// OPEN_LIBRARY_CONTACT (for example, a contact email) in the server
// environment so the header includes a way to reach the app's maintainer.
// Browsers do not let scripts set User-Agent, so call this from server code
// (Server Components, Route Handlers, or Server Actions) only.

const APP_NAME = "OneThousandBooks";
const APP_VERSION = "0.1.0";
const OPEN_LIBRARY_BASE_URL = "https://openlibrary.org";

const contact = process.env.OPEN_LIBRARY_CONTACT?.trim();

export const OPEN_LIBRARY_USER_AGENT = contact
  ? `${APP_NAME}/${APP_VERSION} (${contact})`
  : `${APP_NAME}/${APP_VERSION}`;

export function openLibraryFetch(path: string): Promise<Response> {
  return fetch(new URL(path, OPEN_LIBRARY_BASE_URL), {
    headers: {
      Accept: "application/json",
      "User-Agent": OPEN_LIBRARY_USER_AGENT,
    },
  });
}
