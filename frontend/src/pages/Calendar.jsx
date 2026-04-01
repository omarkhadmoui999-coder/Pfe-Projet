export default function Calendar() {
  const token = localStorage.getItem("token");

  let roles = [];
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    roles = payload.realm_access?.roles || [];
  } catch {}

  return (
    <div className="space-y-4">

      <div className="flex justify-between">
        <h2 className="text-2xl">Calendrier</h2>

        {(roles.includes("teacher") || roles.includes("admin")) && (
          <button className="bg-blue-500 px-4 py-2 rounded">
            Ajouter
          </button>
        )}
      </div>

      <p className="text-gray-400">Aucun événement</p>
    </div>
  );
}
