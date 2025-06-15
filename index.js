const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { google } = require("googleapis");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Configuración de Google Auth
const auth = new google.auth.GoogleAuth({
  credentials: {
    type: "service_account",
    project_id: "tech-media-438002",
    private_key_id: "95d08fdc1f457d5c0ea9860eafdafd11314040d2",
    private_key: `-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQCkKSIeP1Cq1M2w\nCq0ckfxbecs0XwsGYawAEx0haj4LORDMPqBccjGw88wZq9ZWWa/jY2wOhr77WpXy\ncrtHy/znrxMKjQbzkdlq1Pxq4CZbnq84iXJb9xpA3wIuhp85RWSqhuNnHDgoa3yk\nkmbDEOZOAmMGC4ROT6fUBJlRL4pHxPrbuv+0wZl6/c+dJO2tkMzx8uYF5SWpmhX9\ng5b533QdbecTzH6xITmg0ziWvy++SpGXnz33/dw0BpPmz5omj7oNK1U7+ZlHF/jZ\nLDuKuS6YvGj0BhmL3bDyzlcETG7Q9/DGjzUf9qKOw38to1CUqFSa1Y+5nZmrQx/A\nGbeOyJ+ZAgMBAAECggEACkKcZGvUZsL7cp7uNDCPJ2gAun6cvaq94XjQW6nsZA7u\nZPeelfyYrLzGI04dTMMZBlMs2ikTl3nxUIiZejqujUwA2opXNoLFhiL2/laRay1L\nOhNEI6mZeVe+5wnIup+C09IvtR57R5J1RUN1uwgrvtExH3v5ilv56ztY2k1IfSUB\nz2aT7slkjhmd3WnxdgxfzSCVW+qGavo0kc/5N2/q1ZzfZjB/q8eT/9yZHZ3CM2+E\nhsr3QdZeYEot1VV8Q38csmj22goYOYZJ9aSir6e9iyxu/jYqRHAH6c/5CPhGJmgE\nVa1pVWUPy187mNsWzmtOZWrRiDNNSd5RIzaWn7nZ0QKBgQDco8G/ZhUojCQhgoZl\njjpcm4gDi7/jXPmFlFPZ99FnrDcaKl8lXCJOMTklbAMowxDaJ1KhEwzkg7G2CNvw\n/J5Y59Gh8AFcXatLrSUhzk6tZZg8P6kVB6Zesa32D5aJq8RsmsR5GPtZBRJvAp18\nUXrHOIltbSXgq7jpSzw5wk2uUQKBgQC+eDKKhkLMSkA33Q4VQF7QraQMP9ORl/gA\n+gXq3yAt9Hh2NRxkMnU0C/9KvN7lomDpvPAi0QscEYM5iQc5cxrLuin1e2S51oqb\nMUGKAuMhE0TJyNBT8/OtKuxfzaNBX5hjhvAVj2HltYhI+yk5ZEF+LtcaBjrtpmc4\nol2FZ2QiyQKBgEgjFi5wvswx/YIjPbOoa7Zpd2/JWiSI+l/NHhkup/1gVeetIMyD\nMggkmc19Yg8Kr9DTeHWHV/jCgfDFNru0rETfDjAG2zsKuP2WD4TdAeY5SCuymKJy\njNd6+ihv8kTyrtbfRwtcupjhSqSW00yZCy5lcrEfNXoeSuejnH4549HxAoGAXpmI\nULDaYGjIeHZ8ViXAcdisT8ErrXZTIPkNE1h6vRhc9CjwzvsYpx8GTvJ7qoX5qF3E\nzyYQZIJ2MI9UXT5EIsd1q4z7vClIckgGiytf77+IPMhWYDwb3PgiqnqSCRgXsecF\nO1AZiWOeKtFD6lNXC/rrrutFPV+WiNRrqqRtYbECgYAcqaza4Alp01Ve/TgKZ+9i\na4XUETr+YRtnjv3lTcMfGomU5H/czzZG1jwmI0wpVqEJcBt1fNq7hDhADTeoxAJp\nUeWyalFRISb0EeMJp3ZblssFQyo6oXFJS7SPVIC0Pa62XgsTEDvBMEfq6I9mjBDA\nmSyJa8ng5fWPpJ6Nf7TxSw==\n-----END PRIVATE KEY-----\n`,
    client_email: "sheetsservice@tech-media-438002.iam.gserviceaccount.com",
    client_id: "104919253957063280311",
    auth_uri: "https://accounts.google.com/o/oauth2/auth",
    token_uri: "https://oauth2.googleapis.com/token",
    auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
    client_x509_cert_url: "https://www.googleapis.com/robot/v1/metadata/x509/sheetsservice%40tech-media-438002.iam.gserviceaccount.com",
    universe_domain: "googleapis.com"
  },
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

// 📋 ID de la hoja y nombre de la hoja
const SPREADSHEET_ID = "1KW7pSpQyRbQUcevPoBwYtr9IOaxZIPcCwTuSazeOcac";
const SHEET_NAME = "conferencitas";

// ✅ Función para registrar datos
async function registrarEnSheet(valuesArray) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAME}!A:K`, // Asegurate de que haya columnas suficientes
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [valuesArray],
    },
  });
}

// 📥 Ruta POST para registrar
app.post("/api/registrar", async (req, res) => {
  try {
    const {
      childName,
      childAge,
      parentName,
      parentEmail,
      parentPhone,
      emergencyContact,
      emergencyPhone,
      allergies,
      specialNeeds,
    } = req.body;
console.log( childName,
      childAge,
      parentName,
      parentEmail,
      parentPhone,
      emergencyContact,
      emergencyPhone,
      allergies,
      specialNeeds,)
    await registrarEnSheet([
      childName,
      childAge,
      parentName,
      parentEmail,
      parentPhone,
      emergencyContact,
      emergencyPhone,
      allergies,
      specialNeeds,
      new Date().toLocaleString(), // Fecha
    ]);

    res.status(200).send({ message: "Guardado correctamente" });
  } catch (error) {
    console.error("Error al guardar:", error);
    res.status(500).send({ error: "Error interno del servidor" });
  }
});

// 🚀 Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
