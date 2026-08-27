import Link from "next/link"

const Navbar = () => (
  <nav className="mb-4 w-full bg-gray-100 py-4">
    <div className="mx-auto w-4/5">
      <Link href="/" className="text-2xl font-semibold">Athena</Link>
    </div>
  </nav>
)

export default Navbar
