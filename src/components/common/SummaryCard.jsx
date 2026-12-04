import { Wallet } from "lucide-react";

const SummaryCard = ({ title, amount, icon, color }) => {
  return (
    <div className="summary-card">
      <div className="summary-card-content">
        <div>
          <p>{title}</p>
          <h2>₹{amount}</h2>
        </div>

        <div className="summary-card-icon" style={{ color: color }}>
          {icon || <Wallet size={25} />}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;