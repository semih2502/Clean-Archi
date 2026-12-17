export class ValidationError extends Error {
  constructor(readonly details: { field: string; message: string }[]) {
    super("Données invalides");
  }
}

export class EmailAlreadyUsedError extends Error {
  constructor() {
    super("Cet email est déjà utilisé");
  }
}

export class InvalidCredentialsError extends Error {
  constructor() {
    // Même message que l'email existe ou non, pour ne pas révéler les comptes.
    super("Email ou mot de passe incorrect");
  }
}

export class UnauthenticatedError extends Error {
  constructor() {
    super("Vous devez être connecté");
  }
}
