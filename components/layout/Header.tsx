interface HeaderProps {
  onAddLead: () => void;
}

export default function Header({ onAddLead }: HeaderProps) {
  return (
    <div className="mb-8 flex justify-between items-center">
      <h2 className="text-3xl font-bold">Dashboard</h2>

      <button
        onClick={onAddLead}
        className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg shadow-lg transition duration-300 hover:scale-105"
      >
        New Lead
      </button>
    </div>
  );
}