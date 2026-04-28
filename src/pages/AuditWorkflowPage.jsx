import { useState } from 'react';
import { auditSteps, transparencyNote } from '../data/mockData';

export default function AuditWorkflowPage() {
  const [activeStep, setActiveStep] = useState(2);

  const steps = auditSteps.map((step, index) => ({
    ...step,
    status: index < activeStep ? 'complete' : index === activeStep ? 'active' : 'pending',
  }));

  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <h1 style={{ margin: '0 0 0.3rem' }}>Audit Workflow</h1>
        <p className="editorial-italic" style={{ margin: 0 }}>
          ITA-driven demographic audit pipeline with transparent status tracking.
        </p>
      </section>

      <section className="stepper" style={{ marginBottom: '1rem' }}>
        {steps.map((step, index) => (
          <article key={step.id} className={`step ${step.status}`}>
            <div className="label-caps">Step {index + 1}</div>
            <h3 style={{ margin: '0.4rem 0 0.25rem' }}>{step.label}</h3>
            <p style={{ margin: 0, color: 'var(--text-soft)' }}>{step.detail}</p>
            <div style={{ marginTop: '0.7rem' }}>
              <span className={`badge ${step.status === 'complete' ? 'badge-success' : step.status === 'active' ? 'badge-amber' : 'badge-terracotta'}`}>
                {step.status}
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="grid-2" style={{ marginBottom: '1rem' }}>
        <article className="card">
          <div className="label-caps">Audit Science</div>
          <h3 style={{ marginBottom: '0.4rem' }}>Individual Typology Angle (ITA)</h3>
          <p style={{ color: 'var(--text-soft)' }}>
            ITA = arctan((L* - 50) / b*) × 180 / π. Higher ITA corresponds to lighter skin tones.
          </p>

          <div className="grid-2" style={{ gap: '0.65rem' }}>
            <div className="card" style={{ margin: 0, padding: '0.8rem' }}>
              <div className="label-caps">Monk 1-2</div>
              <div>&gt; 55°</div>
            </div>
            <div className="card" style={{ margin: 0, padding: '0.8rem' }}>
              <div className="label-caps">Monk 3-4</div>
              <div>41° to 55°</div>
            </div>
            <div className="card" style={{ margin: 0, padding: '0.8rem' }}>
              <div className="label-caps">Monk 5-6</div>
              <div>28° to 41°</div>
            </div>
            <div className="card" style={{ margin: 0, padding: '0.8rem' }}>
              <div className="label-caps">Monk 7-8</div>
              <div>10° to 28°</div>
            </div>
          </div>
        </article>

        <article className="card">
          <div className="label-caps">Controls</div>
          <h3 style={{ marginBottom: '0.5rem' }}>Audit Runner</h3>
          <p style={{ color: 'var(--text-soft)' }}>
            Move through pipeline states to simulate runtime progression during the demo.
          </p>

          <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
            <button className="button-primary" onClick={() => setActiveStep((prev) => Math.min(prev + 1, steps.length - 1))}>
              Advance Step
            </button>
            <button className="button-ghost" onClick={() => setActiveStep((prev) => Math.max(prev - 1, 0))}>
              Move Back
            </button>
            <button className="button-dark" onClick={() => setActiveStep(0)}>
              Reset
            </button>
          </div>

          <div style={{ marginTop: '1rem' }} className="offline-note">
            Pipeline state is frontend-demo only; backend orchestration is intentionally mocked.
          </div>
        </article>
      </section>

      <section className="offline-note">{transparencyNote}</section>
    </main>
  );
}
