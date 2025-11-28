import { useState, useEffect } from "react";

export default function ImageUploadPreview() {
  const [image, setImage] = useState(null);

  // Load saved image
  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
      setImage(savedImage);
    }
  }, []);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = e.target.result;
        setImage(img);
        localStorage.setItem("profileImage", img);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Upload & Preview Profile Picture</h2>

      <input type="file" accept="image/*" onChange={handleImageUpload} />

      {image && (
        <img
          src={image}
          alt="Preview"
          style={{
            marginTop: "20px",
            width: "200px",
            height: "200px",
            objectFit: "cover",
            borderRadius: "12px",
            border: "2px solid black",
          }}
        />
      )}
    </div>
  );
}
