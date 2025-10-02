import SectionTitle from "@/components/SectionTitle";
import { team } from "@/data/team";

export default function TeamPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <SectionTitle title="Our Expert Team" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10">
        {team.map((member) => (
          <div key={member.id} className="bg-white shadow rounded-xl p-6 text-center">
            <img src={member.image} alt={member.name} className="w-32 h-32 mx-auto rounded-full object-cover" />
            <h3 className="mt-4 font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
