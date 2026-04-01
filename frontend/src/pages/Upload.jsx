export default function Upload() {
  const upload = async (e) => {
    const file = e.target.files[0];
    const token = localStorage.getItem("token");

    const form = new FormData();
    form.append("file", file);

    await fetch("http://localhost:8003/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    });

    alert("Uploaded!");
  };

  return (
    <div>
      <h2 className="text-xl mb-4">Upload</h2>
      <input type="file" onChange={upload} />
    </div>
  );
}
