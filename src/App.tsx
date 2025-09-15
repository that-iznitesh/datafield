import { useState } from "react";
import { DataTable } from "./components/DataTable";
import type { Column } from "./components/DataTable";

interface User {
  id: number;
  name: string;
  age: number;
  email: string;
}

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

const sampleData: User[] = [
  { id: 1, name: "Nitesh kumar", age: 21, email: "nitesh565golu@gmial.com" },
  { id: 2, name: "Rahul", age: 22, email: "rahul565nitessh.com" },
  { id: 3, name: "Tanu", age: 20, email: "nitesh.2327cse1135@kiet.edu" },
];

export default function App() {
  const [selected, setSelected] = useState<User[]>([]);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">User Table</h1>
      <DataTable<User>
        data={sampleData}
        columns={columns}
        selectable
        onRowSelect={setSelected}
      />
      <p className="mt-4 text-gray-700">
        Selected IDs: {selected.map(u => u.id).join(", ") || "None"}
      </p>
    </div>
  );
}

