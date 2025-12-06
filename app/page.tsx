'use client';

import { Button } from '@/components/Button';

export default function Home() {
  return (
    <main style={{ 
      padding: '3rem', 
      maxWidth: '1200px', 
      margin: '0 auto',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ 
        fontSize: '2.5rem', 
        fontWeight: 'bold', 
        marginBottom: '0.5rem',
        color: '#0b0f13'
      }}>
        Code Connect Demo
      </h1>
      <p style={{ 
        fontSize: '1.125rem', 
        color: '#666', 
        marginBottom: '3rem' 
      }}>
        Component library with Figma Code Connect integration
      </p>

      <section style={{ 
        marginBottom: '4rem',
        padding: '2rem',
        backgroundColor: '#f9fafb',
        borderRadius: '12px',
        border: '1px solid #e5e7eb'
      }}>
        <h2 style={{ 
          fontSize: '1.875rem', 
          fontWeight: '600', 
          marginBottom: '1rem',
          color: '#0b0f13'
        }}>
          Button Component Example
        </h2>
        
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: '600', 
            marginBottom: '0.75rem',
            color: '#374151'
          }}>
            Design Specifications (from Figma)
          </h3>
          <ul style={{ 
            listStyle: 'none', 
            padding: 0, 
            margin: 0,
            display: 'grid',
            gap: '0.5rem',
            color: '#4b5563'
          }}>
            <li>• <strong>Background Color:</strong> #00bc7d (primary green)</li>
            <li>• <strong>Height:</strong> 48px (medium size)</li>
            <li>• <strong>Border Radius:</strong> Fully rounded pill shape</li>
            <li>• <strong>Typography:</strong> Inter Bold, 16px, line-height 24px</li>
            <li>• <strong>Letter Spacing:</strong> -0.3125px</li>
            <li>• <strong>Text Color:</strong> #0b0f13</li>
          </ul>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: '600', 
            marginBottom: '0.75rem',
            color: '#374151'
          }}>
            Usage Example
          </h3>
          <div style={{ 
            backgroundColor: '#1f2937', 
            padding: '1rem', 
            borderRadius: '8px',
            marginBottom: '1rem',
            overflowX: 'auto'
          }}>
            <pre style={{ 
              color: '#e5e7eb', 
              margin: 0,
              fontSize: '0.875rem',
              fontFamily: 'Monaco, "Courier New", monospace'
            }}>
{`import { Button } from '@/components/Button';

<Button variant="primary" onClick={() => alert('Clicked!')}>
  Register Now
</Button>`}
            </pre>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: '600', 
            marginBottom: '1rem',
            color: '#374151'
          }}>
            Live Example
          </h3>
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Button 
              variant="primary" 
              onClick={() => alert('Primary button clicked!')}
            >
              Register Now
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => alert('Secondary button clicked!')}
            >
              Learn More
            </Button>
            <Button 
              variant="outline" 
              onClick={() => alert('Outline button clicked!')}
            >
              Get Started
            </Button>
          </div>
        </div>

        <div>
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: '600', 
            marginBottom: '0.75rem',
            color: '#374151'
          }}>
            Available Props
          </h3>
          <div style={{ 
            backgroundColor: 'white', 
            padding: '1rem', 
            borderRadius: '8px',
            border: '1px solid #e5e7eb'
          }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'collapse',
              fontSize: '0.875rem'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                  <th style={{ 
                    textAlign: 'left', 
                    padding: '0.75rem', 
                    fontWeight: '600',
                    color: '#374151'
                  }}>Prop</th>
                  <th style={{ 
                    textAlign: 'left', 
                    padding: '0.75rem', 
                    fontWeight: '600',
                    color: '#374151'
                  }}>Type</th>
                  <th style={{ 
                    textAlign: 'left', 
                    padding: '0.75rem', 
                    fontWeight: '600',
                    color: '#374151'
                  }}>Default</th>
                  <th style={{ 
                    textAlign: 'left', 
                    padding: '0.75rem', 
                    fontWeight: '600',
                    color: '#374151'
                  }}>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '0.75rem', color: '#1f2937' }}><code style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>children</code></td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>ReactNode</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>Required</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>Button content/text</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '0.75rem', color: '#1f2937' }}><code style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>variant</code></td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>&apos;primary&apos; | &apos;secondary&apos; | &apos;outline&apos;</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>&apos;primary&apos;</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>Button style variant</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '0.75rem', color: '#1f2937' }}><code style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>size</code></td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>&apos;small&apos; | &apos;medium&apos; | &apos;large&apos;</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>&apos;medium&apos;</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>Button size</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '0.75rem', color: '#1f2937' }}><code style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>disabled</code></td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>boolean</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>false</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>Whether the button is disabled</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem', color: '#1f2937' }}><code style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>onClick</code></td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>() =&gt; void</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>-</td>
                  <td style={{ padding: '0.75rem', color: '#4b5563' }}>Click handler function</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem', 
          backgroundColor: '#eff6ff', 
          borderRadius: '8px',
          border: '1px solid #bfdbfe'
        }}>
          <p style={{ 
            margin: 0, 
            color: '#1e40af',
            fontSize: '0.875rem'
          }}>
            <strong>💡 Tip:</strong> This component is connected to Figma via Code Connect. 
            The primary variant matches the exact design specifications from your Figma file.
          </p>
        </div>
      </section>
    </main>
  )
}

