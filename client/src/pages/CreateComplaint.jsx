import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { ImagePlus, X } from 'lucide-react';
import LoadingSpinner, { waitForMinimumSpinnerTime } from '../components/LoadingSpinner';

const CreateComplaint = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    address: '',
    pincode: '',
    landmark: '',
  });
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const imageInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length < 1 || images.length > 3) {
      return toast.error('Please upload 1 to 3 images');
    }
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    for (const img of images) fd.append('images', img);

    const startedAt = Date.now();
    let submitted = false;
    setIsSubmitting(true);
    try {
      await api.post('/complaints', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      submitted = true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create complaint');
    } finally {
      await waitForMinimumSpinnerTime(startedAt);
      setIsSubmitting(false);
    }
    if (submitted) {
      toast.success('Complaint created');
      navigate('/citizen/complaints');
    }
  };

  const removeImage = (indexToRemove) => {
    const remainingImages = images.filter((_, index) => index !== indexToRemove);
    setImages(remainingImages);

    const transfer = new DataTransfer();
    remainingImages.forEach((image) => transfer.items.add(image));
    imageInputRef.current.files = transfer.files;
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <section className="mx-auto max-w-3xl rounded-xl bg-gray-100 p-6 shadow md:p-8">
        <h2 className="mb-2 text-2xl font-bold">Report Civic Issue</h2>
        <p className="mb-7 text-sm text-slate-500">Provide the issue details and attach 1 to 3 photos.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="complaint-title" className="block text-sm font-medium text-slate-700">Title</label>
            <input id="complaint-title" placeholder="Enter a short title" maxLength={100} required className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
              value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}/>
          </div>

          <div className="space-y-2">
            <label htmlFor="complaint-description" className="block text-sm font-medium text-slate-700">Description</label>
            <textarea id="complaint-description" placeholder="Describe the issue (max 500 characters)" maxLength={500} required rows={4}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5" value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="space-y-2">
            <label htmlFor="complaint-category" className="block text-sm font-medium text-slate-700">Category</label>
            <select id="complaint-category" required className="w-full cursor-pointer rounded-lg border border-slate-300 px-3 py-2.5" value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="complaint-address" className="block text-sm font-medium text-slate-700">Address</label>
            <input id="complaint-address" placeholder="Street, area, or locality" required className="w-full rounded-lg border border-slate-300 px-3 py-2.5" value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}/>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="complaint-pincode" className="block text-sm font-medium text-slate-700">Pincode</label>
              <input id="complaint-pincode" placeholder="6-digit pincode" required pattern="\d{6}" className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
                value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })}/>
            </div>
            <div className="space-y-2">
              <label htmlFor="complaint-landmark" className="block text-sm font-medium text-slate-700">Landmark <span className="font-normal text-slate-500">(optional)</span></label>
              <input id="complaint-landmark" placeholder="Nearby landmark" className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
                value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })}/>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">Upload Images <span className="text-slate-500">(1–3)</span></p>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center transition-colors hover:border-cyan-700 hover:bg-cyan-50">
              <ImagePlus className="mb-2 h-7 w-7 text-indigo-600" />
              <span className="text-sm font-medium text-slate-700">Choose photos to upload</span>
              <span className="mt-1 text-xs text-slate-500">Select up to 3 images</span>
              <input
                ref={imageInputRef}
                className="sr-only"
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const selectedImages = Array.from(e.target.files).slice(0, 3);
                  if (selectedImages.length > 0) setImages(selectedImages);
                }}
              />
            </label>
            {images.length > 0 && (
              <ul className="mt-3 space-y-2">
                {images.map((image, index) => (
                  <li key={`${image.name}-${index}`} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2">
                    <span className="min-w-0 truncate text-sm text-slate-700">{image.name}</span>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      aria-label={`Remove ${image.name}`}
                      className="shrink-0 cursor-pointer rounded-full p-1 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-slate-200 pt-5">
            <button disabled={isSubmitting} className="w-full cursor-pointer rounded-lg bg-cyan-800 px-6 py-3 text-white transition-colors hover:bg-cyan-900 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-44">
              {isSubmitting
                ? <LoadingSpinner label="Submitting complaint..." size="sm" className="text-white" />
                : 'Submit Complaint'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CreateComplaint;