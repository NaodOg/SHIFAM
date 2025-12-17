import ImgStack from "./image-stack";

export default function ImageCarousel() {
  const imageUrls: string[] = [
    '/images/image1.jpg',
    '/images/image2.webp',
    '/images/image3.jpg',
    '/images/image4.jpg',
    '/images/image5.jpg',
  ];

  return (
    <div className="w-full p-6 flex justify-center">
      <div className="w-full max-w-4xl">
        <div className="flex items-center justify-center">
          <ImgStack images={imageUrls} />
        </div>
      </div>
    </div>
  )
}