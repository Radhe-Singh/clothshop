import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1 - Brand Info */}
        <div>
          <h2 className="text-xl font-bold text-red-500">Makeover Me</h2>
          <p className="text-gray-600 mt-2">
            Transform yourself with our premium beauty and wellness services.
            Experience the ultimate makeover journey with expert professionals
            dedicated to bringing out your best self.
          </p>

          {/* Contact Info */}
          <div className="mt-4 text-gray-600 text-sm space-y-1">
            <p>📞 +977-9876543210</p>
            <p>✉️ hello@makeoverme.com</p>
            <p>📍 Lakeside, Pokhara, Nepal</p>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-3 mt-4 text-gray-600">
            <a href="#" className="hover:text-red-500">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-red-500">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-red-500">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-red-500">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Services</a></li>
            <li><a href="#">Book Appointment</a></li>
            <li><a href="#">Gift Cards</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>

        {/* Column 3 - Customer Service */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Customer Service</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Booking Policy</a></li>
            <li><a href="#">Cancellation</a></li>
            <li><a href="#">Support Center</a></li>
          </ul>
        </div>

        {/* Column 4 - Service Areas */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Service Areas</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>Pokhara</li>
            <li>Kathmandu</li>
            <li>Chitwan</li>
            <li>Butwal</li>
          </ul>

          <h3 className="font-semibold text-gray-800 mt-4 mb-3">Legal</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">Cookie Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 border-t pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Makeover Me. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
