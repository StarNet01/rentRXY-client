"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface SetUrlParamOptions {
  replace?: boolean;
}

const useUrlParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  /**
   * تنظیم یک پارامتر URL
   */
  const setUrlParam = useCallback(
    (key: string, value: string | null, options: SetUrlParamOptions = {}) => {
      const params = new URLSearchParams(searchParams?.toString());

      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }

      const url = `${pathname}?${params.toString()}`;

      if (options.replace) {
        router.replace(url);
      } else {
        router.push(url);
      }
    },
    [pathname, router, searchParams]
  );

  /**
   * تنظیم چندین پارامتر URL به صورت همزمان
   */
  const setUrlParams = useCallback(
    (
      params: Record<string, string | null>,
      options: SetUrlParamOptions = {}
    ) => {
      const urlParams = new URLSearchParams(searchParams?.toString());

      Object.entries(params).forEach(([key, value]) => {
        if (value === null || value === "") {
          urlParams.delete(key);
        } else {
          urlParams.set(key, value);
        }
      });

      const url = `${pathname}?${urlParams.toString()}`;

      if (options.replace) {
        router.replace(url);
      } else {
        router.push(url);
      }
    },
    [pathname, router, searchParams]
  );

  /**
   * دریافت یک پارامتر URL
   */
  const getUrlParam = useCallback(
    (key: string) => {
      return searchParams?.get(key) || null;
    },
    [searchParams]
  );

  /**
   * دریافت همه پارامترهای URL به صورت آبجکت
   */
  const getAllUrlParams = useCallback(() => {
    const params: Record<string, string> = {};
    searchParams?.forEach((value, key) => {
      params[key] = value;
    });
    return params;
  }, [searchParams]);

  /**
   * حذف یک پارامتر URL
   */
  const removeUrlParam = useCallback(
    (key: string, options: SetUrlParamOptions = {}) => {
      const params = new URLSearchParams(searchParams?.toString());
      params.delete(key);

      const url = `${pathname}?${params.toString()}`;

      if (options.replace) {
        router.replace(url);
      } else {
        router.push(url);
      }
    },
    [pathname, router, searchParams]
  );

  /**
   * حذف همه پارامترهای URL
   */
  const clearUrlParams = useCallback(
    (options: SetUrlParamOptions = {}) => {
      if (options.replace) {
        router.replace(pathname);
      } else {
        router.push(pathname);
      }
    },
    [pathname, router]
  );

  return {
    setUrlParam,
    setUrlParams,
    getUrlParam,
    getAllUrlParams,
    removeUrlParam,
    clearUrlParams,
  };
};

export default useUrlParams;
