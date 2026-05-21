

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-sky-400 to-blue-500 text-white px-8 md:px-24 py-16">
      <div className="flex flex-col md:flex-row justify-between gap-16">
        
        <div className="max-w-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-white text-blue-500 flex items-center justify-center font-bold text-lg">
              T
            </div>

            <h1 className="text-3xl font-bold">Trafalgar</h1>
          </div>

          <p className="text-gray-100 leading-7 text-lg mb-8">
            Trafalgar provides progressive and affordable healthcare,
            accessible on mobile and online for everyone.
          </p>

          <p className="text-sm text-gray-200">
            © Trafalgar PTY LTD 2020. All rights reserved
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-14">
          
          <div>
            <h1 className="text-xl font-semibold mb-5">Company</h1>
            <p className="mb-3 hover:opacity-70 cursor-pointer">About</p>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Testimonials</p>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Find a doctor</p>
            <p className="hover:opacity-70 cursor-pointer">Apps</p>
          </div>

          <div>
            <h1 className="text-xl font-semibold mb-5">Region</h1>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Indonesia</p>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Singapore</p>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Hongkong</p>
            <p className="hover:opacity-70 cursor-pointer">Canada</p>
          </div>

          <div>
            <h1 className="text-xl font-semibold mb-5">Help</h1>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Help center</p>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Contact support</p>
            <p className="mb-3 hover:opacity-70 cursor-pointer">Instructions</p>
            <p className="hover:opacity-70 cursor-pointer">How it works</p>
          </div>

        </div>
      </div>
    </footer>
  );
}