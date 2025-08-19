import { Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
  <div className="w-full mx-auto px-2 sm:px-4 lg:px-8 py-8">
        {/* Main Logo */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            <span className="text-red-600">SHARLET</span>
            <br />
            <span className="text-xs font-normal tracking-wider">PRIME JEWELLERY</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Customer Service</h3>
            <div className="space-y-2 text-gray-600">
              <p>USA: +1 224 202 3948 (Text Message Only)</p>
              <p>INDIA: +91 903 728 0073</p>
              <p>Connect WhatsApp: +91 903 728 0073</p>
              <div className="flex items-center space-x-1">
                <Mail className="h-3 w-3" />
                <span>mail: sharletprime@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Registered Address */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Registered Address</h3>
            <div className="space-y-1 text-gray-600">
              <p>INDIA: Shubha, Cottage,</p>
              <p>Puthiyakavu,</p>
              <p>Puthiyakavu, P.O,</p>
              <p>Thrissur, Kerala,</p>
              <p>Pin code 680553</p>
              <br />
              <p>USA: 2450 Northfield Ave,</p>
              <p>Washington IL 61571</p>
            </div>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Information</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  About Sharlet Prime
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Cancellation & Refund
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Track Your Order
                </a>
              </li>
            </ul>
          </div>

          {/* Our Support */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-800">Our Support</h3>
            <div className="space-y-3 text-gray-600">
              <div>
                <p className="mb-1">Our Transactions Handling</p>
                <div className="flex space-x-2">
                  <img src="/visa-logo.png" alt="Visa" className="h-5" />
                  <img src="/mastercard-logo.png" alt="Mastercard" className="h-5" />
                </div>
              </div>
              <div>
                <p className="mb-1">Our Safe & Secure Payment</p>
                <div className="flex space-x-2">
                  <img src="/paypal-logo.png" alt="PayPal" className="h-5" />
                  <img src="/razorpay-logo.png" alt="Razorpay" className="h-5" />
                </div>
              </div>
              <p>24hr Transfer only (USA)</p>
              <div>
                <p className="mb-1">Our delivery partners are</p>
                <div className="flex space-x-2">
                  <img src="/fedex-logo.png" alt="FedEx" className="h-5" />
                  <img src="/dhl-logo.png" alt="DHL" className="h-5" />
                  <img src="/ups-logo.png" alt="UPS" className="h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-6 pt-4 text-center">
          <p className="text-xs text-gray-500">2021 - 2024 © Sharlet Prime Made in U.S.A</p>
        </div>
      </div>
    </footer>
  )
}
