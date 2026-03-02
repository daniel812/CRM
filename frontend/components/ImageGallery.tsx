const ImageGallery = ({ images }: { images: string[] }) => (
  <div>
    <img src={images?.[0] || 'https://placehold.co/1000x500'} className="w-full h-96 object-cover rounded" alt="principal" />
    <div className="grid grid-cols-4 gap-2 mt-2">
      {images?.slice(1, 5).map((image) => <img key={image} src={image} className="h-24 object-cover rounded" alt="miniatura" />)}
    </div>
  </div>
);

export default ImageGallery;
