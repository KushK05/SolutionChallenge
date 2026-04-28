import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { platformMetrics, transparencyNote } from '../data/mockData';
import PlaceholderButton from '../components/PlaceholderButton';

const phaseLabels = {
  idle: 'Waiting for upload',
  uploading: 'Uploading dataset',
  auditing: 'Running bias audit',
  augmenting: 'Running augmentation',
  done: 'Audit completed',
};

export default function UploadDatasetPage() {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [log, setLog] = useState([]);

  const inputRef = useRef(null);

  const statusBadgeClass = useMemo(() => {
    if (phase === 'done') return 'badge badge-success';
    if (phase === 'augmenting' || phase === 'auditing') return 'badge badge-amber';
    return 'badge badge-terracotta';
  }, [phase]);

  useEffect(() => {
    if (phase !== 'uploading') return undefined;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 8);
        if (next === 100) {
          clearInterval(timer);
          setPhase('auditing');
          setLog((prevLog) => [...prevLog, 'Upload complete. Starting ITA and Monk classification...']);
        }
        return next;
      });
    }, 220);

    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'auditing') return undefined;
    const timer = setTimeout(() => {
      setPhase('augmenting');
      setLog((prevLog) => [...prevLog, 'Bias score 0.55 detected. Underrepresented cohorts found in Monk 7-10.']);
    }, 1300);

    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'augmenting') return undefined;
    const timer = setTimeout(() => {
      setPhase('done');
      setLog((prevLog) => [...prevLog, '48 synthetic images added from offline library. Bias score lowered to 0.18.']);
    }, 1200);

    return () => clearTimeout(timer);
  }, [phase]);

  const onFilesSelected = (incoming) => {
    const selected = Array.from(incoming).slice(0, platformMetrics.totalImagesUploaded);
    setFiles(selected);
    setProgress(0);
    setPhase('idle');
    setLog([`Selected ${selected.length} files for demo ingestion.`]);
  };

  const onStart = () => {
    if (!files.length) return;
    setPhase('uploading');
    setProgress(0);
    setLog((prevLog) => [...prevLog, 'Upload started: streaming files to demo object store...']);
  };

  return (
    <main className="page">
      <section className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0 }}>Upload Dataset</h1>
            <p className="editorial-italic" style={{ marginBottom: 0 }}>
              Drag and drop dermatology assets or choose files to begin a fairness audit.
            </p>
          </div>

          <span className={statusBadgeClass}>{phaseLabels[phase]}</span>
        </div>
      </section>

      <section
        className={`dropzone ${dragging ? 'dragging' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          onFilesSelected(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
      >
        <div>
          <span className="material-symbols-outlined" style={{ fontSize: '2.4rem', color: 'var(--terracotta)' }}>
            cloud_upload
          </span>
          <h3 style={{ marginBottom: '0.4rem' }}>Drop your dataset here</h3>
          <p style={{ margin: 0 }}>or click to open a file picker (JPG / PNG)</p>
          <input
            ref={inputRef}
            type="file"
            multiple
            hidden
            accept="image/*"
            onChange={(e) => onFilesSelected(e.target.files)}
          />
        </div>
      </section>

      <section className="grid-2" style={{ marginTop: '1rem' }}>
        <article className="card">
          <div className="label-caps">Demo Controls</div>
          <p style={{ color: 'var(--text-soft)' }}>
            This prototype flow is frontend-mocked. Use a representative subset of {platformMetrics.totalImagesUploaded} images.
          </p>
          <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
            <button className="button-primary" onClick={onStart} disabled={!files.length || phase === 'uploading'}>
              Run Upload + Audit Demo
            </button>
            <Link to="/analytics" className="button-ghost">
              Skip to Analytics
            </Link>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <span className="label-caps">Upload Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="progress">
              <div style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div style={{ marginTop: '0.9rem', color: 'var(--text-soft)' }}>
            <strong>{files.length}</strong> file(s) selected
          </div>
        </article>

        <article className="card">
          <div className="label-caps">Runtime Log</div>
          <div style={{ marginTop: '0.6rem', display: 'grid', gap: '0.55rem' }}>
            {log.length ? (
              log.map((line, index) => (
                <div key={index} style={{ padding: '0.6rem', border: '1px solid var(--sand)', borderRadius: '0.55rem' }}>
                  {line}
                </div>
              ))
            ) : (
              <div style={{ color: 'var(--text-soft)' }}>No events yet.</div>
            )}
          </div>
        </article>
      </section>

      {phase === 'done' && (
        <section className="grid-3" style={{ marginTop: '1rem' }}>
          <article className="card">
            <div className="label-caps">Total Images</div>
            <div className="stat">{platformMetrics.totalImagesUploaded}</div>
          </article>
          <article className="card">
            <div className="label-caps">Bias Score</div>
            <div className="stat" style={{ color: 'var(--terracotta)' }}>
              {platformMetrics.biasScoreBefore.toFixed(2)} → {platformMetrics.biasScoreAfter.toFixed(2)}
            </div>
          </article>
          <article className="card">
            <div className="label-caps">Synthetic Added</div>
            <div className="stat">+{platformMetrics.syntheticImagesAdded}</div>
          </article>
        </section>
      )}

      <section style={{ marginTop: '1rem' }} className="offline-note">
        {transparencyNote}
      </section>

      <section style={{ marginTop: '1rem', display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
        <PlaceholderButton
          label="Download Original Upload Manifest"
          variant="button-ghost"
          message="Frontend placeholder: download manifest will be wired to backend storage API later."
        />
        <PlaceholderButton
          label="Download Augmented Dataset (ZIP)"
          variant="button-dark"
          message="Frontend placeholder: ZIP export endpoint not connected in this prototype."
        />
      </section>
    </main>
  );
}
