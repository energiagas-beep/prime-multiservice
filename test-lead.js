const fetch = require('node-fetch');

async function testPrivati() {
  console.log("TEST: Invio Privati...");
  const payload = {
    type: "privati",
    firstName: "Test",
    lastName: "Utente",
    phone: "3331234567",
    email: "test@example.com",
    services: ["Energia e Gas", "Telefonia Fissa e Mobile"],
    message: "Questo è un test automatico di invio lead per privati (API Route).",
    privacyAccepted: true,
    pagePath: "/test-script",
    createdAt: new Date().toISOString(),
    userAgent: "node-fetch-script"
  };

  const res = await fetch('http://localhost:3000/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  
  const data = await res.json();
  console.log("Risultato Privati:", data);
}

async function testAziende() {
  console.log("\nTEST: Invio Aziende...");
  const payload = {
    type: "aziende",
    ragioneSociale: "Azienda Test Srl",
    partitaIva: "01234567890",
    phone: "021234567",
    email: "info@aziendatest.com",
    services: ["Consulenza Legale"],
    message: "Questo è un test automatico di invio lead per aziende (API Route).",
    privacyAccepted: true,
    pagePath: "/test-script",
    createdAt: new Date().toISOString(),
    userAgent: "node-fetch-script"
  };

  const res = await fetch('http://localhost:3000/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  
  const data = await res.json();
  console.log("Risultato Aziende:", data);
}

async function run() {
  try {
    await testPrivati();
    await testAziende();
  } catch (err) {
    console.error("Errore script:", err);
  }
}

run();
