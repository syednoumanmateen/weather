const AtmosphericCard = ({ icon,label,value,metric }) => {
  return (
    <div className="bg-white/10 rounded-xl p-4 mb-3">
      <div className="flex items-center space-x-2 mb-2">
        <span className="text-xl">{icon}</span>

        <span className="text-blue-100 text-sm">{label}</span>
      </div>

      <div className="text-white font-bold text-lg">{value} {metric}</div>
    </div>
  );
};

export default AtmosphericCard;
