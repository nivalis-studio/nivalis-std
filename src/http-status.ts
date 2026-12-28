const success = {
  ok: 200,
  created: 201,
  accepted: 202,
  noContent: 204,
  resetContent: 205,
  partialContent: 206,
  multiStatus: 207,
  alreadyReported: 208,
  imUsed: 226,
} as const;

const error = {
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

export const httpStatus = { ...success, ...error } as const;

export type HttpStatusOk = (typeof success)[keyof typeof success];
export type HttpStatusError = (typeof error)[keyof typeof error];
export type HttpStatus = HttpStatusOk | HttpStatusError;

/** Whether `status` is one of the 2xx codes in `httpStatus`. */
export const isHttpStatusOk = (status: number): status is HttpStatusOk =>
  Object.values<number>(success).includes(status);

/** Whether `status` is one of the 4xx or 5xx codes in `httpStatus`. */
export const isHttpStatusError = (status: number): status is HttpStatusError =>
  Object.values<number>(error).includes(status);
