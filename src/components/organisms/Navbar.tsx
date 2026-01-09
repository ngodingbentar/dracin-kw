import Link from "next/link";
import { Search, Globe, Download, BookOpen, Menu } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { cn } from "@/lib/utils";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        {/* Mobile Menu Button - visible on small screens */}
        <Button variant="ghost" size="icon" className="mr-2 md:hidden text-gray-400">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>

        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="hidden font-bold sm:inline-block text-xl text-white">
            Dracin KW
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-6 text-sm font-medium mr-6">
          <Link href="/" className="text-white hover:text-red-500 transition-colors">
            Beranda
          </Link>
          <Link href="/search" className="text-gray-400 hover:text-white transition-colors">
            Serial Drama
          </Link>
          <Link href="#" className="text-gray-400 hover:text-white transition-colors">
            Unduh
          </Link>
          <Link href="#" className="text-gray-400 hover:text-white transition-colors">
            Blog
          </Link>
        </div>

        <div className="flex-1 max-w-md ml-auto md:ml-0">
          <form action="/search">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                name="query"
                type="search"
                placeholder="Pencarian"
                className="pl-9 bg-gray-800 border-transparent focus:bg-gray-700 transition-colors"
                autoComplete="off"
              />
            </div>
          </form>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
            <Globe className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
            <Download className="h-5 w-5" />
          </Button>
          <Button className="hidden sm:inline-flex bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white border-0">
            Login
          </Button>
        </div>
      </div>
    </nav>
  );
}
