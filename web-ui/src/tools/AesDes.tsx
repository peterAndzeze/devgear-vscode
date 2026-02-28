import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

type Mode = "AES-CBC" | "AES-GCM";
type KeySize = 128 | 192 | 256;

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/\s/g, "");
  if (clean.length % 2 !== 0) throw new Error("Invalid hex length");
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(clean.substr(i * 2, 2), 16);
  }
  return bytes;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function parseKeyOrIv(input: string, expectedBytes: number): Uint8Array {
  const trimmed = input.trim();
  if (!trimmed) throw new Error("Key/IV is required");
  if (/^[0-9a-fA-F\s]+$/.test(trimmed)) {
    const bytes = hexToBytes(trimmed);
    if (bytes.length !== expectedBytes) throw new Error(`Expected ${expectedBytes} bytes (${expectedBytes * 2} hex chars)`);
    return bytes;
  }
  const encoder = new TextEncoder();
  const encoded = encoder.encode(trimmed);
  if (encoded.length !== expectedBytes) throw new Error(`Expected ${expectedBytes} bytes`);
  return encoded;
}

async function encryptAes(
  mode: Mode,
  keySize: KeySize,
  plaintext: string,
  keyHex: string,
  ivHex: string
): Promise<string> {
  const keyBytes = keySize / 8;
  const ivBytes = mode === "AES-CBC" ? 16 : 12;
  const key = parseKeyOrIv(keyHex, keyBytes);
  const iv = parseKeyOrIv(ivHex, ivBytes);

  const keyBuf = key.buffer.slice(key.byteOffset, key.byteOffset + key.byteLength) as ArrayBuffer;
  const ivBuf = iv.buffer.slice(iv.byteOffset, iv.byteOffset + iv.byteLength) as ArrayBuffer;

  const cryptoKey = await window.crypto.subtle.importKey(
    "raw",
    keyBuf,
    { name: mode, length: keySize },
    false,
    ["encrypt"]
  );

  const encoder = new TextEncoder();
  const data = encoder.encode(plaintext);

  const algo: AesCbcParams | AesGcmParams =
    mode === "AES-CBC"
      ? { name: "AES-CBC", iv: ivBuf }
      : { name: "AES-GCM", iv: ivBuf, tagLength: 128 };

  const cipher = await window.crypto.subtle.encrypt(algo, cryptoKey, data);
  return bytesToHex(new Uint8Array(cipher));
}

async function decryptAes(
  mode: Mode,
  keySize: KeySize,
  cipherHex: string,
  keyHex: string,
  ivHex: string
): Promise<string> {
  const keyBytes = keySize / 8;
  const ivBytes = mode === "AES-CBC" ? 16 : 12;
  const key = parseKeyOrIv(keyHex, keyBytes);
  const iv = parseKeyOrIv(ivHex, ivBytes);

  const cipher = hexToBytes(cipherHex);

  const keyBuf = key.buffer.slice(key.byteOffset, key.byteOffset + key.byteLength) as ArrayBuffer;
  const cryptoKey = await window.crypto.subtle.importKey(
    "raw",
    keyBuf,
    { name: mode, length: keySize },
    false,
    ["decrypt"]
  );

  const ivBuf = iv.buffer.slice(iv.byteOffset, iv.byteOffset + iv.byteLength) as ArrayBuffer;
  const algo: AesCbcParams | AesGcmParams =
    mode === "AES-CBC"
      ? { name: "AES-CBC", iv: ivBuf }
      : { name: "AES-GCM", iv: ivBuf, tagLength: 128 };

  const cipherBuf = cipher.buffer.slice(cipher.byteOffset, cipher.byteOffset + cipher.byteLength) as ArrayBuffer;
  const decrypted = await window.crypto.subtle.decrypt(algo, cryptoKey, cipherBuf);
  return new TextDecoder().decode(decrypted);
}

