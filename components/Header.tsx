import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


const Header = ({children}:{children:React.ReactNode}) => {
  return (
    <div >
      <Link href={"/"} className='md:flex-1'>
      <Image
        src=""
        alt='Logo with name'
        width={120}
        height={32}
        className='hidden md:block'
        // src="/assets/icons/logo.svg"
      />
      </Link>
      <Link href={"/"} className='md:flex-1'>
      <Image
        src=""
        alt='Logo without name'
        width={120}
        height={32}
        className='mr-2 md:hidden'
        // src="/assets/icons/logo-icon.svg"
      />
      </Link>
      {children}
    </div>
  )
}

export default Header
