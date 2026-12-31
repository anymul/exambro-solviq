# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Owners and principals of private schools and coaching institutes, mostly in Bihar and other Tier-2 and Tier-3 towns, who arrive from a Google ad, a shared link or WhatsApp and open the site on a mobile phone. They are deciding whether CoachOne is worth a demo call. Students are a separate audience for the PrepOne app, not for the demo form.

## Product Purpose
Enevor Labs makes two products. CoachOne is run software for coaching institutes and private schools: AI copy checking, test management, batch and student analytics, WhatsApp parent reports, and for schools attendance, fees, report cards and the parent and teacher apps. PrepOne is the student app for CBSE and Bihar Board Class 10 and 12 practice, PYQs and mock tests. The marketing site exists to earn a booked demo (the `/book-demo` form feeds leads to the team, which calls back within 24 hours) and, for PrepOne, app installs. Success is a qualified demo request from a real owner or principal.

## Positioning
CoachOne marks handwritten answer copies step by step, and the teacher stays in charge. AI checks the work; it does not write it. A competitor without step-wise marking of handwritten copies could not truthfully say this.

## Operating Context
Visitors are busy owners and principals, often on budget Android phones and slow mobile networks, usually coming from paid search or a forwarded link. The demo is a free 20-minute live session over Zoom or Google Meet, after which the team calls to fix a time. Leads are saved to the API, notified through EmailJS, and tracked as Google Ads conversions. The site is a React and Vite app, prerendered, deployed by local build and rsync to a VPS.

## Capabilities and Constraints
- Two demo audiences share `/book-demo`: schools (default) and coaching institutes (`?for=coaching`). The school path has a calculator hand-off and a free pilot request.
- The form turns away government school names, since CoachOne for Schools is for private schools, and accepts one request per mobile number.
- Pages must stay light and work well on low-end phones and slow networks.
- Not confirmed and left open: language needs (Hindi alongside English), and whether the current brand colors are binding.

## Brand Commitments
Names: Enevor Labs, CoachOne, PrepOne. Voice in existing copy is plain and direct ("No sales pressure", "AI checks work. It does not write it.").

## Evidence on Hand
Real CoachOne dashboard captures in `src/assets/coachone/`, PrepOne app shots in `src/assets/home`, PrepOne reviews in `src/data/reviews.json`, and a live Play rating. Some product screens (Copy Checking, WhatsApp Reports) have no real capture yet; do not fabricate them.

## Product Principles
- Step-wise marking of handwritten work is the claim; show it, do not decorate around it.
- The teacher stays in charge. AI checks, it does not write.
- The visitor is a busy owner on a phone: every field and word on the path to a booked demo has to earn its place.
- Precision over volume. No invented testimonials, numbers or screens.
