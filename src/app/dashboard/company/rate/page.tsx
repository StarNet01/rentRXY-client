import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { Divider } from "@mui/material";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <DashboardLayout panelType="company">
        <div className="flex gap-2 items-center">
          <h1 className="font-bold text-2xl">4.8</h1>
          <svg
            className="w-6 h-6 text-[#E4BF41]"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              fillRule="evenodd"
              d="M13 4.024v-.005c0-.053.002-.353-.217-.632a1.013 1.013 0 0 0-1.176-.315c-.192.076-.315.193-.35.225-.052.05-.094.1-.122.134a4.358 4.358 0 0 0-.31.457c-.207.343-.484.84-.773 1.375a168.719 168.719 0 0 0-1.606 3.074h-.002l-4.599.367c-1.775.14-2.495 2.339-1.143 3.488L6.17 15.14l-1.06 4.406c-.412 1.72 1.472 3.078 2.992 2.157l3.94-2.388c.592-.359.958-.996.958-1.692v-13.6Zm-2.002 0v.025-.025Z"
              clipRule="evenodd"
            />
          </svg>
          <span>25 Review</span>
        </div>
        <div>
          <ReviewItem />
          <ReviewItem />
          <ReviewItem />
          <ReviewItem />
          <ReviewItem />
          <ReviewItem />
        </div>
      </DashboardLayout>
    </div>
  );
};

export default page;

const ReviewItem = () => {
  return (
    <>
      <div className="flex xl:gap-20 lg:gap-10 md:gap-15 items-center justify-between mb-8">
        <div>
          <div className="flex gap-2 items-end mb-3">
            <Image
              src="/car/test1.jpg"
              alt="img"
              width={102}
              height={87}
              className="rounded-lg"
            />
            <h3 className="text-[24px] font-bold">Mercedes Benz AMG G63</h3>
            <h3>2024</h3>
          </div>
          <Divider />
          <div className="flex gap-2 items-center mt-3">
            <div>
              <Image
                src="/testprof.jpg"
                alt="img"
                width={48}
                height={48}
                className="rounded-full mb-2"
              />
              <span>Eda test</span>

              <div className="flex items-center mt-3">
                <svg
                  className="w-4 h-4 text-yellow-300 ms-1"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                </svg>
                <svg
                  className="w-4 h-4 text-yellow-300 ms-1"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                </svg>
                <svg
                  className="w-4 h-4 text-yellow-300 ms-1"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                </svg>
                <svg
                  className="w-4 h-4 text-yellow-300 ms-1"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                </svg>
                <svg
                  className="w-4 h-4 ms-1 text-gray-300 dark:text-gray-500"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                </svg>
              </div>
            </div>
            <p>
              Lorem ipsum dolor sit amet ich koy consectetur. Scelerisque urna
              velai sit dolor fringilla volutpat lectusian amet. Integer sed
              pretium odiom a lectus at malesuada sed eget Lorem ipsum dolor sit
              amet ich koy consectetur. Scelerisque urna velai sit dolor
              fringilla volutpat lectusian amet....Read more
            </p>
          </div>
        </div>
        <div className="xl:min-w-[500px] md:min-w-[300px] min-w-[200px]">
          <div>
            <dl>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Value for price
              </dt>
              <dd className="flex items-center mb-3">
                <div className="w-full bg-[#D9D9D9] rounded-lg h-2.5 me-2">
                  <div
                    className="bg-[#79F6A7] h-2.5 rounded-lg"
                    style={{ width: "88%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  8.8
                </span>
              </dd>
            </dl>
            <dl>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Easy to find
              </dt>
              <dd className="flex items-center mb-3">
                <div className="w-full bg-[#D9D9D9] rounded-lg h-2.5 me-2">
                  <div
                    className="bg-[#79F6A7] h-2.5 rounded-lg"
                    style={{ width: "88%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  8.9
                </span>
              </dd>
            </dl>
            <dl>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Car cleanliness
              </dt>
              <dd className="flex items-center mb-3">
                <div className="w-full bg-[#D9D9D9] rounded-lg h-2.5 me-2">
                  <div
                    className="bg-[#79F6A7] h-2.5 rounded-lg"
                    style={{ width: "88%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  8.8
                </span>
              </dd>
            </dl>
            <dl>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Helpfulness
              </dt>
              <dd className="flex items-center">
                <div className="w-full bg-[#D9D9D9] rounded-lg h-2.5 me-2">
                  <div
                    className="bg-[#79F6A7] h-2.5 rounded-lg"
                    style={{ width: "88%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  5.4
                </span>
              </dd>
            </dl>
            <dl>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Car condition
              </dt>
              <dd className="flex items-center">
                <div className="w-full bg-[#D9D9D9] rounded-lg h-2.5 me-2">
                  <div
                    className="bg-[#79F6A7] h-2.5 rounded-lg"
                    style={{ width: "88%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  5.4
                </span>
              </dd>
            </dl>
            <dl>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Quick Response
              </dt>
              <dd className="flex items-center">
                <div className="w-full bg-[#D9D9D9] rounded-lg h-2.5 me-2">
                  <div
                    className="bg-[#79F6A7] h-2.5 rounded-lg"
                    style={{ width: "88%" }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  5.4
                </span>
              </dd>
            </dl>
          </div>
        </div>
      </div>
      <Divider sx={{ mb: 5 }} />
    </>
  );
};
