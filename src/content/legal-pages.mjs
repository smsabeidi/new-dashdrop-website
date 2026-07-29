export const legalNavigation = [
  ['Ride terms', 'RideTerms.html', 'ride-terms'],
  ['Package terms', 'PackageTerms.html', 'package-terms'],
  ['Privacy', 'Privacy.html', 'privacy'],
  ['Delete account', 'DeleteAccount.html', 'delete-account'],
  ['Community guidelines', 'CommunityGuidelines.html', 'community-guidelines'],
  ['Accessibility', 'Accessibility.html', 'accessibility'],
  ['Complaints', 'Complaints.html', 'complaints'],
  ['Driver terms', 'DriverTerms.html', 'driver-terms'],
  ['Company information', 'CompanyInformation.html', 'company-information'],
  ['Claim corrections', 'ClaimCorrections.html', 'claim-corrections']
];

const termsPdf = 'https://www.dashdrop.ke/assets/docms/terms-and-conditions.pdf';
const privacyPdf = 'https://www.dashdrop.ke/assets/docms/privacy-policy.pdf';

export const legalPages = [
  {
    slug: 'RideTerms',
    key: 'ride-terms',
    title: 'Ride Terms | DashDrop',
    description: 'Current legal status of passenger ride terms for the DashDrop platform in Kenya.',
    eyebrow: 'Legal',
    heading: 'Ride Terms',
    effective: 'Status: Passenger ride terms are not yet published',
    lead: 'DashDrop’s currently published Terms & Conditions govern delivery services. They do not provide the contract terms required for passenger rides.',
    notice: {
      title: 'Important service notice',
      text: 'This page is a status notice, not a passenger-transport agreement. Passenger rides should not be launched or accepted through the platform until service-specific terms have been approved, published and presented for acceptance in the app.'
    },
    source: {
      href: termsPdf,
      label: 'Read the current Terms & Conditions PDF'
    },
    sections: [
      {
        id: 'current-position',
        title: '1. Current legal position',
        html: `
          <p>The Terms & Conditions published by DashDrop Ventures are effective from 24 April 2026. They describe DashDrop as a logistics management platform that connects customers requesting item collection and delivery with independent drivers and riders who perform delivery services.</p>
          <p>Those terms expressly state that DashDrop is not a carrier and does not itself provide delivery or transportation services. Their customer, driver, payment, protection, liability and dispute provisions are written for package delivery. They do not define passenger ride services, passenger safety duties, ride fares, cleaning charges, accessibility obligations for passenger transport or the allocation of responsibility between passengers and transport service providers.</p>
        `
      },
      {
        id: 'before-launch',
        title: '2. What must be published before passenger rides launch',
        html: `
          <p>A service-specific passenger agreement should identify the legal entity operating the platform, explain the platform’s relationship with independent transport providers, and state when a ride contract is formed. It should also address:</p>
          <ul>
            <li>customer and passenger eligibility;</li>
            <li>driver, vehicle, licence and insurance requirements;</li>
            <li>fare estimates, payment methods, cancellation and other charges;</li>
            <li>pickup, waiting, conduct, safety and accessibility rules;</li>
            <li>lost property, complaints, account decisions and appeals;</li>
            <li>data use during passenger trips;</li>
            <li>liability, dispute resolution and Kenyan governing law; and</li>
            <li>how users receive notice of material changes.</li>
          </ul>
          <p>These topics require Kenyan legal and regulatory review. Package-delivery wording should not be relabelled as passenger-ride terms.</p>
        `
      },
      {
        id: 'what-applies',
        title: '3. What applies today',
        html: `
          <p>The current Terms & Conditions continue to apply to delivery requests, customers, recipients, drivers and riders using the delivery platform. The <a href="PackageTerms.html">Package Terms guide</a> and <a href="DriverTerms.html">Driver and Courier Terms guide</a> organise those published provisions by audience without replacing the full agreement.</p>
          <p>DashDrop’s <a href="Privacy.html">Privacy Notice</a> applies to the processing described in the published privacy materials, including customer, recipient, driver, rider and visitor data.</p>
        `
      },
      {
        id: 'questions',
        title: '4. Questions about ride services',
        html: `
          <p>For legal questions, email <a href="mailto:legal@dashdrop.ke">legal@dashdrop.ke</a> and copy <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a>. For general product availability, use the DashDrop app or contact support before relying on a passenger-ride feature.</p>
        `
      }
    ]
  },
  {
    slug: 'PackageTerms',
    key: 'package-terms',
    title: 'Package Delivery Terms | DashDrop',
    description: 'Package delivery terms for DashDrop customers, senders and recipients in Kenya.',
    eyebrow: 'Legal',
    heading: 'Package Delivery Terms',
    effective: 'Effective: 24 April 2026',
    lead: 'These service-specific terms organise the delivery provisions in DashDrop’s published Terms & Conditions for customers, senders and recipients.',
    notice: {
      title: 'Read with the full agreement',
      text: 'This page is a structured guide to the current delivery terms. It does not replace or amend the full Terms & Conditions. The current web page says last updated 1 January 2025, while its linked PDF says effective 24 April 2026; this guide follows the PDF. If this page and the source agreement differ, the source agreement controls.'
    },
    source: {
      href: termsPdf,
      label: 'Download the binding Terms & Conditions PDF'
    },
    sections: [
      {
        id: 'scope',
        title: '1. Platform and scope',
        html: `
          <p>DashDrop Ventures operates a logistics management platform connecting customers who need items collected and delivered with independent drivers and riders who provide those services. The platform supports on-demand or scheduled requests, real-time GPS tracking, collection and delivery photographs, account management and communication with an assigned driver or rider.</p>
          <p>DashDrop is not a carrier and does not itself provide delivery or transportation services. Drivers and riders are independent service providers who choose whether to accept delivery requests.</p>
          <p>You must be at least 18 years old, provide accurate account information, keep your credentials secure, use the platform lawfully and protect confidential information received through a delivery.</p>
        `
      },
      {
        id: 'customer-responsibilities',
        title: '2. Customer responsibilities',
        html: `
          <p>Before requesting a delivery, you must have the right and authority to send the items. You must describe the items accurately, enter personal information only in the designated fields, provide correct dimensions and weight, and use packaging suitable for the item’s nature, fragility and value.</p>
          <p>Items must be ready at the stated pickup time and location. The recipient must be available and accessible at the delivery address. Drivers and riders are not required to enter private residences, climb stairs or access private or staff-only areas unless agreed in advance.</p>
          <p>A driver or rider may inspect an item before collection and may cancel without penalty if inspection is refused. The published terms make an exception to the open-packaging approach for deliveries likely to contain prescription medicine or medical supplies.</p>
        `
      },
      {
        id: 'prohibited-items',
        title: '3. Prohibited items',
        html: `
          <p>You must not use DashDrop to send items whose possession, transport or delivery is unlawful. The current terms prohibit, among other things:</p>
          <ul>
            <li>illegal narcotics and controlled substances;</li>
            <li>firearms, ammunition, explosives and weapons;</li>
            <li>stolen or counterfeit goods and pirated materials;</li>
            <li>flammable, corrosive, toxic, radioactive or other hazardous materials not permitted for private-vehicle transport;</li>
            <li>human remains, body parts or biological specimens unless specifically authorised for a licensed medical courier;</li>
            <li>live animals unless specifically authorised and transported lawfully;</li>
            <li>cash, currency and negotiable instruments unless agreed in advance; and</li>
            <li>anything a driver or rider cannot lawfully or validly carry under their insurance.</li>
          </ul>
          <p>DashDrop may cancel a delivery containing prohibited items, take account action, withhold related payment, and report the matter to relevant authorities.</p>
        `
      },
      {
        id: 'cancellation-returns',
        title: '4. Cancellation, returns and undeliverable items',
        html: `
          <p>Cancel through the app or support as soon as possible. A cancellation fee may apply after a driver or rider has begun travelling to the pickup, or when cancellation results from items not being ready, an inaccurate address, materially inaccurate dimensions or weight, prohibited contents, or another reason attributable to the customer.</p>
          <p>If an item cannot be delivered after collection - for example because the recipient is unavailable or refuses it - DashDrop may arrange a return where possible. When the failure is not attributable to DashDrop or the driver or rider, the customer bears the return cost. The published agreement states that the return fee equals the original delivery cost.</p>
          <p>Customers should not instruct a driver or rider to hold items overnight. The current terms place responsibility for arranging a prompt same-day return on the customer.</p>
        `
      },
      {
        id: 'price-payment',
        title: '5. Price and payment',
        html: `
          <p>The amount due may include the quoted delivery fee, an applicable cancellation fee, an applicable return fee and another fee assessed under the full agreement. Current pricing is shown when the request is made and may change for later requests.</p>
          <p>Payments may be facilitated through M-Pesa, an approved card gateway or another licensed provider made available by DashDrop. Users must provide accurate payment information and authorise the information needed for processing.</p>
          <p>The current agreement describes fees as due immediately and non-refundable unless DashDrop agrees otherwise in writing or applicable law requires another outcome. Raise a disputed charge through support and provide the order reference and supporting evidence.</p>
        `
      },
      {
        id: 'protection',
        title: '6. Loss, damage and protection cover',
        html: `
          <p>The published terms refer to basic protection for eligible deliveries and state that limits, exclusions and claim steps are governed by a separate Protection Cover Policy. They recommend that customers obtain their own insurance for high-value items exceeding the applicable protection limit.</p>
          <div class="legal-callout"><strong>Publication gap:</strong> the current Terms & Conditions point to dashdrop.ke/protection, but that policy was not available through the current site’s legal navigation during this review. Do not describe an item as covered until the applicable policy and limit are available for the customer to read.</div>
        `
      },
      {
        id: 'conduct',
        title: '7. Conduct, confidentiality and account access',
        html: `
          <p>All users must follow DashDrop’s non-discrimination and respect policies. Harassment, threats, assault, misuse of personal information, fraud, prohibited items and other serious breaches may result in suspension or permanent deactivation.</p>
          <p>Names, addresses, telephone numbers, delivery instructions and other information received through the platform may be used only to complete the specific delivery. Users must not contact one another outside the platform after a delivery except where necessary to resolve that delivery.</p>
        `
      },
      {
        id: 'law-contact',
        title: '8. Notices, disputes and contact',
        html: `
          <p>The agreement is governed by Kenyan law. DashDrop and the user agree to try good-faith negotiation before formal proceedings. If the dispute is not resolved within 30 days after written notice, either party may pursue available remedies in the courts of Kenya.</p>
          <p>Formal notice may be sent to <a href="mailto:legal@dashdrop.ke">legal@dashdrop.ke</a> with a copy to <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a>, or by registered mail to:</p>
          <address>DashDrop Ventures<br>3 Ojijo Plaza, Ojijo Road<br>Nairobi, P.O. Box 100187, 00101 Jamia<br>Kenya</address>
        `
      }
    ]
  },
  {
    slug: 'Privacy',
    key: 'privacy',
    title: 'Privacy Notice | DashDrop',
    description: 'How DashDrop collects, uses, shares, stores and protects personal data in Kenya.',
    eyebrow: 'Legal',
    heading: 'Privacy Notice',
    effective: 'Last updated: 28 July 2026',
    lead: 'This notice explains how DashDrop Ventures handles personal data across the DashDrop rider app, DashDrop Driver app, website, support channels and related ride and delivery services.',
    notice: {
      title: 'One notice for both apps',
      text: 'DashDrop and DashDrop Driver use different permissions and collect different information. Rider location is foreground-only. Driver location may continue in the background while the driver has chosen to be online so dispatch and active-job tracking can work.'
    },
    source: {
      href: privacyPdf,
      label: 'Download the current Privacy Policy PDF'
    },
    sections: [
      {
        id: 'scope-controller',
        title: '1. Scope and controller',
        html: `
          <p>This notice applies to customers and businesses requesting deliveries, independent drivers and riders, delivery recipients, website visitors and people who contact DashDrop support.</p>
          <p>DashDrop Ventures is the data controller for personal data processed through the platform. Its published privacy materials state that it is registered as a Data Controller and Data Processor under the Kenya Data Protection Act, 2019 and has appointed a Data Protection Officer.</p>
          <p>Contact the Data Protection Officer at <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a> with the subject or attention line “Data Protection Officer”.</p>
        `
      },
      {
        id: 'data-collected',
        title: '2. Personal data DashDrop collects',
        html: `
          <h3>Customers</h3>
          <ul>
            <li>name, phone number, optional email, authentication identifiers, optional profile photo, language and notification preferences;</li>
            <li>precise or approximate foreground location when permission is granted, manually entered locations, saved places, pickup and destination addresses;</li>
            <li>ride and delivery requests, recipient details, item descriptions, instructions, route, status, history and proof of delivery;</li>
            <li>payment method type, M-Pesa number used for an STK push, payment status, receipt reference, transaction records and ride credit;</li>
            <li>push token, app version, device identifier used for notifications, IP address, security events, crash reports and performance data;</li>
            <li>trip chat, support messages, safety reports, attachments, feedback and communication history; and</li>
            <li>ratings, favourite drivers and service preferences.</li>
          </ul>
          <h3>Drivers and riders</h3>
          <ul>
            <li>account, profile, phone, optional email and profile-photo information;</li>
            <li>identity-verification status and documents submitted for onboarding, which may include National ID or passport, driving licence, vehicle registration, insurance and supporting documents;</li>
            <li>vehicle, eligibility, availability, offers, jobs, ratings, performance, earnings, ledger and payout information;</li>
            <li>camera photos captured as proof of pickup or delivery for courier jobs;</li>
            <li>device, notification, app, support, safety and communication data; and</li>
            <li>precise GPS location while online or completing a job, including background location when the driver has chosen to remain online and the device permits it.</li>
          </ul>
          <h3>Recipients and visitors</h3>
          <p>For recipients, DashDrop receives a name, delivery address, phone number, instructions and proof-of-delivery information from the sending customer. For visitors, it may receive browser, device, IP, page-interaction and form or support information.</p>
        `
      },
      {
        id: 'sensitive-data',
        title: '3. Sensitive personal data',
        html: `
          <p>Driver identity, licence and vehicle documents are used for onboarding, eligibility, safety, fraud prevention and legal compliance. Identity checks may be performed by an identity-verification provider. Provider results and verification status are returned to DashDrop; the provider may process identity-document and facial-verification data under the notice presented in its verification flow.</p>
          <p>DashDrop does not sell sensitive personal data or share it with advertisers. Access is limited to authorised personnel and contracted providers that need the information for the stated purpose.</p>
        `
      },
      {
        id: 'use-basis',
        title: '4. Why the data is used',
        html: `
          <p>DashDrop’s published lawful bases are contract performance, legal obligation, legitimate interests, explicit consent and, in exceptional safety situations, vital interests.</p>
          <p>Data is used to create and verify accounts, connect customers with available drivers, dispatch and track rides and deliveries, calculate estimates, process payments and earnings, provide receipts, send service communications, prevent fraud and unsafe activity, resolve support issues, improve reliability, comply with legal obligations and enforce platform terms.</p>
          <p>DashDrop does not sell personal information or use it for third-party behavioural advertising. Automated tools may help with dispatch, fraud signals and support, but account or safety decisions that have a significant effect should be reviewable by an authorised person.</p>
        `
      },
      {
        id: 'sharing',
        title: '5. How information is shared',
        html: `
          <p>Information is shared between customers, drivers and recipients only as needed to complete a delivery. This may include names, contact details, addresses, instructions, the driver’s profile and vehicle information, live location during the delivery and delivery status.</p>
          <p>DashDrop uses contracted providers for cloud hosting and authentication, mapping and places, push notifications, phone verification, M-Pesa payment processing, driver identity verification, private media storage, diagnostics and customer support. Current product integrations include Supabase, Google Maps and Places, Firebase Cloud Messaging, Safaricom Daraja, an approved SMS provider, Didit and OpenAI. A provider receives only the information needed for its function and must handle it under contract and applicable law.</p>
          <p>Support messages are sent to OpenAI to generate a proposed response only after the user chooses the AI assistant. A user can choose human support instead, in which case the support turn is queued without OpenAI processing. The service applies automated redaction to common secrets such as passwords, one-time codes and access tokens before model processing, and can route a conversation to a human support or safety workflow. Users should not place payment PINs, passwords, one-time codes or unrelated sensitive documents in support chat.</p>
          <p>Information may also be disclosed to courts, regulators, law enforcement or other authorities when lawfully required, or transferred as part of a corporate transaction subject to appropriate protections.</p>
          <p>Recipient information is used to complete and evidence the delivery. The policy says it is not used to create a recipient marketing profile without consent.</p>
        `
      },
      {
        id: 'location-cookies',
        title: '6. Location, maps and cookies',
        html: `
          <p>The rider app uses foreground location, when allowed, to set pickup, estimate a fare, show nearby drivers and support an active trip. Riders can enter an address manually if they do not grant location access. The rider app does not request continuous background location.</p>
          <p>The Driver app uses precise location to make an online driver available for dispatch, calculate proximity, show progress and support ride or delivery safety. When a driver deliberately goes online, location updates may continue while the app is in the background or the screen is off. The driver can stop this processing by going offline, ending the job where applicable, or changing device permission settings.</p>
          <p>DashDrop uses Google Maps Platform or equivalent mapping services for addresses, routing and tracking. Website technologies may include strictly necessary, functional, analytics, security and consent-based marketing cookies. Optional cookies can be managed through the cookie controls made available on the website or through browser settings.</p>
        `
      },
      {
        id: 'retention',
        title: '7. How long information is kept',
        html: `
          <div class="legal-table-wrap">
            <table>
              <thead><tr><th>Record</th><th>Published retention period</th></tr></thead>
              <tbody>
                <tr><td>Customer account data</td><td>Account duration plus 3 years</td></tr>
                <tr><td>Driver or rider account data</td><td>Contract duration plus 5 years</td></tr>
                <tr><td>Delivery records</td><td>5 years from delivery</td></tr>
                <tr><td>Transaction and payout records</td><td>7 years</td></tr>
                <tr><td>Driver identity documents</td><td>Contract duration plus 3 years</td></tr>
                <tr><td>Certificates of Good Conduct</td><td>Contract duration plus 1 year</td></tr>
                <tr><td>Completed-delivery location data</td><td>90 days, then aggregated or anonymised</td></tr>
                <tr><td>Customer support records</td><td>3 years from last interaction</td></tr>
                <tr><td>Raw website analytics logs</td><td>90 days</td></tr>
                <tr><td>Fraud and security incidents</td><td>5 years</td></tr>
              </tbody>
            </table>
          </div>
          <p>Longer retention may apply where required by law, an active dispute, a legal claim, tax obligations or fraud prevention. Data no longer required is deleted, anonymised or destroyed.</p>
          <div class="legal-callout"><strong>Source consistency note:</strong> DashDrop’s separate Data Protection Policy publishes different periods for some order, marketing and security records. This page follows the current Privacy Policy PDF. The two published documents should be aligned through legal review.</div>
        `
      },
      {
        id: 'rights-deletion',
        title: '8. Your rights and account deletion',
        html: `
          <p>Under the published policy, you may request access, correction, deletion, restriction, objection, portability or withdrawal of consent. Email <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a>. DashDrop may verify your identity before acting on a request.</p>
          <p>Riders can initiate account deletion in the app through <strong>Profile → Delete account</strong>. Drivers can initiate deletion through <strong>Settings → Delete account</strong>. Anyone who cannot use the app can follow the verified-request path on <a href="DeleteAccount.html">Delete your DashDrop account</a> or email privacy@dashdrop.ke with the subject “Account deletion request”.</p>
          <p>After an authenticated deletion request is accepted, DashDrop disables access, revokes active sessions and removes or anonymises direct profile identifiers. Operational, financial, fraud, dispute and safety records may be retained only for the applicable purpose and period described in this notice or required by law. A deletion request does not erase another person’s records or information DashDrop must preserve for an unresolved claim or legal duty.</p>
          <p>If you are dissatisfied with DashDrop’s response, you may complain to Kenya’s Office of the Data Protection Commissioner at <a href="https://www.odpc.go.ke/" target="_blank" rel="noopener">odpc.go.ke</a>.</p>
        `
      },
      {
        id: 'security-transfers',
        title: '9. Security and international transfers',
        html: `
          <p>DashDrop uses HTTPS in transit, database access controls, row-level access rules, server-side secret isolation, private storage for restricted media and operational monitoring. Access to production information is limited by role. No internet service can guarantee absolute security.</p>
          <p>Some technology providers may process data outside Kenya, including in the United States, European Union and South Africa. The policy states that DashDrop uses transfer agreements, consent, contractual necessity or another lawful safeguard under Kenyan law. A copy of the applicable transfer mechanism may be requested from privacy@dashdrop.ke.</p>
        `
      },
      {
        id: 'contact',
        title: '10. Children, changes and contact',
        html: `
          <p>DashDrop is not intended for people under 18 and says it does not knowingly collect their personal data. Material changes to the privacy notice are to be communicated through email, the app or website, with fresh consent where consent-based processing materially changes.</p>
          <address>DashDrop Ventures<br>3 Ojijo Plaza, Ojijo Road<br>Nairobi, P.O. Box 100187, 00101 Jamia<br>Kenya</address>
          <p>General: <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a><br>Privacy and data requests: <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a></p>
        `
      }
    ]
  },
  {
    slug: 'DeleteAccount',
    key: 'delete-account',
    title: 'Delete Your DashDrop Account | DashDrop',
    description: 'How riders and drivers can request deletion of a DashDrop account and understand which data is deleted or lawfully retained.',
    eyebrow: 'Privacy choices',
    heading: 'Delete your DashDrop account',
    effective: 'Last updated: 28 July 2026',
    lead: 'Riders and drivers can initiate account deletion in the app. If you no longer have the app or cannot sign in, use the verified request path below.',
    notice: {
      title: 'Use the in-app option when you can',
      text: 'An authenticated in-app request is the fastest and safest route because it confirms that you control the account. Finish or cancel any active ride or delivery before requesting deletion.'
    },
    sections: [
      {
        id: 'in-app',
        title: '1. Delete your account in the app',
        html: `
          <h3>DashDrop rider app</h3>
          <ol>
            <li>Open DashDrop and sign in.</li>
            <li>Open <strong>Profile</strong>.</li>
            <li>Choose <strong>Delete account</strong>.</li>
            <li>Read the consequences and confirm <strong>Delete</strong>.</li>
          </ol>
          <h3>DashDrop Driver app</h3>
          <ol>
            <li>Go offline and finish or cancel any active job.</li>
            <li>Open <strong>Settings</strong>.</li>
            <li>Choose <strong>Delete account</strong>.</li>
            <li>Read the consequences and confirm <strong>Delete</strong>.</li>
          </ol>
          <p>The request signs you out and disables the account after it is accepted. Deleting the app from your phone does not delete your DashDrop account.</p>
        `
      },
      {
        id: 'without-app',
        title: '2. Request deletion without the app',
        html: `
          <p>Email <a href="mailto:privacy@dashdrop.ke?subject=Account%20deletion%20request">privacy@dashdrop.ke</a> from the email connected to your account, or include the phone number used to sign in and state whether the account is a rider or driver account. Use the subject <strong>Account deletion request</strong>.</p>
          <p>DashDrop will verify account ownership through a trusted contact already associated with the account. Never send a password, M-Pesa PIN, card PIN or one-time sign-in code. A request will not be refused only because you no longer have the app.</p>
          <p><a href="mailto:privacy@dashdrop.ke?subject=Account%20deletion%20request">Start an account deletion request by email</a></p>
        `
      },
      {
        id: 'deleted',
        title: '3. Data deleted or anonymised',
        html: `
          <p>After a verified request is accepted, DashDrop disables login, revokes active sessions and deletes or anonymises personal data that is no longer needed. This includes, as applicable:</p>
          <ul>
            <li>the account name, optional email, profile image and direct phone identifier;</li>
            <li>saved places, favourite-driver selections and notification preferences;</li>
            <li>active device and push-notification tokens;</li>
            <li>unused payment credentials or tokens that are not part of a required transaction record; and</li>
            <li>support content and uploaded documents when they are not connected to an unresolved safety, fraud, payment or legal matter.</li>
          </ul>
          <p>DashDrop may anonymise a record instead of deleting it when the remaining record can no longer reasonably be linked to you and is needed for service measurement, accounting or platform integrity.</p>
        `
      },
      {
        id: 'retained',
        title: '4. Data that may be retained',
        html: `
          <p>Some records cannot be erased immediately because DashDrop, another user or an authority may need them for a legitimate and lawful purpose. These may include:</p>
          <ul>
            <li>ride, delivery, receipt, payout, ledger, tax and reconciliation records;</li>
            <li>safety incidents, insurance matters, fraud signals, charge disputes and account-enforcement records;</li>
            <li>records needed to establish, exercise or defend a legal claim; and</li>
            <li>information an applicable law, court, regulator or law-enforcement authority requires DashDrop to preserve.</li>
          </ul>
          <p>Retained records are restricted to the relevant purpose and retention period, and direct identifiers are removed or minimised where reasonably possible. See <a href="Privacy.html#retention">How long information is kept</a> in the Privacy Notice.</p>
        `
      },
      {
        id: 'timing',
        title: '5. Verification, timing and active services',
        html: `
          <p>An authenticated in-app request begins processing after confirmation. A request made without the app requires ownership verification before DashDrop changes the account. DashDrop will confirm the result through the verified contact channel where reasonably possible.</p>
          <p>Deletion is blocked while a rider has an active trip or while a driver is online or has an active job. Outstanding balances, refunds, charge disputes, payouts or safety investigations may need to be resolved before related records can be closed, but they do not permit DashDrop to keep unrelated profile data indefinitely.</p>
        `
      },
      {
        id: 'consequences',
        title: '6. What deletion means',
        html: `
          <p>Account deletion is intended to be permanent. You will lose access to ride or delivery history, saved places, favourites, account preferences and in-app support history. A driver may also lose access to onboarding status, documents, vehicle records, earnings views and future offers.</p>
          <p>Download or save any receipts and information you need before confirming. Creating another account later does not restore the deleted account, ratings, promotions, eligibility or preferences.</p>
        `
      },
      {
        id: 'help',
        title: '7. Questions or a delayed request',
        html: `
          <p>If you have not received a verification or status update, email <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a> and include the date of your request. For a complaint about how a deletion request was handled, follow <a href="Complaints.html">Complaints and Appeals</a>.</p>
          <p>You may also complain to Kenya’s Office of the Data Protection Commissioner at <a href="https://www.odpc.go.ke/" target="_blank" rel="noopener">odpc.go.ke</a>. This page does not limit any right available under applicable data-protection law.</p>
        `
      }
    ]
  },
  {
    slug: 'CommunityGuidelines',
    key: 'community-guidelines',
    title: 'Community Guidelines | DashDrop',
    description: 'Safety, respect, communication, prohibited conduct, reporting and account-enforcement standards for the DashDrop community.',
    eyebrow: 'Safety and conduct',
    heading: 'Community Guidelines',
    effective: 'Published: 28 July 2026',
    lead: 'These guidelines apply to riders, passengers, senders, recipients, drivers, couriers and anyone communicating through DashDrop.',
    notice: {
      title: 'Safety comes before the trip',
      text: 'DashDrop is not an emergency-response service. If someone is in immediate danger, move to a safe place and contact the appropriate local emergency service first.'
    },
    sections: [
      {
        id: 'respect',
        title: '1. Respect every person',
        html: `
          <p>Treat people fairly and with dignity. Harassment, intimidation, threats, stalking, unwanted sexual conduct, assault, bullying and degrading language are not allowed.</p>
          <p>Do not discriminate because of race, colour, ethnicity, nationality, religion, sex, pregnancy, sexual orientation, gender identity, disability, age or another status protected by law. Reasonable, safety-related accessibility requests should be treated seriously.</p>
        `
      },
      {
        id: 'safe-use',
        title: '2. Use the service safely',
        html: `
          <ul>
            <li>Confirm the driver, rider, vehicle, plate, pickup and recipient before a handoff.</li>
            <li>Do not drive dangerously, operate while impaired, carry an unauthorised passenger or ask another person to use your driver account.</li>
            <li>Do not carry unlawful, dangerous or prohibited items.</li>
            <li>Do not pressure someone to pay outside the app, share a PIN before the correct step, or cancel for a false reason.</li>
            <li>Do not use DashDrop to facilitate exploitation, violence, theft, fraud or another unlawful act.</li>
          </ul>
        `
      },
      {
        id: 'communications',
        title: '3. Keep communications relevant',
        html: `
          <p>Trip chat, calls, delivery instructions, support chat, ratings and feedback must relate to the ride, delivery, account or support issue. Do not send spam, scams, sexual content, hate speech, malicious links, another person’s private information or content that infringes intellectual-property rights.</p>
          <p>Do not continue contacting another user after the ride or delivery unless it is reasonably necessary to resolve that service. Never publish another person’s location, phone number, identity document, payment information or private messages.</p>
        `
      },
      {
        id: 'report',
        title: '4. Report a concern',
        html: `
          <p>Use <strong>Report a safety issue</strong> or Help in the app when available. Include the trip or delivery reference, time, location, what happened and relevant evidence. You can also email <a href="mailto:info@dashdrop.ke?subject=Community%20safety%20report">info@dashdrop.ke</a>.</p>
          <p>DashDrop reviews safety, harassment, fraud and illegal-content reports by priority. A report should be made honestly. Knowingly false reports, retaliation and attempts to manipulate a rating or investigation may lead to account action.</p>
        `
      },
      {
        id: 'moderation',
        title: '5. Review and enforcement',
        html: `
          <p>DashDrop may remove content, limit contact, pause dispatch, suspend an account, request more information or permanently deactivate access when needed to protect users, investigate a report, comply with law or enforce platform terms. Serious violence, sexual misconduct, discrimination, fraud, account sharing and prohibited items may result in immediate action.</p>
          <p>Where appropriate, DashDrop considers the available evidence, severity, context, prior reports and risk of recurrence. Information may be preserved or shared with an authority when lawfully required.</p>
        `
      },
      {
        id: 'appeals',
        title: '6. Decisions and appeals',
        html: `
          <p>If an account decision is eligible for review, the notice should explain how to respond. Follow the <a href="Complaints.html">Complaints and Appeals</a> process and provide any evidence that was not considered. An appeal does not automatically restore access while a safety or legal risk remains.</p>
        `
      },
      {
        id: 'privacy',
        title: '7. Privacy and support',
        html: `
          <p>Reports and messages are handled as described in the <a href="Privacy.html">Privacy Notice</a>. Share only information relevant to the concern. Do not send passwords, payment PINs or one-time codes.</p>
          <p>General support: <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a><br>Privacy: <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a><br>Formal legal notices: <a href="mailto:legal@dashdrop.ke">legal@dashdrop.ke</a></p>
        `
      }
    ]
  },
  {
    slug: 'Accessibility',
    key: 'accessibility',
    title: 'Accessibility Statement | DashDrop',
    description: 'How to request accessibility help or report a barrier on DashDrop websites and apps.',
    eyebrow: 'Legal',
    heading: 'Accessibility Statement',
    effective: 'Published: 23 July 2026',
    lead: 'DashDrop wants its service information, apps and support paths to be usable by as many people as possible.',
    notice: {
      title: 'What this statement does not claim',
      text: 'DashDrop’s current legal site does not publish a formal accessibility certification or conformance report. This statement does not claim WCAG certification or promise that every feature works with every assistive technology.'
    },
    sections: [
      {
        id: 'commitment',
        title: '1. Our approach',
        html: `
          <p>DashDrop aims to use clear language, readable contrast, meaningful headings, keyboard-usable controls, text alternatives for important images and layouts that adapt to smaller screens. Accessibility should be considered when content, navigation and service flows change.</p>
          <p>People use the platform across different devices, networks, languages and abilities. If a barrier prevents you from understanding information, requesting a service, tracking a delivery, managing an account or contacting support, tell us what happened so the issue can be reviewed.</p>
        `
      },
      {
        id: 'request-help',
        title: '2. Request accessibility help',
        html: `
          <p>Email <a href="mailto:info@dashdrop.ke?subject=Accessibility%20help">info@dashdrop.ke</a> with the subject “Accessibility help”. If possible, include:</p>
          <ul>
            <li>the page, screen or feature you were trying to use;</li>
            <li>the device, browser or app version;</li>
            <li>the assistive technology used, if relevant;</li>
            <li>the task you were trying to complete; and</li>
            <li>the format or support that would help.</li>
          </ul>
          <p>Do not include passwords, payment PINs or more personal information than is needed to explain the barrier.</p>
        `
      },
      {
        id: 'alternative-format',
        title: '3. Alternative formats',
        html: `
          <p>You may ask for legal or support information in a more usable format. DashDrop will review what can reasonably be provided based on the document, request and available channel. Privacy requests should be sent directly to <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a>.</p>
        `
      },
      {
        id: 'third-parties',
        title: '4. Third-party services',
        html: `
          <p>DashDrop’s platform may rely on mapping, payment, device, app-store or communication services operated by other organisations. DashDrop cannot control the accessibility of every third-party service, but reports identifying the affected integration can help the team investigate or offer another available path.</p>
        `
      },
      {
        id: 'feedback',
        title: '5. Feedback and complaints',
        html: `
          <p>If accessibility support does not resolve the issue, follow the process on the <a href="Complaints.html">Complaints and Appeals</a> page. This statement does not limit any right or remedy available under Kenyan law.</p>
        `
      }
    ]
  },
  {
    slug: 'Complaints',
    key: 'complaints',
    title: 'Complaints and Appeals | DashDrop',
    description: 'How customers, recipients, drivers and couriers can submit complaints or appeal eligible DashDrop account decisions.',
    eyebrow: 'Legal',
    heading: 'Complaints and Appeals',
    effective: 'Published: 23 July 2026',
    lead: 'Use the channel that matches the issue so DashDrop receives the trip, delivery, account or privacy details needed to review it.',
    sections: [
      {
        id: 'choose-channel',
        title: '1. Choose the right channel',
        html: `
          <div class="legal-table-wrap">
            <table>
              <thead><tr><th>Issue</th><th>Where to send it</th></tr></thead>
              <tbody>
                <tr><td>Active delivery, payment or account support</td><td>In-app support or <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a></td></tr>
                <tr><td>Privacy, data access or deletion</td><td><a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a></td></tr>
                <tr><td>Formal legal notice or unresolved dispute</td><td><a href="mailto:legal@dashdrop.ke">legal@dashdrop.ke</a>, copied to info@dashdrop.ke</td></tr>
                <tr><td>Correction of a public claim</td><td>Follow <a href="ClaimCorrections.html">Claim Corrections</a></td></tr>
              </tbody>
            </table>
          </div>
          <p>For an immediate safety emergency, contact the appropriate emergency service or law-enforcement authority first, then notify DashDrop through the app when it is safe to do so.</p>
        `
      },
      {
        id: 'include',
        title: '2. What to include',
        html: `
          <p>Provide enough information to identify the issue without exposing unnecessary personal data:</p>
          <ul>
            <li>your name and the email or phone number associated with the account;</li>
            <li>the order, delivery, trip or payment reference;</li>
            <li>the relevant date, time and location;</li>
            <li>a clear description of what happened and the outcome you seek;</li>
            <li>steps already taken through support; and</li>
            <li>relevant screenshots, receipts or documents.</li>
          </ul>
          <p>Keep originals. Do not send passwords, one-time codes, payment PINs or unrelated identity documents.</p>
        `
      },
      {
        id: 'account-appeals',
        title: '3. Account suspensions and appeals',
        html: `
          <p>The current Terms & Conditions allow DashDrop to suspend an account while investigating suspected breaches, unlawful or unsafe activity, fraud, loss or theft, prohibited items, repeated unjustified cancellations, failure to attend accepted deliveries, or repeated complaints and low ratings.</p>
          <p>The published terms say many permanent-deactivation decisions may be appealed once. Appeal instructions are provided in the deactivation notice. The terms exclude appeals for certain zero-tolerance decisions, including criminal activity, prohibited items, fraudulent conduct, discrimination, assault and serious harassment. The published agreement describes appeal decisions as final.</p>
        `
      },
      {
        id: 'privacy-complaints',
        title: '4. Privacy complaints',
        html: `
          <p>Send a privacy concern to <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a>. The current privacy policy says DashDrop aims to acknowledge privacy inquiries within 5 business days and resolve them within 21 days, subject to lawful extensions for complex requests.</p>
          <p>You may also lodge a complaint with the <a href="https://www.odpc.go.ke/" target="_blank" rel="noopener">Office of the Data Protection Commissioner</a>, P.O. Box 41079-00100, Nairobi, Kenya.</p>
        `
      },
      {
        id: 'formal-disputes',
        title: '5. Formal notices and disputes',
        html: `
          <p>Under the published terms, a party should give written notice describing the dispute and requested resolution. DashDrop and the user then attempt good-faith negotiation. If no resolution is reached within 30 days, either party may pursue available remedies in the courts of Kenya.</p>
          <address>DashDrop Ventures - Head of Operations<br>3 Ojijo Plaza, Ojijo Road<br>Nairobi, P.O. Box 100187, 00101 Jamia<br>Kenya</address>
          <p>Email: <a href="mailto:legal@dashdrop.ke">legal@dashdrop.ke</a>, copied to <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a>.</p>
        `
      },
      {
        id: 'rights',
        title: '6. Your rights remain available',
        html: `
          <p>This complaints process does not remove a right to report criminal conduct, contact a regulator, lodge a privacy complaint with the ODPC or pursue another remedy available under Kenyan law.</p>
        `
      }
    ]
  },
  {
    slug: 'DriverTerms',
    key: 'driver-terms',
    title: 'Driver and Courier Terms | DashDrop',
    description: 'Driver, rider and courier terms for delivery opportunities on the DashDrop platform in Kenya.',
    eyebrow: 'Legal',
    heading: 'Driver and Courier Terms',
    effective: 'Effective: 24 April 2026',
    lead: 'These service-specific terms organise the driver and rider provisions in DashDrop’s current delivery agreement.',
    notice: {
      title: 'Delivery work only',
      text: 'The published terms govern drivers and riders performing package delivery. They do not create terms for carrying passengers. The current web page says last updated 1 January 2025, while its linked PDF says effective 24 April 2026; this guide follows the PDF. This guide does not replace the full Terms & Conditions.'
    },
    source: {
      href: termsPdf,
      label: 'Download the binding Terms & Conditions PDF'
    },
    sections: [
      {
        id: 'relationship',
        title: '1. Your relationship with DashDrop',
        html: `
          <p>The current terms describe drivers and riders as independent service providers using the Driver App to review delivery opportunities. DashDrop does not guarantee any volume or type of request. You decide whether to accept or decline each available delivery.</p>
          <p>Once accepted, you are contractually bound to complete the delivery under the customer’s instructions and the Delivery Standards unless a valid cancellation reason applies. The published agreement says DashDrop does not set working hours, require exclusivity or control the route or method used to perform a delivery.</p>
          <p>The agreement states that this relationship is not employment, agency, partnership or joint venture. Drivers and riders are paid per delivery, not a salary or hourly wage, and do not receive employment benefits from DashDrop under the current terms.</p>
        `
      },
      {
        id: 'eligibility-costs',
        title: '2. Eligibility, documents and costs',
        html: `
          <p>You must be at least 18 or any higher age required by law, hold the licence appropriate for your vehicle, and maintain valid road licensing, inspection, permits and insurance required by Kenyan law and NTSA requirements.</p>
          <p>You are responsible for the vehicle, motorcycle, fuel, repairs, maintenance, phone, data, equipment, licences, permits, training, insurance, taxes and other costs of the deliveries you accept. The terms warn that ordinary private or commercial insurance may not cover delivery work and require you to confirm adequate cover with your insurer before accepting a delivery.</p>
        `
      },
      {
        id: 'standards',
        title: '3. Delivery standards',
        html: `
          <p>Drivers, riders and any permitted assistant must perform deliveries safely, lawfully, professionally and competently. The published standards require:</p>
          <ul>
            <li>a roadworthy, licensed, insured, clean and properly maintained vehicle;</li>
            <li>the equipment, permits, training and insurance appropriate to the request;</li>
            <li>no alcohol, controlled substance or other impairment;</li>
            <li>no unlawful handheld-phone use or other unsafe distraction;</li>
            <li>GPS and the Driver App to remain enabled during the delivery;</li>
            <li>respect for pickup and delivery premises and customer instructions;</li>
            <li>no entry into private or restricted areas unless authorised;</li>
            <li>no weapons at pickup or delivery locations;</li>
            <li>no minors or non-essential companions; and</li>
            <li>compliance with NTSA, traffic and road-safety requirements.</li>
          </ul>
        `
      },
      {
        id: 'data-custody',
        title: '4. Tracking, custody and personal data',
        html: `
          <p>Real-time tracking and collection and delivery photographs form part of the delivery record. Your first name, profile image, vehicle details, contact number, delivery status and live location may be shown to the customer or recipient as described in the Privacy Notice.</p>
          <p>You must protect all names, numbers, addresses, photographs and instructions received through the platform. The current terms require drivers and riders to delete collection and delivery photographs and other personal information received through the Driver App within 15 days after completion, or sooner if DashDrop instructs.</p>
          <p>Notify support if the item materially differs from the request or may contain a prohibited item. Do not complete or falsely evidence a delivery that did not occur as shown.</p>
        `
      },
      {
        id: 'earnings',
        title: '5. Earnings, payouts and taxes',
        html: `
          <p>You become entitled to the stated delivery payment only after completing the delivery as agreed. DashDrop may hold payment while it investigates an incomplete request, suspected breach, fraud or account validity. The current terms say payment is released when the delivery and account are validated in DashDrop’s sole but reasonable discretion.</p>
          <p>Do not seek delivery payment directly from a customer or recipient. Driver and rider disbursements may be made through M-Pesa or another available method. The current agreement says drivers and riders keep 100% of voluntary gratuities.</p>
          <p>You are responsible for tax registration, returns, levies and other obligations arising from your earnings. Expected or unexpected operating costs do not increase the delivery payment unless a specific reimbursement was agreed in advance and recorded in the delivery details.</p>
        `
      },
      {
        id: 'fraud-assistants',
        title: '6. Fraud, assistants and other personnel',
        html: `
          <p>Prohibited conduct includes unjustified cancellation after acceptance, false returns or completion records, misleading photographs, theft or retention of items, account sharing, duplicate accounts, GPS manipulation, false information and collusion to defraud DashDrop or another user.</p>
          <p>A permitted assistant must be essential to the delivery and remain with the account holder. The current terms prohibit assistants on deliveries containing medicines, medical supplies or another item requiring a single-person delivery. Regular use of other personnel requires advance notice to info@dashdrop.ke and written authorisation. The account holder remains responsible for those people and their payment.</p>
        `
      },
      {
        id: 'account-decisions',
        title: '7. Suspension, deactivation and appeal',
        html: `
          <p>DashDrop may suspend an account during investigation and may deactivate for breach, unverifiable information, unlawful or dangerous activity, fraud, loss, prohibited items, discrimination, harassment, repeated cancellations, missed collections, repeated complaints or consistent low ratings.</p>
          <p>Many permanent-deactivation decisions may be appealed once using the instructions in the notice. The published agreement excludes appeals for certain zero-tolerance matters, including criminal activity, prohibited items, fraudulent conduct, discrimination, assault and serious harassment.</p>
        `
      },
      {
        id: 'law-contact',
        title: '8. Law, disputes and contact',
        html: `
          <p>The agreement is governed by Kenyan law. Written disputes should first go through 30 days of good-faith negotiation before either party pursues available remedies in the courts of Kenya.</p>
          <p>Support: <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a><br>Formal notices: <a href="mailto:legal@dashdrop.ke">legal@dashdrop.ke</a>, copied to info@dashdrop.ke<br>Privacy: <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a></p>
        `
      }
    ]
  },
  {
    slug: 'CompanyInformation',
    key: 'company-information',
    title: 'Company Information | DashDrop',
    description: 'Published legal identity, address, platform role and contact information for DashDrop Ventures.',
    eyebrow: 'Legal',
    heading: 'Company Information',
    effective: 'Updated: 23 July 2026',
    lead: 'The legal identity and contact details below come from DashDrop’s currently published Terms & Conditions and Privacy Policy.',
    sections: [
      {
        id: 'identity',
        title: '1. Legal identity',
        html: `
          <div class="legal-table-wrap">
            <table>
              <tbody>
                <tr><th>Legal name</th><td>DashDrop Ventures</td></tr>
                <tr><th>Country</th><td>Kenya</td></tr>
                <tr><th>Office</th><td>3 Ojijo Plaza, Ojijo Road, Nairobi</td></tr>
                <tr><th>Postal address</th><td>P.O. Box 100187, 00101 Jamia, Kenya</td></tr>
                <tr><th>Governing law stated in current terms</th><td>Laws of the Republic of Kenya</td></tr>
              </tbody>
            </table>
          </div>
          <div class="legal-callout"><strong>Registration number:</strong> the current published legal materials reviewed for this page do not state a company registration number. Contact legal@dashdrop.ke if you need formal verification.</div>
        `
      },
      {
        id: 'platform-role',
        title: '2. Platform role',
        html: `
          <p>The current Terms & Conditions describe DashDrop as a logistics management platform connecting customers who request collection and delivery with independent drivers and riders who provide delivery services. The agreement states that DashDrop is not a carrier and does not itself provide delivery or transportation services.</p>
          <p>The agreement describes drivers and riders as independent service providers rather than DashDrop employees or agents. It governs package-delivery work and does not currently contain passenger-ride terms.</p>
        `
      },
      {
        id: 'contacts',
        title: '3. Contact directory',
        html: `
          <div class="legal-table-wrap">
            <table>
              <thead><tr><th>Purpose</th><th>Contact</th></tr></thead>
              <tbody>
                <tr><td>General enquiries and support</td><td><a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a></td></tr>
                <tr><td>Legal and formal notices</td><td><a href="mailto:legal@dashdrop.ke">legal@dashdrop.ke</a>, copied to info@dashdrop.ke</td></tr>
                <tr><td>Privacy and data rights</td><td><a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a></td></tr>
                <tr><td>Data Protection Officer</td><td>privacy@dashdrop.ke - Attn: Data Protection Officer</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'formal-notice',
        title: '4. Formal notice',
        html: `
          <p>The published terms allow formal notice by email to legal@dashdrop.ke with a copy to info@dashdrop.ke, or by hand, courier or registered mail to the office and postal address above, marked for the attention of the Head of Operations.</p>
        `
      },
      {
        id: 'source-documents',
        title: '5. Source documents',
        html: `
          <ul>
            <li><a href="${termsPdf}" target="_blank" rel="noopener">Terms & Conditions - effective 24 April 2026</a></li>
            <li><a href="${privacyPdf}" target="_blank" rel="noopener">Privacy Policy - current PDF</a></li>
            <li><a href="https://www.dashdrop.ke/legal/data" target="_blank" rel="noopener">Data Protection Policy</a></li>
            <li><a href="https://www.dashdrop.ke/legal/cookies" target="_blank" rel="noopener">Cookie Policy</a></li>
          </ul>
        `
      }
    ]
  },
  {
    slug: 'ClaimCorrections',
    key: 'claim-corrections',
    title: 'Marketing Claim Corrections | DashDrop',
    description: 'How to report a DashDrop website or marketing claim that may be inaccurate, outdated or missing important context.',
    eyebrow: 'Legal',
    heading: 'Marketing Claim Corrections',
    effective: 'Published: 23 July 2026',
    lead: 'Tell DashDrop when a public statement about the service may be inaccurate, outdated, unverifiable or missing information that changes its meaning.',
    notice: {
      title: 'Not a support or compensation claim',
      text: 'This process is for correcting public-facing claims. Use in-app support for a specific order, delivery, payment or account issue, and use Complaints and Appeals for an unresolved dispute.'
    },
    sections: [
      {
        id: 'claims-covered',
        title: '1. Claims covered',
        html: `
          <p>You may report a public statement about:</p>
          <ul>
            <li>where a DashDrop service is available;</li>
            <li>service speed, dispatch time, completion or reliability;</li>
            <li>customer counts, delivery counts, ratings or review totals;</li>
            <li>prices, fees, refunds, driver earnings or driver economics;</li>
            <li>background checks, verification, safety or insurance;</li>
            <li>data protection, retention, security or account deletion;</li>
            <li>partnerships, business status or company information; or</li>
            <li>another factual statement on a DashDrop-controlled page or campaign.</li>
          </ul>
        `
      },
      {
        id: 'submit',
        title: '2. Submit a correction',
        html: `
          <p>Email <a href="mailto:legal@dashdrop.ke?subject=Claim%20correction">legal@dashdrop.ke</a> with the subject “Claim correction” and copy <a href="mailto:info@dashdrop.ke">info@dashdrop.ke</a>. Include:</p>
          <ul>
            <li>the exact wording you are challenging;</li>
            <li>the page URL, app screen or campaign where it appears;</li>
            <li>a screenshot and the date you saw it;</li>
            <li>why you believe it is inaccurate or incomplete;</li>
            <li>reliable evidence or a source supporting the correction; and</li>
            <li>your proposed corrected wording, if you have it.</li>
          </ul>
          <p>Do not submit passwords, payment PINs, access codes or unrelated personal data.</p>
        `
      },
      {
        id: 'review',
        title: '3. How a claim may be reviewed',
        html: `
          <p>DashDrop may compare the claim with product records, service-area data, finance or support records, published policies and the original source used for the statement. A claim may be corrected, dated, qualified, removed or left unchanged where the available evidence supports it.</p>
          <p>When a number changes frequently, the clearer correction may be to state the measurement period and source, or to replace the number with a live in-app availability check.</p>
        `
      },
      {
        id: 'standards',
        title: '4. Claim standards',
        html: `
          <p>A strong public claim should be specific about the service, audience, geography and time period. Comparisons should identify the basis of comparison. Earnings and price statements should disclose important conditions and should not be presented as guarantees when results vary.</p>
          <p>Safety, verification, privacy, insurance and protection-cover statements should match an available policy or operational control. If a policy is not published or a result has not been measured, the claim should say so.</p>
        `
      },
      {
        id: 'rights',
        title: '5. Other complaints and rights',
        html: `
          <p>Submitting a claim correction does not waive any consumer, contractual, privacy or legal right. For privacy concerns, contact <a href="mailto:privacy@dashdrop.ke">privacy@dashdrop.ke</a>. For an order or account issue, use in-app support. For formal disputes, follow <a href="Complaints.html">Complaints and Appeals</a>.</p>
        `
      }
    ]
  }
];
