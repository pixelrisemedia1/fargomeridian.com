import React, { useState } from "react";
import { MapPin, Phone, Printer, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const COMPANY = "Fargo Meridian Pte. Ltd.";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you shortly.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Contact Us</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <p className="text-center text-gray-700 mb-10 text-lg">
          Contact us for any enquiry or quotations request and we will get back to you as soon as possible.
        </p>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-lg shrink-0">
              <MapPin className="w-5 h-5 text-[#E8712B]" />
            </div>
            <div>
              <h3 className="font-bold text-[#3a3a3a] mb-1">Address</h3>
              <p className="text-sm text-gray-600">463 Crawford Lane</p>
              <p className="text-sm text-gray-600">#02-11, Singapore 190463</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-lg shrink-0">
              <Phone className="w-5 h-5 text-[#E8712B]" />
            </div>
            <div>
              <h3 className="font-bold text-[#3a3a3a] mb-1">Phone</h3>
              <p className="text-sm text-gray-600">+65 8280 3971</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-lg shrink-0">
              <Printer className="w-5 h-5 text-[#E8712B]" />
            </div>
            <div>
              <h3 className="font-bold text-[#3a3a3a] mb-1">Fax</h3>
              <p className="text-sm text-gray-600">+65 8280 3971</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-lg shrink-0">
              <Mail className="w-5 h-5 text-[#E8712B]" />
            </div>
            <div>
              <h3 className="font-bold text-[#3a3a3a] mb-1">Mail</h3>
              <p className="text-sm text-gray-600">info@fargomeridian.com</p>
              <p className="text-sm text-gray-600">e.lerner@fargomeridian.com</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="grid md:grid-cols-2 gap-10">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=600&h=400&fit=crop"
            alt="Contact"
            className="w-full h-72 object-cover rounded-lg"
          />
          <div>
            <h2 className="text-2xl font-bold text-[#3a3a3a] mb-2">Get in touch</h2>
            <p className="text-gray-600 text-sm mb-6">
              Please fill out the form below for any enquiry you have or for quotation request.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-white"
                />
                <Input
                  placeholder="Your e-mail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-white"
                />
              </div>
              <Input
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="bg-white"
              />
              <Textarea
                placeholder="Message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="bg-white"
              />
              <Button type="submit" className="bg-[#E8712B] hover:bg-orange-700 text-white gap-2">
                <Send className="w-4 h-4" /> Send a Message
              </Button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-lg overflow-hidden shadow-md">
          <iframe
            title="Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7847!2d103.8563!3d1.3085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da19a7a0e5f8a3%3A0x1234567890abcdef!2s463+Crawford+Ln%2C+Singapore+190463!5e0!3m2!1sen!2ssg!4v1234567890"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}