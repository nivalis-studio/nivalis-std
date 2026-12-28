/** HTTP status codes by name. */
export const httpStatus = {
  ok: 200,
  created: 201,
  accepted: 202,
  noContent: 204,
  resetContent: 205,
  partialContent: 206,
  multiStatus: 207,
  alreadyReported: 208,
  imUsed: 226,
  badRequest: 400,
  unauthorized: 401,
  paymentRequired: 402,
  forbidden: 403,
  notFound: 404,
  methodNotAllowed: 405,
  notAcceptable: 406,
  proxyAuthenticationRequired: 407,
  requestTimeout: 408,
  conflict: 409,
  gone: 410,
  lengthRequired: 411,
  preconditionFailed: 412,
  payloadTooLarge: 413,
  uriTooLong: 414,
  unsupportedMediaType: 415,
  rangeNotSatisfiable: 416,
  expectationFailed: 417,
  imATeapot: 418,
  misdirectedRequest: 421,
  unprocessableEntity: 422,
  locked: 423,
  failedDependency: 424,
  tooEarly: 425,
  upgradeRequired: 426,
  preconditionRequired: 428,
  tooManyRequests: 429,
  requestHeaderFieldsTooLarge: 431,
  unavailableForLegalReasons: 451,
  internalServerError: 500,
  notImplemented: 501,
  badGateway: 502,
  serviceUnavailable: 503,
  gatewayTimeout: 504,
  httpVersionNotSupported: 505,
  variantAlsoNegotiates: 506,
  insufficientStorage: 507,
  loopDetected: 508,
  notExtended: 510,
  networkAuthenticationRequired: 511,
} as const;

type Success<Status> = Status extends number
  ? `${Status}` extends `2${string}`
    ? Status
    : never
  : never;

export type HttpStatus = (typeof httpStatus)[keyof typeof httpStatus];
export type HttpStatusOk = Success<HttpStatus>;
export type HttpStatusError = Exclude<HttpStatus, HttpStatusOk>;

const isKnown = (status: number): boolean =>
  Object.values<number>(httpStatus).includes(status);

/** Whether `status` is a known 2xx code. */
export const isHttpStatusOk = (status: number): status is HttpStatusOk =>
  status < 300 && isKnown(status);

/** Whether `status` is a known 4xx or 5xx code. */
export const isHttpStatusError = (status: number): status is HttpStatusError =>
  status >= 400 && isKnown(status);
