/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, Services, About, Gallery, Reviews, Booking, Footer } from './components/DentalSections';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-muted">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Reviews />
        <About />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
