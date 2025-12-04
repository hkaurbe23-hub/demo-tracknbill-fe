import React from 'react';
import AppShell from '../components/AppShell';

export default function PrivacyPolicyPage({ user, onLogout, navigate }) {
  return (
    <AppShell user={user} onLogout={onLogout} navigate={navigate}>
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
            <p className="text-gray-600">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
          </div>

          {/* Content */}
          <div className="space-y-6 text-gray-700">

            {/* 1. Introduction */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Introduction</h2>
              <p className="leading-relaxed">
                This Privacy Policy explains how TrackNBill ("we", "us", "our", or "Company") collects, uses, discloses, 
                and safeguards your information when you visit our platform, including any other media form, media channel, 
                mobile website, or mobile application related or connected thereto (collectively, the "Platform").
              </p>
            </section>

            {/* 2. Information We Collect */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Information We Collect</h2>
              <p className="leading-relaxed mb-3">We may collect information about you in a variety of ways. The information we may collect on the Platform includes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Personal Data:</strong> Name, email address, phone number, mailing address</li>
                <li><strong>Email Data:</strong> We access and process your Gmail emails to extract order information</li>
                <li><strong>Order Information:</strong> Train numbers, PNR, delivery dates, amounts</li>
                <li><strong>Authentication Data:</strong> Login credentials and authentication tokens</li>
                <li><strong>Usage Data:</strong> How you interact with the Platform</li>
                <li><strong>Device Data:</strong> Device type, browser, IP address, and operating system</li>
              </ul>
            </section>

            {/* 3. Use of Information */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Use of Information</h2>
              <p className="leading-relaxed mb-3">We may use information collected to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Process your orders and send related information</li>
                <li>Extract, parse, and display order data from your emails</li>
                <li>Send periodic emails regarding orders or other products</li>
                <li>Fulfill and manage purchases, orders, payments</li>
                <li>Generate a personal profile for customized experience</li>
                <li>Increase efficiency and operation of the Platform</li>
                <li>Monitor and analyze trends for security purposes</li>
                <li>Notify you of updates to the Platform</li>
              </ul>
            </section>

            {/* 4. Gmail Data & Email Access */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Gmail Data & Email Access</h2>
              <p className="leading-relaxed mb-3">
                Our Platform uses Gmail API to access your emails for extracting railway reservation and order information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We only access emails from designated senders</li>
                <li>We extract order-related data (train numbers, PNR, delivery dates)</li>
                <li>We do NOT access or store the full email content</li>
                <li>You can revoke our access anytime through Google Account settings</li>
                <li>We comply with Google's Gmail API policies</li>
                <li>We use encryption for data transmission</li>
              </ul>
            </section>

            {/* 5. Data Security */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Data Security</h2>
              <p className="leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information. 
                However, please be aware that no security measures are completely impenetrable.
              </p>
            </section>

            {/* 6. Data Retention */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Data Retention</h2>
              <p className="leading-relaxed">
                We retain your personal data only as long as necessary to provide our services. 
                You can request deletion of your data at any time by contacting us.
              </p>
            </section>

            {/* 7. Third-Party Disclosure */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Third-Party Disclosure</h2>
              <p className="leading-relaxed mb-3">We do not sell or rent your information. We may share only:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>With your explicit consent</li>
                <li>When required by law or legal process</li>
                <li>With service providers assisting our operations</li>
                <li>To prevent fraud, security issues, or technical problems</li>
              </ul>
            </section>

            {/* 8. Your Rights */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Your Rights</h2>
              <p className="leading-relaxed mb-3">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal data that we hold</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Withdraw consent for data processing</li>
                <li>Export your data in a portable format</li>
              </ul>
            </section>

            {/* 9. Contact Us */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Contact Us</h2>
              <p className="leading-relaxed mb-3">
                If you have questions or concerns about this Privacy Policy, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded">
                <p><strong>Email: </strong>no-reply@tracknbill.in</p>
                <p><strong>Phone: </strong>+919519293603</p>
              </div>
            </section>

            {/* 10. Changes to Policy */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Changes to This Privacy Policy</h2>
              <p className="leading-relaxed">
                We may update this Privacy Policy to reflect changes to our practices or for other operational reasons. 
                We will notify you of material changes by updating the date above.
              </p>
            </section>

            {/* 11. Regulatory Compliance */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">11. Regulatory Compliance</h2>
              <p className="leading-relaxed">
                Our privacy practices comply with applicable data protection regulations, including Indian and international privacy laws.
              </p>
            </section>

          </div>

          {/* Footer */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} TrackNBill. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
