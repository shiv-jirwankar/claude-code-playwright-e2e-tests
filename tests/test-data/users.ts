export interface User {
  username: string;
  password: string;
}

export const USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  } as User,
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  } as User,
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  } as User,
  performanceGlitch: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  } as User,
} as const;

export const ERROR_MESSAGES = {
  lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
} as const;
