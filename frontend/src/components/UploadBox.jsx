import { useState } from "react";
import { uploadFile } from "../services/api";

export default function UploadBox() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;

    const res = await uploadFile(file);
    alert(`Uploaded ${res.data.chunks} chunks`);
  };

  return (
    <div>
      <h2>Upload PDF</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}