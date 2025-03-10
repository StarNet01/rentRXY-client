/* eslint-disable no-unused-vars */
import axois, { AxiosInstance, AxiosResponse, AxiosRequestConfig } from "axios";

export type QueryResponse<T> = AxiosResponse<T>;

export default class HttpClient {
  // eslint-disable-next-line no-use-before-define
  private static instance: HttpClient;
  private baseURL!: string;
  private instance: AxiosInstance;

  private constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL as string;
    this.instance = axois.create({
      withCredentials: true,
      baseURL: this.baseURL,
    //  headers: {
    //    Authorization:
       //   "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3RlY2hibGVuZHN0dWRpby5jb20iLCJhdWQiOiJodHRwczovL3RlY2hibGVuZHN0dWRpby5jb20iLCJpYXQiOjE3NDE2MzcwOTEsImV4cCI6MTc0MTY0MDY5MSwidXNlcl9pZCI6IjEiLCJlbWFpbCI6ImNvbXBhbnlAZ21haWwuY29tIiwicm9sZSI6ImNvbXBhbnkifQ.LcKNZrFohTTYfwbkIPS5qcCi9igdMKGSjK8hd1AoQhM",
        //"Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3RlY2hibGVuZHN0dWRpby5jb20iLCJhdWQiOiJodHRwczovL3RlY2hibGVuZHN0dWRpby5jb20iLCJpYXQiOjE3NDEyOTgzNDcsImV4cCI6MTc0MTMwMTk0NywidXNlcl9pZCI6IjIiLCJlbWFpbCI6ImFkbWluQGdtYWlsLmNvbSIsInJvbGUiOiJhZG1pbiIsInJvbGVfaWQiOiIxIn0.G32qUxbEomyv4B3crk3wKjy-9mZXcez42D26KkJdKj0",
    //  },
    });

    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        const { response } = error;
        if (!response) return error;
        //  return this.HandleHttpError.handleError(response)
      }
    );
  }

  public static getInstance(): HttpClient {
    if (!HttpClient.instance) {
      HttpClient.instance = new HttpClient();
    }
    return HttpClient.instance;
  }

  setToken(token: string) {
    this.instance.defaults.headers.common.Authorization = `Bearer ${token}`;
  }

  setBaseUrl(baseUrl: string) {
    this.baseURL = baseUrl;
    this.instance.defaults.baseURL = baseUrl;
  }

  getBaseUrl() {
    return this.instance.defaults.baseURL;
  }

  get<T, R = AxiosResponse<T>>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<R> {
    return this.instance.get(endpoint, config);
  }

  post<T, B = any, R = AxiosResponse<T>>(
    endpoint: string,
    data?: B,
    config?: AxiosRequestConfig
  ): Promise<R> {
    return this.instance.post(endpoint, data, config);
  }

  put<T, B, R = AxiosResponse<T>>(
    endpoint: string,
    data?: B,
    config?: AxiosRequestConfig
  ): Promise<R> {
    return this.instance.put(endpoint, data, config);
  }

  patch<T, B = {}, R = AxiosResponse<T>>(
    endpoint: string,
    data?: B,
    config?: AxiosRequestConfig
  ): Promise<R> {
    return this.instance.patch(endpoint, data, config);
  }

  delete<T, R = AxiosResponse<T>>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<R> {
    return this.instance.delete(endpoint, config);
  }

  fetcher = async (url: string) => {
    try {
      const response = await this.get<any>(url);
      return response.data;
    } catch (error) {
      throw error;
    }
  };
}
