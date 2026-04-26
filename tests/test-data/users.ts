import type { User } from '@pages/login-page';

export type { User };

export const USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  } satisfies User,
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  } satisfies User,
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  } satisfies User,
  performanceGlitch: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  } satisfies User,
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  } satisfies User,
} as const;

export const ERROR_MESSAGES = {
  lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
} as const;
