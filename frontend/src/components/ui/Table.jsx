export default function Table({ columns, data }) {
  return (
    <div className="bg-[#111] rounded-xl overflow-hidden border border-gray-800">
      <table className="w-full">
        <thead className="bg-[#1a1a1a]">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="p-3 text-left text-gray-400 text-sm">
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t border-gray-800">
              {row.map((cell, j) => (
                <td key={j} className="p-3 text-gray-300">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
