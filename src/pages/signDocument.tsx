import { useState } from "react";
import { signDocument } from "../api/signatureApi";

interface Props {
  signatureId: string;
  email: string;
}

const SignDocument = ({ signatureId, email }: Props) => {
  const handleSign = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const res = await signDocument(signatureId, { email }, token);
      alert(res.data.message);
    } catch (err: any) {
      alert(err.response?.data?.message || "Signing failed");
    }
  };

  return <button onClick={handleSign}>Sign Document</button>;
};

export default SignDocument;
