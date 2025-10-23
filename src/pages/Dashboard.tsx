import { useEffect, useState } from "react";
import { getAllSignatures } from "../api/signatureApi";

const Dashboard = () => {
  const [signatures, setSignatures] = useState<any[]>([]);

  const fetchSignatures = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const res = await getAllSignatures(token);
      setSignatures(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSignatures();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <ul>
        {signatures.map(sig => (
          <li key={sig._id}>
            {sig.documentName} - Status: {sig.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
