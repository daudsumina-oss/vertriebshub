// ============================================================
// APPWRITE KONFIGURATION – VertriebsHub
// ============================================================
// ANLEITUNG: Ersetze die Platzhalter unten mit deinen echten
// IDs aus dem Appwrite Console (cloud.appwrite.io)
// ============================================================

const client = new Appwrite.Client();

client
  .setEndpoint('https://cloud.appwrite.io/v1')       // Appwrite API Endpoint
  .setProject('DEINE_PROJECT_ID');                    // ← Hier deine Project ID eintragen

const account  = new Appwrite.Account(client);
const databases = new Appwrite.Databases(client);

// ──── Datenbank & Collection IDs ────
// Diese IDs findest du im Appwrite Console unter "Databases"
const DATABASE_ID             = 'vertriebshub';           // ← Database ID
const COLLECTION_VERTRIEBLER  = 'vertriebler';            // ← Collection ID: Vertriebler
const COLLECTION_BEWERBUNGEN  = 'bewerbungen';            // ← Collection ID: Bewerbungen
