import { Star } from "lucide-react";

interface PolaroidImage {
  src: string;
  caption: string;
}

const defaultImages: PolaroidImage[] = [
  { src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=400&fit=crop", caption: "Morning Circle" },
  { src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop", caption: "Art Class" },
  { src: "https://images.unsplash.com/photo-1566004100631-35d015d6a491?w=600&h=400&fit=crop", caption: "Outdoor Play" },
  { src: "https://images.unsplash.com/photo-1566008885218-90abf9200ddb?w=600&h=400&fit=crop", caption: "Snack Time" },
  { src: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600&h=400&fit=crop", caption: "Learning Together" },
  { src: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&h=400&fit=crop", caption: "Creative Play" },
  { src: "https://images.unsplash.com/photo-1576349353336-8c4c8c5e4f3e?w=600&h=400&fit=crop", caption: "Nature Walk" },
  { src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&h=400&fit=crop", caption: "Story Time" },
  { src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop", caption: "Happy Moments" },
];

const rotations = [-2, 1, -1, 2, -1, 2, 1, -2, 0];

export function PolaroidGallery({ images = defaultImages, title = "Classroom Moments" }: { images?: PolaroidImage[]; title?: string }) {
  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-secondary">{title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {images.slice(0, 9).map((image, index) => (
          <div key={index} className="relative group">
            <div
              className="bg-white p-4 pb-12 shadow-lg transition-transform duration-300 group-hover:-translate-y-2"
              style={{ transform: `rotate(${rotations[index]}deg)` }}
            >
              <div className="overflow-hidden rounded-sm">
                <img
                  src={image.src}
                  alt={image.caption}
                  className="w-full h-48 md:h-56 object-cover"
                />
              </div>
              <p className="absolute bottom-4 left-4 right-4 text-center text-sm text-gray-600 font-medium italic">
                {image.caption}
              </p>
            </div>

            <div className={`absolute -top-3 ${index % 2 === 0 ? 'left-1/2 -translate-x-1/2' : 'right-4'} w-12 h-4 bg-yellow-100/80 opacity-60 rotate-3 shadow-sm`} />
          </div>
        ))}
      </div>
    </div>
  );
}