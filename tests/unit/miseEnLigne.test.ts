import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/prisma", () => ({ prisma: {} }));

describe("mise en ligne", () => {
  it("la promesse « sous le sapin » s'affiche du 1er novembre au 8 décembre seulement", async () => {
    const { avantNoel } = await import("@/lib/products");
    expect(avantNoel(new Date("2026-11-15T12:00:00Z"))).toBe(true);
    expect(avantNoel(new Date("2026-12-08T20:00:00Z"))).toBe(true);
    expect(avantNoel(new Date("2026-12-09T08:00:00Z"))).toBe(false);
    expect(avantNoel(new Date("2026-12-17T08:00:00Z"))).toBe(false);
    expect(avantNoel(new Date("2027-03-01T08:00:00Z"))).toBe(false);
  });

  it("administrateur : adresse de la liste ET confirmée (ou ancien compte à mot de passe)", async () => {
    process.env.ADMIN_EMAILS = "admin@exemple.fr";
    const { estAdmin } = await import("@/lib/rateLimit");
    const recent = new Date("2026-12-20T00:00:00Z");
    expect(estAdmin({ email: "admin@exemple.fr", emailVerified: null, createdAt: recent, passwordHash: "h" })).toBe(false);
    expect(estAdmin({ email: "admin@exemple.fr", emailVerified: recent, createdAt: recent, passwordHash: "h" })).toBe(true);
    expect(estAdmin({ email: "admin@exemple.fr", emailVerified: null, createdAt: new Date("2026-11-01T00:00:00Z"), passwordHash: "h" })).toBe(true);
    expect(estAdmin({ email: "admin@exemple.fr", emailVerified: null, createdAt: new Date("2026-11-01T00:00:00Z"), passwordHash: null })).toBe(false);
    expect(estAdmin({ email: "autre@exemple.fr", emailVerified: recent })).toBe(false);
    expect(estAdmin(null)).toBe(false);
  });

  it("pas de vente avec une clé réelle tant que l'identité légale est incomplète", async () => {
    const avant = { ...process.env };
    process.env.STRIPE_SECRET_KEY = "sk_live_x";
    delete process.env.VENTES_OUVERTES;
    for (const k of ["LEGAL_NOM", "LEGAL_SIREN", "LEGAL_ADRESSE", "LEGAL_MEDIATEUR"]) delete process.env[k];
    const { ventesOuvertes } = await import("@/lib/lancement");
    expect(ventesOuvertes()).toBe(false);
    Object.assign(process.env, { LEGAL_NOM: "N", LEGAL_SIREN: "1", LEGAL_ADRESSE: "A", LEGAL_MEDIATEUR: "M" });
    expect(ventesOuvertes()).toBe(true);
    process.env.STRIPE_SECRET_KEY = "sk_test_x";
    expect(ventesOuvertes()).toBe(false);
    process.env = avant;
  });
});
