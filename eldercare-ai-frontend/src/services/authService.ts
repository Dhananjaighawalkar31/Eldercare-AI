export interface LoginInput {
  email: string;
  password: string;
}

export interface RegistrationInput {
  name: string;
  email: string;
  password: string;
}

export class AuthenticationUnavailableError extends Error {
  constructor() {
    super('Account access is not connected yet. The current backend does not provide sign-in or registration endpoints.');
    this.name = 'AuthenticationUnavailableError';
  }
}

// This service is the future integration boundary. It deliberately does not
// create a local session or call an endpoint that the backend does not expose.
export async function login(_input: LoginInput): Promise<never> {
  throw new AuthenticationUnavailableError();
}

export async function register(_input: RegistrationInput): Promise<never> {
  throw new AuthenticationUnavailableError();
}

export async function requestPasswordReset(_email: string): Promise<never> {
  throw new AuthenticationUnavailableError();
}
