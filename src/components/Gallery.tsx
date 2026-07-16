import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ImagePlus } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { saveImagesToDB, getImagesFromDB } from '../utils/storage';

const defaultImages = [
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=800&auto=format&fit=crop"
];

export function Gallery() {
  const [images, setImages] = useState<string[]>(defaultImages);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isAdmin } = useAdmin();

  useEffect(() => {
    const loadImages = async () => {
      const saved = await getImagesFromDB('school_gallery_images');
      if (saved && saved.length > 0) {
        const validImages = saved.filter(img => !img.startsWith('blob:'));
        if (validImages.length > 0) {
          setImages(validImages);
          return;
        }
      } 
      
      const localSaved = localStorage.getItem('school_gallery_images');
      if (localSaved) {
        try {
          const parsed = JSON.parse(localSaved);
          if (parsed && Array.isArray(parsed) && parsed.length > 0) {
            const validImages = parsed.filter(img => typeof img === 'string' && !img.startsWith('blob:'));
            if (validImages.length > 0) {
              setImages(validImages);
              saveImagesToDB('school_gallery_images', validImages); // Migrate to IndexedDB
            }
          }
        } catch (e) {
          console.error("Failed to parse gallery images from local storage");
        }
      }
    };

    loadImages();
  }, []);

  const saveImages = async (newImages: string[]) => {
    setImages(newImages);
    await saveImagesToDB('school_gallery_images', newImages);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        // Compress image using canvas
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Max dimension 800px for gallery
          const MAX_DIM = 800;
          if (width > height && width > MAX_DIM) {
            height *= MAX_DIM / width;
            width = MAX_DIM;
          } else if (height > MAX_DIM) {
            width *= MAX_DIM / height;
            height = MAX_DIM;
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Compress to JPEG with 0.7 quality
          const compressedResult = canvas.toDataURL('image/jpeg', 0.7);
          
          saveImages([compressedResult, ...images]);
        };
        img.src = result;
      }
    };
    reader.readAsDataURL(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = (indexToDelete: number) => {
    const newImages = images.filter((_, index) => index !== indexToDelete);
    saveImages(newImages);
  };

  return (
    <section id="gallery" className="py-24 bg-[#0A192F] relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-5 mix-blend-overlay grayscale"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-4">Photo Gallery</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Glimpses of <span className="italic text-white/50">Campus Life</span>
          </h3>
          <p className="text-white/60 text-sm mb-8">
            Experience the vibrant academic and extracurricular activities at our school.
          </p>
          
          {isAdmin && (
            <div className="flex justify-center">
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileUpload}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 bg-[#C5A059] hover:bg-[#D5B069] text-[#050B18] px-6 py-3 rounded-sm font-medium text-sm transition-colors uppercase tracking-wider"
              >
                <ImagePlus size={18} />
                Upload Photo
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {images.map((src, index) => (
              <motion.div
                key={`${src}-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-sm overflow-hidden aspect-video group border border-white/5 bg-[#050B18]"
              >
                <img 
                  src={src} 
                  alt={`Gallery image ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none"></div>
                
                <div className="absolute inset-0 p-4 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex justify-end">
                    {isAdmin && (
                      <button 
                        onClick={() => handleDelete(index)}
                        className="w-8 h-8 bg-red-500/80 hover:bg-red-600 text-white rounded-sm flex items-center justify-center backdrop-blur-sm transition-colors shadow-lg"
                        title="Delete Image"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-center pb-4 pointer-events-none">
                    <span className="text-[#C5A059] font-bold text-xs uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-[#050B18]/80 px-4 py-2 backdrop-blur-sm border border-[#C5A059]/30 rounded-sm shadow-xl">
                      View Image
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {images.length === 0 && (
          <div className="text-center py-12 border border-dashed border-white/20 rounded-sm mt-6">
            <p className="text-white/50">No images in the gallery. Upload some!</p>
          </div>
        )}
      </div>
    </section>
  );
}
