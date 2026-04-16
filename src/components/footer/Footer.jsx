
import logo from "../../assets/images/freshcart-logo.svg";
export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800">
      <div className="max-w-screen-xl mx-auto px-4 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          <div className="flex justify-center md:justify-start">
           <img src={logo} alt="FreshCart Logo" className="w-32 object-contain"/>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-black">Links</h3>
            <ul className="space-y-2 text-sm">
              <li className="cursor-pointer hover:text-green-600">Home</li>
              <li className="cursor-pointer hover:text-green-600">Products</li>
              <li className="cursor-pointer hover:text-green-600">About Us</li>
              <li className="cursor-pointer hover:text-green-600">Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-black">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="cursor-pointer hover:text-green-600">FAQ</li>
              <li className="cursor-pointer hover:text-green-600">Privacy Policy</li>
              <li className="cursor-pointer hover:text-green-600">Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-black">Contact</h3>
            <p className="text-sm text-gray-600">📧 info@mystore.com</p>
            <p className="text-sm text-gray-600">📞 +20 100 000 0000</p>
          </div>

        </div>

        <div className="border-t border-gray-300 mt-8 pt-4 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} MyStore. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
