import { compare, hash } from "bcryptjs";

/**
 * Kebijakan kata sandi proyek: minimal 8, maksimal 72 (batas bcrypt).
 * NIST SP 800-63B: tolak yang terlalu pendek, izinkan panjang (passphrase), jangan
 * memaksa komposisi. Diperbarui dari kebijakan awal "maksimal 8" atas keputusan pemilik.
 */
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;

export const hashPassword = (password: string) => hash(password, 12);

export const verifyPassword = (password: string, passwordHash: string) =>
  compare(password, passwordHash);
