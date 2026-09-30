import { useParams } from "react-router-dom";

export default function EmployeeTickets() {
  const { id } = useParams();
  return <div>EmployeeTickets {id}</div>;
}
