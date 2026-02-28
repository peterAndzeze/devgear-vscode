import { useState } from "react";
import { copyToClipboard } from "../bridge";
import { useI18n } from "../i18n";

type AlgoId = "RSA-2048" | "RSA-4096" | "ECDSA-P256" | "ECDSA-P384";

function arrayBufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToPem(base64: string, label: string): string {
  const lines: string[] = [];
  for (let i = 0; i < base64.length; i += 64) {
    lines.push(base64.slice(i, i + 64));
  }
  return `-----BEGIN ${label}-----\n${lines.join("\n")}\n-----END ${label}-----`;
}

async function generateKeyPair(algo: AlgoId): Promise<{ publicPem: string; privatePem: string }> {
  if (algo.startsWith("RSA")) {
    const modulusLength = algo === "RSA-2048" ? 2048 : 4096;
    const { publicKey, privateKey } = await window.crypto.subtle.generateKey(
      {
        name: "RSASSA-PKCS1-v1_5",
        modulusLength,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true,
      ["sign", "verify"]
    );

    const pubBuf = await window.crypto.subtle.exportKey("spki", publicKey);
    const privBuf = await window.crypto.subtle.exportKey("pkcs8", privateKey);

    return {
      publicPem: base64ToPem(arrayBufferToBase64(pubBuf), "PUBLIC KEY"),
      privatePem: base64ToPem(arrayBufferToBase64(privBuf), "PRIVATE KEY"),
    };
  }

  const curve = algo === "ECDSA-P256" ? "P-256" : "P-384";
  const { publicKey, privateKey } = await window.crypto.subtle.generateKey(
    {
      name: "ECDSA",
      namedCurve: curve,
    },
    true,
    ["sign", "verify"]
  );

  const pubBuf = await window.crypto.subtle.exportKey("spki", publicKey);
  const privBuf = await window.crypto.subtle.exportKey("pkcs8", privateKey);

  return {
    publicPem: base64ToPem(arrayBufferToBase64(pubBuf), "PUBLIC KEY"),
    privatePem: base64ToPem(arrayBufferToBase64(privBuf), "PRIVATE KEY"),
  };
}

const ALGOS: { id: AlgoId; name: string }[] = [
  { id: "RSA-2048", name: "RSA-2048" },
  { id: "RSA-4096", name: "RSA-4096" },
  { id: "ECDSA-P256", name: "ECDSA-P256" },
  { id: "ECDSA-P384", name: "ECDSA-P384" },
];

export function KeyPairGen() {
  const { t } = useI18n();
  const [algo, setAlgo] = useState<AlgoId>("RSA-2048");
  const [publicKey, setPublicKey] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setError(null);
    setPublicKey("");
    setPrivateKey("");
    setLoading(true);
    try {
      const { publicPem, privatePem } = await generateKeyPair(algo);
      setPublicKey(publicPem);
      setPrivateKey(privatePem);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("keyPairGen.errorFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col">
      <div className="tool-header">
        <h2>{t("keyPairGen.title")}</h2>
        <p>{t("keyPairGen.description")}</p>
      </div>
      <div className="card col">
        <label className="label">{t("keyPairGen.algorithmLabel")}</label>
        <select
          value={algo}
          onChange={(e) => setAlgo(e.target.value as AlgoId)}
          style={{ width: "100%" }}
        >
          {ALGOS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <button
          className="btn-primary"
          onClick={handleGenerate}
          disabled={loading}
          style={{ alignSelf: "flex-start" }}
        >
          {t("common.generate")}
        </button>
      </div>
      {error && (
        <div className="card" style={{ color: "var(--error)" }}>
          {error}
        </div>
      )}
      {publicKey && (
        <div className="card col">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
            <label className="label" style={{ marginBottom: 0 }}>{t("keyPairGen.publicKey")}</label>
            <button
              className="btn-secondary btn-small"
              onClick={() => copyToClipboard(publicKey)}
            >
              {t("common.copy")}
            </button>
          </div>
          <textarea
            readOnly
            value={publicKey}
            style={{ fontFamily: "var(--mono)", fontSize: 11, minHeight: 100 }}
          />
        </div>
      )}
      {privateKey && (
        <div className="card col">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
            <label className="label" style={{ marginBottom: 0 }}>{t("keyPairGen.privateKey")}</label>
            <button
              className="btn-secondary btn-small"
              onClick={() => copyToClipboard(privateKey)}
            >
              {t("common.copy")}
            </button>
          </div>
          <textarea
            readOnly
            value={privateKey}
            style={{ fontFamily: "var(--mono)", fontSize: 11, minHeight: 160 }}
          />
        </div>
      )}
    </div>
  );
}
