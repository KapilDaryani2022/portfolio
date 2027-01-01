// Static mock-up of the Khata ledger with sample entries.
const entries = [
  { note: "Salary", tag: "Income", amount: 40000, date: "01 Nov" },
  { note: "Groceries", tag: "Food", amount: -2350, date: "02 Nov" },
  { note: "Lent to a friend", tag: "Udhaar", amount: -1500, date: "03 Nov" },
  { note: "Electricity bill", tag: "Bills", amount: -1820, date: "05 Nov" },
  { note: "Friend paid back", tag: "Udhaar", amount: 1500, date: "08 Nov" },
];

const formatMoney = (value: number) =>
  `${value < 0 ? "−" : "+"}₹${Math.abs(value).toLocaleString("en-IN")}`;

export default function KhataPreview() {
  const income = entries.filter((e) => e.amount > 0).reduce((sum, e) => sum + e.amount, 0);
  const spent = entries.filter((e) => e.amount < 0).reduce((sum, e) => sum - e.amount, 0);

  return (
    <div className="tool-demo khata-preview">
      <div className="tool-demo__head">
        <p>Preview</p>
        <span>Sample data</span>
      </div>

      <div className="khata-preview__balance">
        <span>Balance</span>
        <strong>₹{(income - spent).toLocaleString("en-IN")}</strong>
        <div>
          <em className="up">In ₹{income.toLocaleString("en-IN")}</em>
          <em className="down">Out ₹{spent.toLocaleString("en-IN")}</em>
        </div>
      </div>

      <ul className="khata-preview__list">
        {entries.map((entry) => (
          <li key={`${entry.note}-${entry.date}`}>
            <div>
              <p>{entry.note}</p>
              <span>
                {entry.date} · {entry.tag}
              </span>
            </div>
            <strong className={entry.amount < 0 ? "down" : "up"}>{formatMoney(entry.amount)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
