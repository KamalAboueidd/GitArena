import { useEffect, useRef, useState } from 'react';
import { Check, ImagePlus, Move, X, ZoomIn, ZoomOut } from 'lucide-react';
import { updateAuthUser } from '../utils/sync-client';

export default function AvatarCropModal({ open, onClose, initialImage = '' }) {
  const [imageSrc, setImageSrc] = useState(initialImage);
  const [zoom, setZoom] = useState(1.1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const imgRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setError('');
    setZoom(1.1);
    setOffset({ x: 0, y: 0 });
  }, [open]);

  if (!open) return null;

  function handlePickFile(e) {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(String(reader.result || ''));
      setZoom(1.15);
      setOffset({ x: 0, y: 0 });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function startDrag(clientX, clientY) {
    setDragging(true);
    dragStartRef.current = { x: clientX, y: clientY, ox: offset.x, oy: offset.y };
  }

  function moveDrag(clientX, clientY) {
    if (!dragging) return;
    const dx = clientX - dragStartRef.current.x;
    const dy = clientY - dragStartRef.current.y;
    setOffset({
      x: Math.max(-140, Math.min(140, dragStartRef.current.ox + dx)),
      y: Math.max(-140, Math.min(140, dragStartRef.current.oy + dy)),
    });
  }

  async function handleSave() {
    if (!imageSrc || !imgRef.current) return;
    setSaving(true);
    setError('');

    try {
      const img = imgRef.current;
      const outSize = 256;
      const previewSize = 220;
      const canvas = document.createElement('canvas');
      canvas.width = outSize;
      canvas.height = outSize;
      const ctx = canvas.getContext('2d');

      const naturalW = img.naturalWidth || outSize;
      const naturalH = img.naturalHeight || outSize;
      const baseScale = Math.max(previewSize / naturalW, previewSize / naturalH);
      const drawScale = baseScale * zoom * (outSize / previewSize);

      const drawW = naturalW * drawScale;
      const drawH = naturalH * drawScale;
      const ratio = outSize / previewSize;
      const drawX = (outSize - drawW) / 2 + offset.x * ratio;
      const drawY = (outSize - drawH) / 2 + offset.y * ratio;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, outSize, outSize);
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      let dataUrl = canvas.toDataURL('image/webp', 0.85);
      if (!dataUrl.startsWith('data:image/webp')) {
        dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      }

      const res = await fetch('/api/profile/avatar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatarUrl: dataUrl }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not save photo.');
      } else {
        updateAuthUser({ avatarUrl: dataUrl });
        onClose();
      }
    } catch {
      setError('Failed to process image.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="ga-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Edit profile photo"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="brutal-card ga-auth-modal">
        <div className="ga-modal-header">
          <span>Profile Photo</span>
          <button type="button" className="ga-icon-close" onClick={onClose} aria-label="Close">
            <X size={17} strokeWidth={2.5} />
          </button>
        </div>

        <div className="ga-modal-body pf-crop-body">
          <div
            className="pf-crop-stage"
            onMouseDown={(e) => startDrag(e.clientX, e.clientY)}
            onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (t) startDrag(t.clientX, t.clientY);
            }}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (t) moveDrag(t.clientX, t.clientY);
            }}
            onTouchEnd={() => setDragging(false)}
          >
            {imageSrc ? (
              <img
                ref={imgRef}
                src={imageSrc}
                alt="Crop preview"
                crossOrigin="anonymous"
                draggable={false}
                className="pf-crop-img"
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                }}
              />
            ) : (
              <div className="pf-crop-empty">
                <ImagePlus size={28} strokeWidth={2.2} />
                <span>Choose an image below</span>
              </div>
            )}
          </div>

          {imageSrc && (
            <div className="pf-crop-hint">
              <Move size={13} strokeWidth={2.3} />
              <span>Drag to adjust position · Use slider to zoom</span>
            </div>
          )}

          <div className="pf-zoom-row">
            <ZoomOut size={15} strokeWidth={2.4} />
            <input
              type="range"
              min="1"
              max="3"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="pf-zoom-slider"
              aria-label="Zoom"
            />
            <ZoomIn size={15} strokeWidth={2.4} />
          </div>

          {error && <div className="ga-form-error">{error}</div>}

          <div className="pf-crop-actions">
            <button
              type="button"
              className="brutal-btn"
              onClick={() => fileRef.current?.click()}
            >
              <ImagePlus size={15} strokeWidth={2.4} />
              <span>Choose Photo</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePickFile}
            />

            <button
              type="button"
              className="brutal-btn brutal-btn-primary"
              disabled={!imageSrc || saving}
              onClick={handleSave}
            >
              <Check size={15} strokeWidth={2.5} />
              <span>{saving ? 'Saving...' : 'Save Photo'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
