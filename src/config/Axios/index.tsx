import { AxiosResponse } from 'axios';
import axiosInstance from './axiosInstance';

const handleResponse = (
  response: AxiosResponse<any, any>,
  dispatch: any,
  resolve: {
    (value: unknown): void;
    (value: unknown): void;
    (value: unknown): void;
    (arg0: { type: string; data: any }): any;
  },
) => {
  const returnValue = {
    type: 'success',
    data: response.data,
  };

  return resolve(returnValue);
};

const handleError = (error: any, dispatch: any, reject: any) => {
  if (error.response) {
    const status: any = error.response.status;
    const dataError: any = error.response.data;
    switch (status) {
      case 400:
        return reject(dataError);
      case 401:
        // dispatch(setAccessToken(""));
        // dispatch(setBearer(""));
        // AsyncStorage.clear();
        return reject(error);
      case 403:
        return reject(error);
      case 404:
        return reject(dataError);
      case 500:
        return reject(error);
      default:
        return reject(dataError);
    }
  } else if (error.request) {
    return reject(error);
  } else {
    return reject(error);
  }
};

export const callOnGet = (url: string): any => {
  return async (dispatch: any, getState: any) => {
    const state: any = getState();
    return new Promise((resolve, reject) => {
      axiosInstance
        .get(url, {
          headers: {
            Authorization: state?.user?.accessToken
              ? `Bearer ${state.user.accessToken}`
              : undefined,
          },
        })
        .then(response => {
          return handleResponse(response, dispatch, resolve);
        })
        .catch(error => {
          return handleError(error, dispatch, reject);
        });
    });
  };
};

export const callOnPost = (url: string, data: any): any => {
  return async (dispatch: any, getState: any) => {
    const state: any = getState();

    const isFormData =
      typeof FormData !== 'undefined' && data instanceof FormData;

    return new Promise((resolve, reject) => {
      axiosInstance
        .post(url, data, {
          headers: {
            Authorization: `Bearer ${state?.user?.accessToken}`,
            ...(isFormData
              ? { 'Content-Type': 'multipart/form-data' }
              : { 'Content-Type': 'application/json' }),
          },
        })
        .then(function (response) {
          return handleResponse(response, dispatch, resolve);
        })
        .catch(async function (error) {
          return handleError(error, dispatch, reject);
        });
    });
  };
};

export const callOnPut = (url: string, data: any): any => {
  return async (dispatch: any, getState: any) => {
    const state: any = getState();

    const isFormData =
      typeof FormData !== 'undefined' && data instanceof FormData;

    return new Promise((resolve, reject) => {
      axiosInstance
        .put(url, data, {
          headers: {
            Authorization: `Bearer ${state?.user?.accessToken}`,
            ...(isFormData
              ? { 'Content-Type': 'multipart/form-data' }
              : { 'Content-Type': 'application/json' }),
          },
        })
        .then(function (response) {
          return handleResponse(response, dispatch, resolve);
        })
        .catch(async function (error) {
          return handleError(error, dispatch, reject);
        });
    });
  };
};

export const callOnPostWithParams = (url: string, params: any): any => {
  return async (dispatch: any, getState: any) => {
    const state: any = getState();
    return new Promise((resolve, reject) => {
      axiosInstance
        .post(url, params, {
          headers: {
            Authorization: `Bearer ${state?.user?.accessToken}`,
          },
        })
        .then(function (response) {
          return handleResponse(response, dispatch, resolve);
        })
        .catch(async function (error) {
          return handleError(error, dispatch, reject);
        });
    });
  };
};

export const callOnDelete = (url: string, body?: any): any => {
  return async (dispatch: any, getState: any) => {
    const state: any = getState();
    return new Promise((resolve, reject) => {
      axiosInstance
        .delete(url, {
          data: body,
          headers: {
            Authorization:
              state?.user?.accessToken && 'Bearer' + state?.user?.accessToken,
          },
        })
        .then(response => {
          return handleResponse(response, dispatch, resolve);
        })
        .catch(error => {
          return handleError(error, dispatch, reject);
        });
    });
  };
};
