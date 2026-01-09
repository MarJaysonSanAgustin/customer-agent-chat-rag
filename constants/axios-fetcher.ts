import axios, { AxiosResponse } from "axios";

export const api = axios.create({});

export const axiosFetcher = (url: string) =>
  api.get(`${url}`).then((res: AxiosResponse) => res.data);
