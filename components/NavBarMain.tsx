import  Link  from 'next/link'

export default function NavBarMain() {
  return (
    <div className="flex justify-center gap-4 bg-gray-800 text-white">
      <Link href="/">Home</Link>
      <Link href="/product">Product</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
    </div>
  )
}

 