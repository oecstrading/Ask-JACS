import * as admin from "firebase-admin";
import type { Request, Response } from "express";

export interface AuthenticatedUser {
  uid: string;
  email?: string;
  name?: string;
}

export class HttpError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: Record<string, unknown>;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: Record<string, unknown>
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function requireAuth(req: Request): Promise<AuthenticatedUser> {
  const authHeader = req.headers.authorization || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    throw new HttpError(
      401,
      "unauthenticated",
      "Sign in with your AskFordy account to use this feature."
    );
  }

  try {
    const decoded = await admin.auth().verifyIdToken(match[1]);
    return {
      uid: decoded.uid,
      email: decoded.email,
      name: decoded.name,
    };
  } catch {
    throw new HttpError(
      401,
      "invalid_token",
      "Your session has expired. Please sign in again."
    );
  }
}

export function sendError(res: Response, err: unknown): void {
  if (err instanceof HttpError) {
    res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details ? { details: err.details } : {}),
      },
    });
    return;
  }

  console.error("Unhandled Cloud Function error:", err);
  res.status(500).json({
    error: {
      code: "internal_error",
      message: "An unexpected server error occurred. Please try again shortly.",
    },
  });
}
