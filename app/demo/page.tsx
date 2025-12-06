'use client';

import { Button } from '@/components/Button';

export default function DemoPage() {
  return (
    <main style={{ padding: '3rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: 'bold' }}>
        Component Library Demo
      </h1>
      
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
          Button Component
        </h2>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          The Button component matches the exact Figma design specifications:
          Primary green (#00bc7d), 48px height, fully rounded pill shape, Inter Bold typography.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Primary Variant - Matching Figma Design */}
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Primary Variant (Figma Design)
            </h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="primary">Register Now</Button>
              <Button variant="primary">Click Me</Button>
              <Button variant="primary" onClick={() => alert('Button clicked!')}>
                Interactive Button
              </Button>
            </div>
          </div>
          
          {/* Secondary Variant */}
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Secondary Variant
            </h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="secondary" onClick={() => alert('Secondary clicked!')}>
                Click Me
              </Button>
            </div>
          </div>
          
          {/* Outline Variant */}
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Outline Variant
            </h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="outline">Outline Button</Button>
              <Button variant="outline" onClick={() => alert('Outline clicked!')}>
                Click Me
              </Button>
            </div>
          </div>
          
          {/* Sizes */}
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Sizes
            </h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Button size="small">Small Button</Button>
              <Button size="medium">Medium Button</Button>
              <Button size="large">Large Button</Button>
            </div>
          </div>
          
          {/* Disabled State */}
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Disabled State
            </h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Button disabled>Disabled Primary</Button>
              <Button variant="secondary" disabled>Disabled Secondary</Button>
              <Button variant="outline" disabled>Disabled Outline</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

