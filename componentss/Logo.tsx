"use client"
import Image from "next/image"

const Logo = () => {
  return (
    <section className='py-10 md:py-5 justify-center items-center flex flex-col relative'>
      <Image src="/images/logo-full.svg" alt="logo" width={200} height={200}/>
    </section>
  )
}

export default Logo
