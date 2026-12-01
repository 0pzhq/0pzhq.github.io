// OZ-CLIENT-076: diagnostic detail only. Ring0 still owns transport recovery.
// No challenge nonce, credential, IP address or private key enters diagnostics.
export function admissionFailure076(response) {
  const status = Number(response?.status) || 0;
  const error = new Error(status === 403 ? "Server admission rejected this hosting origin" : `Admission service returned HTTP ${status}`);
  error.code = `ADMISSION_HTTP_${status}`;
  error.httpStatus = status;
  error.stage = "admission";
  return error;
}

export function transportFailure076(error, phase) {
  if (error?.updateRequired) return {message:"Update OZ to reconnect", code:"CLIENT_UPDATE_REQUIRED", stage:phase};
  const status = Number(error?.httpStatus) || 0;
  if (status) return {message:status === 403 ? "Server admission rejected this hosting origin" : `Admission service returned HTTP ${status}`, code:`ADMISSION_HTTP_${status}`, stage:"admission"};
  if (phase === "admission") {
    const message = String(error?.message || "");
    if (/timed out|timeout/i.test(message)) return {message:"Admission request timed out", code:"ADMISSION_TIMEOUT", stage:phase};
    if (/Local storage|indexedDB|database/i.test(message) || error?.name === "InvalidStateError") return {message:"Transport key storage unavailable", code:"ADMISSION_STORAGE", stage:phase};
    if (/Unexpected server response|Invalid server response/.test(message)) return {message:"Invalid admission response", code:"ADMISSION_RESPONSE", stage:phase};
    return {message:"Admission unavailable (network, TLS, CORS or origin policy)", code:"ADMISSION_UNAVAILABLE", stage:phase};
  }
  if (phase === "network-config") return {message:"Network configuration unavailable", code:"NETWORK_CONFIGURATION", stage:phase};
  return {message:"Unable to open MQTT transport", code:"MQTT_OPEN_FAILED", stage:phase || "mqtt-connect"};
}

/* OZ resource 076 */
