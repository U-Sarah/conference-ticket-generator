"use client";
// import React from "react";
import Image from "next/image";
import Logo from "@/componentss/Logo"
import Main from "@/componentss/Main";

const page = () => {
  return (
    <div className='min-h-screen bg-[url("/images/background-mobile.png")] md:bg-[url("/images/background-desktop.png")] bg-cover bg-center overflow-hidden bg-no-repeat'>
      <section className="relative flex justify-between">
        <div>
          <Image
            src="/images/pattern-circle.svg"
            alt="circle"
            width={200}
            height={200}
            className=" absolute md:px-5 -top-12 md:-top-15 w-full max-xl:w-[100px] md:w-[200px]"
          />
        </div>
        <div>
          <Image
            src="/images/pattern-lines.svg"
            alt="lines"
            width={500}
            height={500}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-full max-xl:w-4xl"
          />
        </div>
        <div>
          <Image
            src="/images/pattern-squiggly-line-top.svg"
            alt="pattern"
            width={200}
            height={200}
            className="absolute top-0 right-0 py-10 md:py-15 w-full max-xl:w-[150px] md:w-[300px]"
          />
        </div>
      </section>
      {/* <section className="relative ">
        <div>
          <Image
            src="/images/pattern-squiggly-line-bottom-desktop.svg"
            alt="desktop-line"
            width={500}
            height={500}
            className="absolute top-[400px]"
              
          />
        </div>
      </section> */}

      <Logo />
      <Main />
    </div>
  );
};

export default page;
