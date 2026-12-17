import type { CookieOptions, RequestHandler, Response } from "express";
import type { IAuthenticatedRequest, IRequest, IResponse } from "../../interfaces";

export const SESSION_COOKIE = "sessionId";

const cookieOptions: CookieOptions = {
  httpOnly: true, // illisible en JavaScript : protège du vol par XSS
  sameSite: "lax", // non envoyé par les POST/DELETE venant d'un autre site : protège du CSRF
  secure: process.env.NODE_ENV === "production", // HTTPS uniquement en production
};

function send(res: Response, { statusCode, body, session }: IResponse): void {
  if (session) {
    res.cookie(SESSION_COOKIE, session.id, { ...cookieOptions, expires: session.expiresAt });
  } else if (session === null) {
    res.clearCookie(SESSION_COOKIE, cookieOptions);
  }

  res.status(statusCode);
  if (body === undefined) {
    res.end();
  } else {
    res.json(body);
  }
}

/** Relie une route publique à une action de controller. */
export function handle(action: (req: IRequest) => Promise<IResponse>): RequestHandler {
  return async (req, res) => send(res, await action({ body: req.body }));
}

/** Même chose pour une route protégée, à placer après le middleware requireAuth. */
export function handleAuthenticated(
  action: (req: IAuthenticatedRequest) => Promise<IResponse>,
): RequestHandler {
  return async (req, res) => {
    const { user, session } = res.locals;
    send(res, await action({ body: req.body, user, session }));
  };
}
