import Layout from "../components/Layout";

export default function Exam() {
  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex justify-between">
          <h2 className="text-2xl">Examens</h2>
        </div>

        <p className="text-gray-400">Aucun examen disponible</p>
      </div>
    </Layout>
  );
}
