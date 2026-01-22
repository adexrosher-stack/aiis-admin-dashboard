import { AdmissionListItem } from "@/lib/types/admission";
import ApplicationRow from "./ApplicationRow";

interface Props {
  data: AdmissionListItem[];
  onView: (id: number) => void;
}

export default function ApplicationList({ data, onView }: Props) {
  return (
    <table className="w-full text-sm">
      <tbody>
        {data.map((app) => (
          <ApplicationRow key={app.id} app={app} onView={onView} />
        ))}
      </tbody>
    </table>
  );
}
