"use client";
import { useState } from 'react';

const PREDICTION_URL = '/api/predict';

export default function SegmentationClient() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [maskUrl, setMaskUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
      setMaskUrl(null);
    }
  };

  const uploadAndPredict = async () => {
    if (!imageFile) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', imageFile);

    try {
      const res = await fetch(PREDICTION_URL, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server returned ${res.status}: ${text}`);
      }
      const json = await res.json();
      if (json.mask) {
        setMaskUrl('data:image/png;base64,' + json.mask);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImageFile(null);
    setMaskUrl(null);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">AI Segmentation</h2>
      <label className="block">
        <span className="sr-only">Choose an image to segment</span>
        <input type="file" accept="image/*" onChange={onFileChange} />
      </label>
      {imageFile && (
        <div className="space-y-2">
          <div>Selected Image:</div>
          <img
            src={URL.createObjectURL(imageFile)}
            alt="preview"
            className="max-w-full rounded-lg"
          />
        </div>
      )}

      {imageFile && (
        <button
          disabled={loading}
          className={`rounded py-2 px-4 text-white ${
            loading ? 'bg-gray-400' : 'bg-blue-500 hover:bg-blue-600'
          }`}
          onClick={uploadAndPredict}
        >
          {loading ? 'Analyzing...' : 'Run Prediction'}
        </button>
      )}
      {error && <p className="text-red-600">{error}</p>}

      {maskUrl && (
        <div className="space-y-2">
          <div>Predicted Mask:</div>
          <img src={maskUrl} alt="mask" className="max-w-full rounded-lg" />
        </div>
      )}

      {(imageFile || maskUrl) && (
        <button
          className="rounded bg-red-500 py-2 px-4 text-white hover:bg-red-600"
          onClick={reset}
        >
          Reset
        </button>
      )}
    </div>
  );
}
