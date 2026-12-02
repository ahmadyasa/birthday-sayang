import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { X, Download, Copy, Check, ExternalLink, QrCode as QrIcon } from 'lucide-react';

export default function QRCodeModal({ isOpen, onClose }) {
  const [currentUrl, setCurrentUrl] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Default to current URL or placeholder vercel domain
    const url = window.location.origin.includes('localhost')
      ? 'https://sayang-birthday.vercel.app'
      : window.location.href;
    setCurrentUrl(url);
  }, []);

  useEffect(() => {
    if (currentUrl) {
      QRCode.toDataURL(currentUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#0B0B0E',
          light: '#F5F1E5',
        },
      })
        .then((url) => setQrDataUrl(url))
        .catch((err) => console.error(err));
    }
  }, [currentUrl]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.download = 'barcode-ulang-tahun-sayang.png';
    link.href = qrDataUrl;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-sm rounded-3xl glass-panel p-6 border border-champagne-400/30 text-center shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-champagne-200/60 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-10 h-10 rounded-full bg-champagne-400/10 border border-champagne-400/30 flex items-center justify-center mx-auto mb-3 text-champagne-300">
          <QrIcon className="w-5 h-5" />
        </div>

        <h3 className="font-serif text-2xl text-white font-medium mb-1">
          QR Code / Barcode Web
        </h3>
        <p className="text-xs text-champagne-200/70 mb-5">
          Scan menggunakan kamera HP untuk langsung membuka website ini
        </p>

        {/* QR Code Container styled with Champagne luxury frame */}
        <div className="p-3 bg-champagne-100 rounded-2xl w-fit mx-auto shadow-inner border border-champagne-300">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="QR Code"
              className="w-52 h-52 object-contain rounded-lg"
            />
          ) : (
            <div className="w-52 h-52 flex items-center justify-center text-velvet-950 text-xs">
              Generating Barcode...
            </div>
          )}
        </div>

        {/* Input link (customizable if user deploys with another name) */}
        <div className="mt-5 text-left">
          <label className="text-[10px] uppercase tracking-wider text-champagne-300/80 mb-1 block">
            Link Website (Bisa kamu ganti dengan link Vercel-mu):
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={currentUrl}
              onChange={(e) => setCurrentUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-velvet-900 border border-champagne-400/20 text-xs text-white focus:outline-none focus:border-champagne-400"
            />
            <button
              onClick={handleCopy}
              title="Salin Link"
              className="p-2 rounded-xl border border-champagne-400/30 bg-champagne-500/10 text-champagne-300 hover:text-white hover:bg-champagne-500/20 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-champagne-300 via-champagne-400 to-champagne-500 text-velvet-950 font-semibold text-xs tracking-wider uppercase shadow-lg hover:brightness-110 active:scale-95 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Download Gambar Barcode</span>
        </button>
      </div>
    </div>
  );
}