export function AesDes() {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>("AES-CBC");
  const [keySize, setKeySize] = useState<KeySize>(256);
  const [plaintext, setPlaintext] = useState("");
  const [key, setKey] = useState("");
  const [iv, setIv] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const keyBytes = keySize / 8;
  const ivBytes = mode === "AES-CBC" ? 16 : 12;

  const handleEncrypt = async () => {
    setError(null);
    setOutput("");
    if (!plaintext.trim() || !key.trim() || !iv.trim()) {
      setError(t("aesDes.errorPlaintextRequired"));
      return;
    }
    setLoading(true);
    try {
      const result = await encryptAes(mode, keySize, plaintext, key, iv);
      setOutput(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("aesDes.errorEncryptFailed"));
    } finally {
      setLoading(false);
    }
  };

  const handleDecrypt = async () => {
    setError(null);
    setOutput("");
    if (!plaintext.trim() || !key.trim() || !iv.trim()) {
      setError(t("aesDes.errorCiphertextRequired"));
      return;
    }
    setLoading(true);
    try {
      const result = await decryptAes(mode, keySize, plaintext, key, iv);
      setOutput(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("aesDes.errorDecryptFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("aesDes.title")}</h2>
        <p>{t("aesDes.description")}</p>
      </div>
      <div className="card col">
        <div className="row">
          <div className="col">
            <label className="label">{t("aesDes.mode")}</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as Mode)}
              style={{ width: "100%" }}
            >
              <option value="AES-CBC">AES-CBC</option>
              <option value="AES-GCM">AES-GCM</option>
            </select>
          </div>
          <div className="col">
            <label className="label">{t("aesDes.keyLength")}</label>
            <select
              value={keySize}
              onChange={(e) => setKeySize(Number(e.target.value) as KeySize)}
              style={{ width: "100%" }}
            >
              <option value={128}>128</option>
              <option value={192}>192</option>
              <option value={256}>256</option>
            </select>
          </div>
        </div>
        <label className="label">{t("aesDes.plaintextLabel")}</label>
        <textarea
          value={plaintext}
          onChange={(e) => setPlaintext(e.target.value)}
          placeholder={t("aesDes.plaintextPlaceholder")}
          style={{ fontFamily: "var(--mono)", minHeight: 100 }}
        />
        <label className="label">{t("aesDes.keyLabel")}{keyBytes} {t("aesDes.bytes")} = {keyBytes * 2} {t("aesDes.hexChars")})</label>
        <input
          type="text"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder={`${keyBytes * 2} ${t("aesDes.hexCharsPlaceholder")}`}
          style={{ fontFamily: "var(--mono)" }}
        />
        <label className="label">{t("aesDes.ivLabel")}{ivBytes} {t("aesDes.bytes")} = {ivBytes * 2} {t("aesDes.hexChars")})</label>
        <input
          type="text"
          value={iv}
          onChange={(e) => setIv(e.target.value)}
          placeholder={`${ivBytes * 2} ${t("aesDes.hexCharsPlaceholder")}`}
          style={{ fontFamily: "var(--mono)" }}
        />
        <div className="row" style={{ gap: 8 }}>
          <button
            className="btn-primary"
            onClick={handleEncrypt}
            disabled={loading}
          >
            {t("aesDes.encrypt")}
          </button>
          <button
            className="btn-primary"
            onClick={handleDecrypt}
            disabled={loading}
          >
            {t("aesDes.decrypt")}
          </button>
        </div>
      </div>
      {error && (
        <div className="card" style={{ color: "var(--error)" }}>
          {error}
        </div>
      )}
      {output && (
        <div className="card col">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
            <label className="label" style={{ marginBottom: 0 }}>{t("common.output")}</label>
            <button
              className="btn-secondary btn-small"
              onClick={() => copyToClipboard(output)}
            >
              {t("common.copy")}
            </button>
          </div>
          <textarea
            readOnly
            value={output}
            style={{ fontFamily: "var(--mono)", minHeight: 80 }}
          />
        </div>
      )}
    </div>
  );
}
