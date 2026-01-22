import { AdmissionListItem } from "@/lib/types/admission";

interface Props {
  app: AdmissionListItem;
  onView: (id: number) => void;
}

export default function ApplicationRow({ app, onView }: Props) {
  return (
    <tr>
      <td>{app.application_number}</td>
      <td>
        {app.first_name} {app.last_name}
        <br />
        <span className="text-xs text-gray-400">{app.email}</span>
      </td>
      <td>{app.program_of_interest}</td>
      <td>{new Date(app.created_at).toLocaleDateString()}</td>
      <td className="capitalize">{app.status}</td>
      <td>
        <button onClick={() => onView(app.id)}>View Details</button>
      </td>
    </tr>
  );
}
