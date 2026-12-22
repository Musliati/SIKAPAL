export default function KartuAngka({ data }) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {data.map(([label, nilai]) => (
        <div key={label} className="kartu">
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-2xl font-bold">{nilai}</p>
        </div>
      ))}
    </div>
  );
}
