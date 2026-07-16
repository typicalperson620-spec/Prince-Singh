import React, { useState, useEffect, useRef } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { saveImagesToDB, getImagesFromDB } from '../utils/storage';

const defaultImages = [
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2064&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop"
];

export function Hero() {
  const [images, setImages] = useState<string[]>(defaultImages);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isAdmin } = useAdmin();

  useEffect(() => {
    const loadImages = async () => {
      const saved = await getImagesFromDB('school_hero_images');
      if (saved && saved.length > 0) {
        const validImages = saved.filter(img => !img.startsWith('blob:'));
        if (validImages.length > 0) {
          setImages(validImages);
          return;
        }
      } 
      
      // Fallback to localStorage just in case of old data
      const localSaved = localStorage.getItem('school_hero_images');
      if (localSaved) {
        try {
          const parsed = JSON.parse(localSaved);
          if (parsed && Array.isArray(parsed) && parsed.length > 0) {
            const validImages = parsed.filter(img => typeof img === 'string' && !img.startsWith('blob:'));
            if (validImages.length > 0) {
              setImages(validImages);
              saveImagesToDB('school_hero_images', validImages); // Migrate to IndexedDB
            }
          }
        } catch (e) {
          console.error("Failed to parse hero images from local storage");
        }
      }
    };

    loadImages();
  }, []);

  const saveImages = async (newImages: string[]) => {
    setImages(newImages);
    await saveImagesToDB('school_hero_images', newImages);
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
          
          // Max dimension 1200px
          const MAX_DIM = 1200;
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
          
          const newImages = [...images, compressedResult];
          saveImages(newImages);
          setCurrentIndex(newImages.length - 1);
        };
        img.src = result;
      }
    };
    reader.readAsDataURL(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = () => {
    if (images.length <= 1) {
      alert("At least one image is required for the slideshow.");
      return;
    }
    const newImages = images.filter((_, index) => index !== currentIndex);
    saveImages(newImages);
    setCurrentIndex(prev => prev >= newImages.length ? newImages.length - 1 : prev);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-[#050B18]">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      {/* Slideshow Editor Controls */}
      {isAdmin && (
        <div className="absolute top-24 right-4 z-30 flex flex-col gap-2 bg-black/40 p-2 rounded-lg backdrop-blur-md border border-white/10 opacity-50 hover:opacity-100 transition-opacity">
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileUpload}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2 bg-white/10 hover:bg-[#C5A059] text-white hover:text-black rounded-md transition-colors"
            title="Add image to slideshow"
          >
            <ImagePlus size={20} />
          </button>
          <button 
            onClick={handleDelete}
            className="p-2 bg-white/10 hover:bg-red-500 text-white rounded-md transition-colors"
            title="Delete current slide"
          >
            <Trash2 size={20} />
          </button>
        </div>
      )}

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              index === currentIndex ? 'bg-[#C5A059] w-8' : 'bg-white/50 hover:bg-white/80 shadow-md'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Subtle bottom gradient to blend with the next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0A192F] to-transparent pointer-events-none z-10"></div>
    </section>
  );
}

