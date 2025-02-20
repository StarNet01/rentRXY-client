/* eslint-disable no-unused-vars */
import { AxiosResponse } from 'axios'
import IHandleHttpError from '../../interfaces/IHandleHttpError'

enum StatusCode {
  Unauthorized = 401,
  Forbidden = 403,
  TooManyRequests = 429,
  InternalServerError = 500
}

export default abstract class ClientHandleHttpError
implements IHandleHttpError {
  handleError (error: AxiosResponse) {
    switch (error.status) {
      case StatusCode.InternalServerError: {
        return this.InternalServerError(error)
      }
      case StatusCode.Forbidden: {
        return this.Forbidden(error)
      }
      case StatusCode.Unauthorized: {
        return this.Unauthorized(error)
      }
      case StatusCode.TooManyRequests: {
        return this.TooManyRequests(error)
      }
    }

    return Promise.reject(error)
  }

  Unauthorized (error: AxiosResponse) {
    return error
  }

  Forbidden (error: AxiosResponse) {
    return error
  }

  TooManyRequests (error: AxiosResponse) {
    return error
  }

  InternalServerError (error: AxiosResponse) {
    return Promise.reject(error)
  }
}
